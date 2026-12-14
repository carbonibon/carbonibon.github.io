import * as THREE from 'three'
import {
  CORE_DOME_FRAG,
  CORE_DOME_VERT,
  CORE_GYRO_FRAG,
  CORE_GYRO_VERT,
  CURL_PARTICLES_FRAG,
  CURL_PARTICLES_VERT,
  SCULPTURAL_CORE_FRAG,
  SCULPTURAL_CORE_VERT,
} from '../shaders/sculpturalCore.glsl'

function hash(n: number): number {
  const s = Math.sin(n * 127.1 + 311.7) * 43758.5453123
  return s - Math.floor(s)
}

export class SculpturalCoreWorld {
  readonly scene = new THREE.Scene()
  readonly camera: THREE.PerspectiveCamera

  private readonly domeGeo: THREE.SphereGeometry
  private readonly domeMat: THREE.RawShaderMaterial
  private readonly domeMesh: THREE.Mesh

  private readonly coreGeo: THREE.TorusKnotGeometry
  private readonly coreMat: THREE.RawShaderMaterial
  private readonly coreMesh: THREE.Mesh

  private readonly particleGeo: THREE.BufferGeometry
  private readonly particleMat: THREE.RawShaderMaterial
  private readonly particlePoints: THREE.Points

  private readonly gyroGeo: THREE.TorusGeometry
  private readonly gyroMat: THREE.RawShaderMaterial
  private readonly gyroMesh: THREE.InstancedMesh
  private readonly dummy = new THREE.Object3D()

