import * as THREE from 'three'
import type { ArchiveIndex } from '../../engine/store'
import { SPECIMEN_POSITIONS } from '../CinemaCameraRig'
import {
  ASH_DUST_FRAG,
  ASH_DUST_VERT,
  SANCTUARY_DOME_FRAG,
  SANCTUARY_DOME_VERT,
  SPECIMEN_FRAG,
  SPECIMEN_VERT,
} from '../shaders/obsidianSpecimen.glsl'
import { createSculptedSpecimenGeometry } from './fractureGeometry'

function hash(n: number): number {
  const s = Math.sin(n * 127.1 + 311.7) * 43758.5453123
  return s - Math.floor(s)
}

const SEEDS = [11, 29, 47] as const

export class SpecimenSanctuaryWorld {
  readonly scene = new THREE.Scene()
  readonly camera: THREE.PerspectiveCamera
  readonly hitMeshes: THREE.Mesh[] = []

  private readonly domeGeo: THREE.SphereGeometry
  private readonly domeMat: THREE.RawShaderMaterial
  private readonly domeMesh: THREE.Mesh

  private readonly dustGeo: THREE.BufferGeometry
  private readonly dustMat: THREE.RawShaderMaterial
  private readonly dustPoints: THREE.Points

  private readonly specimenGeos: THREE.BufferGeometry[] = []
  private readonly specimenMats: THREE.RawShaderMaterial[] = []
  private readonly specimenMeshes: THREE.Mesh[] = []

  // Zero-GC anchor scratch vector
  private readonly anchorLocal = new THREE.Vector3()
  private readonly anchorWorld = new THREE.Vector3()
  private readonly anchorProj = new THREE.Vector3()

  constructor(
    panelTextures: readonly [THREE.Texture, THREE.Texture, THREE.Texture],
    fluidVelTex: THREE.Texture,
    fluidDyeTex: THREE.Texture,
    fluidSignedMode: number,
    isMobile: boolean,
  ) {
    this.camera = new THREE.PerspectiveCamera(45, 1, 0.2, 180)

    // 1. Atmospheric obsidian studio mist dome + volumetric light shafts
    this.domeGeo = new THREE.SphereGeometry(75, 32, 24)
    this.domeMat = new THREE.RawShaderMaterial({
      glslVersion: THREE.GLSL3,
      vertexShader: SANCTUARY_DOME_VERT,
      fragmentShader: SANCTUARY_DOME_FRAG,
      side: THREE.BackSide,
      depthWrite: false,
      uniforms: {
        uCamPos: { value: new THREE.Vector3() },
        uFluidDye: { value: fluidDyeTex },
        uTime: { value: 0 },
      },
    })
    this.domeMesh = new THREE.Mesh(this.domeGeo, this.domeMat)
    this.domeMesh.frustumCulled = false

    // 2. Suspended silver ash micro-motes for spatial depth cues
    const dustCount = isMobile ? 480 : 900
    const dPos = new Float32Array(dustCount * 3)
    const dSeeds = new Float32Array(dustCount)
    for (let i = 0; i < dustCount; i++) {
      const i3 = i * 3
      const s = hash(i * 19.7 + 3.3)
      dSeeds[i] = s
      const a = hash(i * 41.1) * Math.PI * 2
      const r = 3.2 + hash(i * 61.9) * 15.0
      dPos[i3] = Math.cos(a) * r
      dPos[i3 + 1] = (hash(i * 17.3) - 0.5) * 9.0
      dPos[i3 + 2] = Math.sin(a) * r
    }
    this.dustGeo = new THREE.BufferGeometry()
    this.dustGeo.setAttribute('position', new THREE.BufferAttribute(dPos, 3))
    this.dustGeo.setAttribute('aSeed', new THREE.BufferAttribute(dSeeds, 1))
    this.dustMat = new THREE.RawShaderMaterial({
      glslVersion: THREE.GLSL3,
      vertexShader: ASH_DUST_VERT,
      fragmentShader: ASH_DUST_FRAG,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uTime: { value: 0 },
        uPointScale: { value: isMobile ? 22.0 : 32.0 },
      },
    })
    this.dustPoints = new THREE.Points(this.dustGeo, this.dustMat)
    this.dustPoints.frustumCulled = false

    this.scene.add(this.domeMesh, this.dustPoints)

