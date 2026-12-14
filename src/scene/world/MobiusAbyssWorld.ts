import * as THREE from 'three'
import type { Lang } from '../../content/copy'
import { MOBIUS_ABYSS_FRAG, MOBIUS_ABYSS_VERT } from '../shaders/mobiusWarp.glsl'
import { KineticTypography } from './KineticTypography'
import { ShardSwarm } from './ShardSwarm'

export class MobiusAbyssWorld {
  readonly scene = new THREE.Scene()
  readonly camera: THREE.PerspectiveCamera
  readonly shardSwarm: ShardSwarm
  readonly kineticType: KineticTypography

  private readonly manifoldGeo: THREE.CylinderGeometry
  private readonly manifoldMat: THREE.RawShaderMaterial
  private readonly manifoldMesh: THREE.Mesh

  constructor(
    shatterTexture: THREE.Texture,
    fluidVelTex: THREE.Texture,
    fluidDyeTex: THREE.Texture,
    fluidSignedMode: number,
    isMobile: boolean,
  ) {
    this.camera = new THREE.PerspectiveCamera(52, 1, 0.2, 180)
    this.scene.background = new THREE.Color(0x040406)

    // 1. 4D Conformal Hypersphere Möbius Ribbed Manifold (axis along Z)
    this.manifoldGeo = new THREE.CylinderGeometry(
      11.2,
      11.2,
      58,
      isMobile ? 54 : 76,
      isMobile ? 76 : 112,
      true,
    )
    this.manifoldGeo.rotateX(Math.PI / 2)

    this.manifoldMat = new THREE.RawShaderMaterial({
      glslVersion: THREE.GLSL3,
      vertexShader: MOBIUS_ABYSS_VERT,
      fragmentShader: MOBIUS_ABYSS_FRAG,
      side: THREE.BackSide,
      uniforms: {
        uCamPos: { value: new THREE.Vector3() },
        uShatterMap: { value: shatterTexture },
        uFluidVel: { value: fluidVelTex },
        uFluidDye: { value: fluidDyeTex },
        uTime: { value: 0 },
        uWarpPhase: { value: 0 },
        uWellStrength: { value: 0 },
        uWellWorld: { value: new THREE.Vector3() },
        uFluidSignedMode: { value: fluidSignedMode },
      },
    })

    this.manifoldMesh = new THREE.Mesh(this.manifoldGeo, this.manifoldMat)
    this.manifoldMesh.position.set(0, 0, 8.5)
    this.manifoldMesh.frustumCulled = false

    // 2. Beveled obsidian shards orbiting helical flight curve
    this.shardSwarm = new ShardSwarm(fluidDyeTex, isMobile)

    // 3. 3D Jacobian-Caustic kinetic headline floating inside the fold
    this.kineticType = new KineticTypography(fluidVelTex, fluidDyeTex, fluidSignedMode)

    this.scene.add(this.manifoldMesh, this.shardSwarm.shardMesh, this.kineticType.mesh)
  }

  setShatterTexture(tex: THREE.Texture): void {
    this.manifoldMat.uniforms.uShatterMap!.value = tex
  }

  setLang(lang: Lang): void {
    this.kineticType.setLang(lang)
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

  update(
    fluidVelTex: THREE.Texture,
    fluidDyeTex: THREE.Texture,
    scroll: number,
    timeSec: number,
    dtSec: number,
    wellActive: boolean,
    wellX: number,
    wellY: number,
    wellZ: number,
    wellStrength: number,
    isPortrait: boolean,
  ): void {
    const warpU = Math.max(0, Math.min(1, (scroll - 0.20) / 0.34))
    const mu = this.manifoldMat.uniforms
    ;(mu.uCamPos!.value as THREE.Vector3).copy(this.camera.position)
    mu.uFluidVel!.value = fluidVelTex
    mu.uFluidDye!.value = fluidDyeTex
    mu.uTime!.value = timeSec
    mu.uWarpPhase!.value = 0.65 + warpU * 2.4
    mu.uWellStrength!.value = wellStrength
    ;(mu.uWellWorld!.value as THREE.Vector3).set(wellX, wellY, wellZ)

    this.shardSwarm.update(
      this.camera,
      fluidDyeTex,
      timeSec,
      dtSec,
      wellActive,
      wellX,
      wellY,
      wellZ,
      wellStrength,
      isPortrait,
    )

    this.kineticType.update(this.camera, fluidVelTex, fluidDyeTex, timeSec, isPortrait)
  }

  dispose(): void {
    this.manifoldGeo.dispose()
    this.manifoldMat.dispose()
    this.shardSwarm.dispose()
    this.kineticType.dispose()
  }
}