  constructor(
    coverTexture: THREE.Texture,
    fluidVelTex: THREE.Texture,
    fluidDyeTex: THREE.Texture,
    fluidSignedMode: number,
    isMobile: boolean,
  ) {
    this.camera = new THREE.PerspectiveCamera(44, 1, 0.2, 160)

    // 1. Volumetric studio obsidian dome
    this.domeGeo = new THREE.SphereGeometry(68, 32, 24)
    this.domeMat = new THREE.RawShaderMaterial({
      glslVersion: THREE.GLSL3,
      vertexShader: CORE_DOME_VERT,
      fragmentShader: CORE_DOME_FRAG,
      side: THREE.BackSide,
      depthWrite: false,
      uniforms: {
        uCamPos: { value: new THREE.Vector3() },
        uFluidDye: { value: fluidDyeTex },
        uTime: { value: 0 },
        uDiveGlow: { value: 0 },
      },
    })
    this.domeMesh = new THREE.Mesh(this.domeGeo, this.domeMat)
    this.domeMesh.frustumCulled = false

    // 2. Analytical Liquid-Obsidian Torus-Knot Sculpture
    this.coreGeo = new THREE.TorusKnotGeometry(2.05, 0.64, isMobile ? 150 : 220, isMobile ? 32 : 44, 2, 3)
    this.coreMat = new THREE.RawShaderMaterial({
      glslVersion: THREE.GLSL3,
      vertexShader: SCULPTURAL_CORE_VERT,
      fragmentShader: SCULPTURAL_CORE_FRAG,
      side: THREE.FrontSide,
      uniforms: {
        uCamPos: { value: new THREE.Vector3() },
        uCoverMap: { value: coverTexture },
        uFluidVel: { value: fluidVelTex },
        uFluidDye: { value: fluidDyeTex },
        uTime: { value: 0 },
        uCleave: { value: 0 },
        uDiveGlow: { value: 0 },
        uSlashDir: { value: new THREE.Vector2(0.78, 0.66) },
        uFluidSignedMode: { value: fluidSignedMode },
      },
    })
    this.coreMesh = new THREE.Mesh(this.coreGeo, this.coreMat)

    // 3. GPU 3D Simplex Curl-Noise ink particle ribbon
    const pCount = isMobile ? 1400 : 2800
    const pPos = new Float32Array(pCount * 3)
    const pSeeds = new Float32Array(pCount * 3)
    for (let i = 0; i < pCount; i++) {
      const i3 = i * 3
      const s1 = hash(i * 11.3 + 1.7)
      const s2 = hash(i * 29.7 + 3.1)
      const s3 = hash(i * 47.1 + 7.9)
      pSeeds[i3] = s1
      pSeeds[i3 + 1] = s2
      pSeeds[i3 + 2] = s3

      const a = s1 * Math.PI * 2
      const r = 2.6 + s3 * 2.8
      pPos[i3] = Math.cos(a) * r
      pPos[i3 + 1] = (s2 - 0.5) * 3.4
      pPos[i3 + 2] = Math.sin(a) * r
    }
    this.particleGeo = new THREE.BufferGeometry()
    this.particleGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3))
    this.particleGeo.setAttribute('aSeedVec', new THREE.BufferAttribute(pSeeds, 3))

    this.particleMat = new THREE.RawShaderMaterial({
      glslVersion: THREE.GLSL3,
      vertexShader: CURL_PARTICLES_VERT,
      fragmentShader: CURL_PARTICLES_FRAG,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uTime: { value: 0 },
        uCleave: { value: 0 },
        uPointScale: { value: isMobile ? 28.0 : 42.0 },
      },
    })
    this.particlePoints = new THREE.Points(this.particleGeo, this.particleMat)
    this.particlePoints.frustumCulled = false

    // 4. Three tilted razor-thin chrome-obsidian orbital rings
    this.gyroGeo = new THREE.TorusGeometry(3.45, 0.018, 10, 128)
    this.gyroMat = new THREE.RawShaderMaterial({
      glslVersion: THREE.GLSL3,
      vertexShader: CORE_GYRO_VERT,
      fragmentShader: CORE_GYRO_FRAG,
      transparent: true,
      uniforms: {
        uCamPos: { value: new THREE.Vector3() },
        uCleave: { value: 0 },
      },
    })
    this.gyroMesh = new THREE.InstancedMesh(this.gyroGeo, this.gyroMat, 3)
    this.gyroMesh.frustumCulled = false

    this.scene.add(this.domeMesh, this.coreMesh, this.particlePoints, this.gyroMesh)
  }

  setCoverTexture(tex: THREE.Texture): void {
    this.coreMat.uniforms.uCoverMap!.value = tex
  }

  setAspect(aspect: number): void {
    this.camera.aspect = aspect
    this.camera.updateProjectionMatrix()
  }

  prewarm(renderer: THREE.WebGLRenderer, scratchTarget: THREE.WebGLRenderTarget): void {
    this.rendererSyncMatrices()
    renderer.compile(this.scene, this.camera)
    renderer.setRenderTarget(scratchTarget)
    renderer.render(this.scene, this.camera)
    renderer.setRenderTarget(null)
  }

  private rendererSyncMatrices(): void {
    for (let i = 0; i < 3; i++) {
      this.dummy.position.set(0, 0, 0)
      this.dummy.rotation.set(i * 0.65, i * 0.85, i * 0.4)
      this.dummy.scale.setScalar(1.0 + i * 0.16)
      this.dummy.updateMatrix()
      this.gyroMesh.setMatrixAt(i, this.dummy.matrix)
    }
    this.gyroMesh.instanceMatrix.needsUpdate = true
  }

  update(
    fluidVelTex: THREE.Texture,
    fluidDyeTex: THREE.Texture,
    scroll: number,
    pointerX: number,
    pointerY: number,
    timeSec: number,
    cleaveAmount: number,
    slashAngle: number,
    isPortrait: boolean,
  ): void {
    const diveGlow = Math.max(0, Math.min(1, (scroll - 0.16) / 0.11))

    this.coreMesh.rotation.y = timeSec * 0.14 + pointerX * 0.22
    this.coreMesh.rotation.x = Math.sin(timeSec * 0.22) * 0.12 - pointerY * 0.14
    this.coreMesh.scale.setScalar(isPortrait ? 0.86 : 1.0)

    const du = this.domeMat.uniforms
    ;(du.uCamPos!.value as THREE.Vector3).copy(this.camera.position)
    du.uFluidDye!.value = fluidDyeTex
    du.uTime!.value = timeSec
    du.uDiveGlow!.value = diveGlow

    const cu = this.coreMat.uniforms
    ;(cu.uCamPos!.value as THREE.Vector3).copy(this.camera.position)
    cu.uFluidVel!.value = fluidVelTex
    cu.uFluidDye!.value = fluidDyeTex
    cu.uTime!.value = timeSec
    cu.uCleave!.value = cleaveAmount
    cu.uDiveGlow!.value = diveGlow
    ;(cu.uSlashDir!.value as THREE.Vector2).set(Math.cos(slashAngle), Math.sin(slashAngle))

    const pu = this.particleMat.uniforms
    pu.uTime!.value = timeSec
    pu.uCleave!.value = cleaveAmount
    pu.uPointScale!.value = isPortrait ? 30.0 : 44.0

    const gu = this.gyroMat.uniforms
    ;(gu.uCamPos!.value as THREE.Vector3).copy(this.camera.position)
    gu.uCleave!.value = cleaveAmount

    for (let i = 0; i < 3; i++) {
      this.dummy.position.set(0, 0, 0)
      this.dummy.rotation.set(
        0.58 + i * 0.62 + timeSec * (0.14 + i * 0.05),
        i * 0.95 - timeSec * (0.18 + i * 0.04) + pointerX * 0.2,
        i * 0.48 + timeSec * 0.08,
      )
      this.dummy.scale.setScalar((0.98 + i * 0.17 + cleaveAmount * 0.18) * (isPortrait ? 0.88 : 1.0))
      this.dummy.updateMatrix()
      this.gyroMesh.setMatrixAt(i, this.dummy.matrix)
    }
    this.gyroMesh.instanceMatrix.needsUpdate = true
  }

  dispose(): void {
    this.domeGeo.dispose()
    this.domeMat.dispose()
    this.coreGeo.dispose()
    this.coreMat.dispose()
    this.particleGeo.dispose()
    this.particleMat.dispose()
    this.gyroGeo.dispose()
    this.gyroMat.dispose()
  }
}