    // 3. Three chiseled asymmetric obsidian-crystal specimens in a 120° constellation
    for (let i = 0; i < 3; i++) {
      const geo = createSculptedSpecimenGeometry(SEEDS[i]!)
      const mat = new THREE.RawShaderMaterial({
        glslVersion: THREE.GLSL3,
        vertexShader: SPECIMEN_VERT,
        fragmentShader: SPECIMEN_FRAG,
        transparent: true,
        uniforms: {
          uCamPos: { value: new THREE.Vector3() },
          uModelMatrixInv: { value: new THREE.Matrix4() },
          uPlateTex: { value: panelTextures[i]! },
          uFluidVel: { value: fluidVelTex },
          uFluidDye: { value: fluidDyeTex },
          uTime: { value: 0 },
          uFocus: { value: i === 0 ? 1 : 0 },
          uFluidSignedMode: { value: fluidSignedMode },
        },
      })

      const mesh = new THREE.Mesh(geo, mat)
      const [px, py, pz] = SPECIMEN_POSITIONS[i]!
      mesh.position.set(px, py, pz)
      mesh.userData.archiveIndex = i
      this.specimenGeos.push(geo)
      this.specimenMats.push(mat)
      this.specimenMeshes.push(mesh)
      this.hitMeshes.push(mesh)
      this.scene.add(mesh)
    }
  }

  setPanelTexture(index: 0 | 1 | 2, tex: THREE.Texture): void {
    this.specimenMats[index]!.uniforms.uPlateTex!.value = tex
  }

  setAspect(aspect: number): void {
    this.camera.aspect = aspect
    this.camera.updateProjectionMatrix()
  }

  prewarm(renderer: THREE.WebGLRenderer, scratchTarget: THREE.WebGLRenderTarget): void {
    renderer.compile(this.scene, this.camera)
    renderer.setRenderTarget(scratchTarget)
    renderer.render(this.scene, this.camera)
    renderer.setRenderTarget(null)
  }

  getSpecimenScreenAnchor(
    index: ArchiveIndex,
    widthCss: number,
    heightCss: number,
    side: 'left' | 'right',
    out: { x: number; y: number },
  ): boolean {
    if (index < 0 || index > 2) return false
    const mesh = this.specimenMeshes[index]!
    this.camera.updateMatrixWorld()
    this.anchorLocal.setFromMatrixColumn(this.camera.matrixWorld, 0)
    const dirSign = side === 'right' ? 1.24 : -1.24
    this.anchorWorld.copy(mesh.position).addScaledVector(this.anchorLocal, dirSign)
    this.anchorWorld.y += 0.45
    this.anchorProj.copy(this.anchorWorld).project(this.camera)
    if (this.anchorProj.z > 1) return false
    out.x = (this.anchorProj.x * 0.5 + 0.5) * widthCss
    out.y = (-this.anchorProj.y * 0.5 + 0.5) * heightCss
    return true
  }

  update(
    fluidVelTex: THREE.Texture,
    fluidDyeTex: THREE.Texture,
    pointerX: number,
    pointerY: number,
    timeSec: number,
    focusedIndex: ArchiveIndex,
    prismAngles: readonly [number, number, number],
    isPortrait: boolean,
  ): void {
    const du = this.domeMat.uniforms
    ;(du.uCamPos!.value as THREE.Vector3).copy(this.camera.position)
    du.uFluidDye!.value = fluidDyeTex
    du.uTime!.value = timeSec

    this.dustMat.uniforms.uTime!.value = timeSec
    this.dustMat.uniforms.uPointScale!.value = isPortrait ? 22.0 : 32.0

    for (let i = 0; i < 3; i++) {
      const mesh = this.specimenMeshes[i]!
      const mat = this.specimenMats[i]!
      const [px, py, pz] = SPECIMEN_POSITIONS[i]!
      const isFocused = focusedIndex === i

      mesh.position.set(px, py + Math.sin(timeSec * 0.85 + i * 2.1) * 0.14, pz)

      // Orient crystal toward constellation outward radial + user drag turntable inertia
      const baseYaw = Math.atan2(px, pz)
      mesh.rotation.y =
        baseYaw + prismAngles[i]! + Math.sin(timeSec * 0.32 + i * 1.4) * 0.18 + (isFocused ? pointerX * 0.22 : 0)
      mesh.rotation.x = Math.cos(timeSec * 0.4 + i) * 0.06 + (isFocused ? -pointerY * 0.14 : 0)
      mesh.scale.setScalar((isFocused ? 1.08 : 0.94) * (isPortrait ? 0.86 : 1.0))
      mesh.updateMatrixWorld()

      const u = mat.uniforms
      ;(u.uCamPos!.value as THREE.Vector3).copy(this.camera.position)
      ;(u.uModelMatrixInv!.value as THREE.Matrix4).copy(mesh.matrixWorld).invert()
      u.uFluidVel!.value = fluidVelTex
      u.uFluidDye!.value = fluidDyeTex
      u.uTime!.value = timeSec
      u.uFocus!.value = isFocused ? 1.0 : 0.25
    }
  }

  dispose(): void {
    this.domeGeo.dispose()
    this.domeMat.dispose()
    this.dustGeo.dispose()
    this.dustMat.dispose()
    for (let i = 0; i < 3; i++) {
      this.specimenGeos[i]!.dispose()
      this.specimenMats[i]!.dispose()
    }
  }
}
