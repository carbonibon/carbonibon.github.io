import * as THREE from 'three'
import type { ArchiveIndex } from '../../engine/store'
import {
  PRISM_CORE_FRAG,
  PRISM_CORE_VERT,
  PRISM_GLASS_FRAG,
  PRISM_GLASS_VERT,
} from '../shaders/obsidianPrism.glsl'
import { createBeveledPrismGeometry } from './fractureGeometry'

export const ARCHIVE_POSITIONS: ReadonlyArray<readonly [number, number, number]> = [
  [-2.25, 0.35, -18.0],
  [2.25, 0.35, -30.0],
  [-2.25, 0.35, -42.0],
]

export class ArtifactPrisms {
  readonly group = new THREE.Group()
  readonly prismGlassMesh: THREE.InstancedMesh
  readonly coreMeshes: [THREE.Mesh, THREE.Mesh, THREE.Mesh]
  readonly hitMeshes: THREE.Mesh[]

  private readonly glassGeo: THREE.BufferGeometry
  private readonly glassMat: THREE.RawShaderMaterial
  private readonly coreGeo: THREE.PlaneGeometry
  private readonly coreMats: [THREE.RawShaderMaterial, THREE.RawShaderMaterial, THREE.RawShaderMaterial]
  private readonly dummy = new THREE.Object3D()

  constructor(
    textures: readonly [THREE.Texture, THREE.Texture, THREE.Texture],
    fluidVelTex: THREE.Texture,
    fluidDyeTex: THREE.Texture,
    fluidSignedMode: number,
  ) {
    this.glassGeo = createBeveledPrismGeometry(3.12, 4.16, 0.88, 0.22)
    this.glassMat = new THREE.RawShaderMaterial({
      glslVersion: THREE.GLSL3,
      vertexShader: PRISM_GLASS_VERT,
      fragmentShader: PRISM_GLASS_FRAG,
      transparent: true,
      depthWrite: false,
      side: THREE.FrontSide,
      uniforms: {
        uCamPos: { value: new THREE.Vector3() },
        uFluidDye: { value: fluidDyeTex },
        uTime: { value: 0 },
        uOpacity: { value: 0 },
      },
    })

    this.prismGlassMesh = new THREE.InstancedMesh(this.glassGeo, this.glassMat, 3)
    this.prismGlassMesh.frustumCulled = false
    this.prismGlassMesh.renderOrder = 2

    this.coreGeo = new THREE.PlaneGeometry(2.55, 3.4, 28, 36)
    const mats: THREE.RawShaderMaterial[] = []
    const cores: THREE.Mesh[] = []

    for (let i = 0; i < 3; i++) {
      const mat = new THREE.RawShaderMaterial({
        glslVersion: THREE.GLSL3,
        vertexShader: PRISM_CORE_VERT,
        fragmentShader: PRISM_CORE_FRAG,
        side: THREE.DoubleSide,
        transparent: true,
        uniforms: {
          uCamPos: { value: new THREE.Vector3() },
          uCoreMap: { value: textures[i]! },
          uFluidVel: { value: fluidVelTex },
          uFluidDye: { value: fluidDyeTex },
          uTime: { value: 0 },
          uFocus: { value: 0 },
          uOpacity: { value: 0 },
          uFluidSignedMode: { value: fluidSignedMode },
        },
      })
      const mesh = new THREE.Mesh(this.coreGeo, mat)
      mesh.userData.archiveIndex = i
      mesh.renderOrder = 1
      mats.push(mat)
      cores.push(mesh)
    }

    this.coreMats = mats as [THREE.RawShaderMaterial, THREE.RawShaderMaterial, THREE.RawShaderMaterial]
    this.coreMeshes = cores as [THREE.Mesh, THREE.Mesh, THREE.Mesh]
    this.hitMeshes = this.coreMeshes
    this.group.add(this.coreMeshes[0], this.coreMeshes[1], this.coreMeshes[2], this.prismGlassMesh)
  }

  setPanelTexture(index: 0 | 1 | 2, tex: THREE.Texture): void {
    this.coreMats[index].uniforms.uCoreMap!.value = tex
  }

  update(
    camera: THREE.PerspectiveCamera,
    fluidVelTex: THREE.Texture,
    fluidDyeTex: THREE.Texture,
    scroll: number,
    pointerX: number,
    pointerY: number,
    timeSec: number,
    focusIndex: ArchiveIndex,
    prismAngles: readonly [number, number, number],
    isPortrait: boolean,
  ): void {
    const enter = Math.max(0, Math.min(1, (scroll - 0.38) / 0.08))
    const exit = 1.0 - Math.max(0, Math.min(1, (scroll - 0.72) / 0.07))
    const vis = enter * exit

    this.prismGlassMesh.visible = vis > 0.01
    for (let i = 0; i < 3; i++) {
      this.coreMeshes[i]!.visible = vis > 0.01
    }
    if (vis <= 0.01) return

    const gu = this.glassMat.uniforms
    ;(gu.uCamPos!.value as THREE.Vector3).copy(camera.position)
    gu.uFluidDye!.value = fluidDyeTex
    gu.uTime!.value = timeSec
    gu.uOpacity!.value = vis

    const scale = isPortrait ? 0.72 : 1.0
    for (let i = 0; i < 3; i++) {
      const base = ARCHIVE_POSITIONS[i]!
      const px = isPortrait ? Math.sign(base[0]) * 0.42 : base[0]
      const py = (isPortrait ? 0.62 : 0.35) + Math.sin(timeSec * 0.7 + i * 2.1) * 0.08
      const pz = base[2]
      const isFocused = focusIndex === i

      const baseYaw = isPortrait ? 0 : i === 1 ? -0.14 : 0.14
      const ry = baseYaw + prismAngles[i]! + (isFocused ? pointerX * 0.14 : 0)
      const rx = isFocused ? -pointerY * 0.09 : 0

      this.dummy.position.set(px, py, pz)
      this.dummy.rotation.set(rx, ry, 0)
      this.dummy.scale.setScalar(scale)
      this.dummy.updateMatrix()
      this.prismGlassMesh.setMatrixAt(i, this.dummy.matrix)

      const core = this.coreMeshes[i]!
      core.position.set(px, py, pz)
      core.rotation.set(rx, ry, 0)
      core.scale.setScalar(scale)

      const cu = this.coreMats[i]!.uniforms
      ;(cu.uCamPos!.value as THREE.Vector3).copy(camera.position)
      cu.uFluidVel!.value = fluidVelTex
      cu.uFluidDye!.value = fluidDyeTex
      cu.uTime!.value = timeSec
      cu.uFocus!.value = isFocused ? 1.0 : 0.25
      cu.uOpacity!.value = vis
    }
    this.prismGlassMesh.instanceMatrix.needsUpdate = true
  }

  dispose(): void {
    this.glassGeo.dispose()
    this.glassMat.dispose()
    this.coreGeo.dispose()
    for (let i = 0; i < 3; i++) {
      this.coreMats[i]!.dispose()
    }
  }
}
