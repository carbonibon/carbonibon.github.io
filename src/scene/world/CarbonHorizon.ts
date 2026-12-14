import * as THREE from 'three'
import {
  HORIZON_FLOOR_FRAG,
  HORIZON_FLOOR_VERT,
  HORIZON_PILLARS_FRAG,
  HORIZON_PILLARS_VERT,
} from '../shaders/horizon.glsl'
import { BLACK_HOLE_CENTER } from './BlackHoleSingularity'

const PILLAR_COUNT = 48

function hash(n: number): number {
  const s = Math.sin(n * 127.1 + 311.7) * 43758.5453123
  return s - Math.floor(s)
}

export class CarbonHorizon {
  readonly group = new THREE.Group()
  readonly floorMesh: THREE.Mesh
  readonly pillarsMesh: THREE.InstancedMesh

  private readonly floorGeo: THREE.PlaneGeometry
  private readonly floorMat: THREE.RawShaderMaterial
  private readonly pillarGeo: THREE.BoxGeometry
  private readonly pillarMat: THREE.RawShaderMaterial

  constructor(fluidDyeTex: THREE.Texture) {
    this.floorGeo = new THREE.PlaneGeometry(116, 196, 96, 128)
    this.floorGeo.rotateX(-Math.PI / 2)

    this.floorMat = new THREE.RawShaderMaterial({
      glslVersion: THREE.GLSL3,
      vertexShader: HORIZON_FLOOR_VERT,
      fragmentShader: HORIZON_FLOOR_FRAG,
      uniforms: {
        uCamPos: { value: new THREE.Vector3() },
        uHoleCenter: { value: BLACK_HOLE_CENTER },
        uFluidDye: { value: fluidDyeTex },
        uTime: { value: 0 },
        uScroll: { value: 0 },
        uWellPos: { value: new THREE.Vector3(0, -2.4, 10) },
        uWellStrength: { value: 0 },
      },
    })

    this.floorMesh = new THREE.Mesh(this.floorGeo, this.floorMat)
    this.floorMesh.position.set(0, -2.4, -38)
    this.floorMesh.frustumCulled = false

    // 48 instanced brutalist obsidian horizon spires framing the chamber corridor
    this.pillarGeo = new THREE.BoxGeometry(1, 1, 1)
    const seeds = new Float32Array(PILLAR_COUNT)
    for (let i = 0; i < PILLAR_COUNT; i++) {
      seeds[i] = hash(i * 19.31 + 3.7)
    }
    this.pillarGeo.setAttribute('aSeed', new THREE.InstancedBufferAttribute(seeds, 1))

    this.pillarMat = new THREE.RawShaderMaterial({
      glslVersion: THREE.GLSL3,
      vertexShader: HORIZON_PILLARS_VERT,
      fragmentShader: HORIZON_PILLARS_FRAG,
      uniforms: {
        uCamPos: { value: new THREE.Vector3() },
        uFluidDye: { value: fluidDyeTex },
        uTime: { value: 0 },
        uScroll: { value: 0 },
      },
    })

    this.pillarsMesh = new THREE.InstancedMesh(this.pillarGeo, this.pillarMat, PILLAR_COUNT)
    this.pillarsMesh.frustumCulled = false

    const dummy = new THREE.Object3D()
    for (let i = 0; i < PILLAR_COUNT; i++) {
      const side = i % 2 === 0 ? -1 : 1
      const rank = Math.floor(i / 2)
      const s = seeds[i]!
      const z = 38.0 - rank * 5.6 + (s - 0.5) * 1.4
      const xBase = 10.5 + s * 16.5 + (rank > 17 ? (rank - 17) * 2.2 : 0)
      const width = 1.6 + hash(i * 7.3) * 2.8
      const depth = 1.8 + hash(i * 11.7) * 3.2
      const height = 14.0 + hash(i * 23.1) * 22.0

      dummy.position.set(side * xBase, -2.4 + height * 0.38, z)
      dummy.rotation.set(0, (hash(i * 5.9) - 0.5) * 0.25, 0)
      dummy.scale.set(width, height, depth)
      dummy.updateMatrix()
      this.pillarsMesh.setMatrixAt(i, dummy.matrix)
    }
    this.pillarsMesh.instanceMatrix.needsUpdate = true
    this.pillarsMesh.computeBoundingBox()
    this.pillarsMesh.computeBoundingSphere()

    this.group.add(this.floorMesh, this.pillarsMesh)
  }

  update(
    camera: THREE.PerspectiveCamera,
    fluidDyeTex: THREE.Texture,
    timeSec: number,
    scroll: number,
    wellX: number,
    wellY: number,
    wellZ: number,
    wellStrength: number,
  ): void {
    const fu = this.floorMat.uniforms
    ;(fu.uCamPos!.value as THREE.Vector3).copy(camera.position)
    fu.uFluidDye!.value = fluidDyeTex
    fu.uTime!.value = timeSec
    fu.uScroll!.value = scroll
    ;(fu.uWellPos!.value as THREE.Vector3).set(wellX, wellY, wellZ)
    fu.uWellStrength!.value = wellStrength

    const pu = this.pillarMat.uniforms
    ;(pu.uCamPos!.value as THREE.Vector3).copy(camera.position)
    pu.uFluidDye!.value = fluidDyeTex
    pu.uTime!.value = timeSec
    pu.uScroll!.value = scroll
  }

  dispose(): void {
    this.floorGeo.dispose()
    this.floorMat.dispose()
    this.pillarGeo.dispose()
    this.pillarMat.dispose()
  }
}
