import * as THREE from 'three'
import {
  FLAMM_FUNNEL_FRAG,
  FLAMM_FUNNEL_VERT,
  SEAL_MEMBRANE_FRAG,
  SEAL_MEMBRANE_VERT,
} from '../shaders/flammFunnel.glsl'
import { BLACK_HOLE_CENTER, BlackHoleSingularity } from './BlackHoleSingularity'
import { SlingshotComets } from './SlingshotComets'

export class EventHorizonWorld {
  readonly scene = new THREE.Scene()
  readonly camera: THREE.PerspectiveCamera
  readonly blackHole: BlackHoleSingularity
  readonly comets: SlingshotComets

  private readonly funnelGeo: THREE.RingGeometry
  private readonly funnelMat: THREE.RawShaderMaterial
  private readonly funnelMesh: THREE.Mesh

  private readonly sealGeo: THREE.PlaneGeometry
  private readonly sealMat: THREE.RawShaderMaterial
  private readonly sealMesh: THREE.Mesh
  private dissolveProgress = 0

  constructor(
    mudraTexture: THREE.Texture,
    fluidVelTex: THREE.Texture,
    fluidDyeTex: THREE.Texture,
    fluidSignedMode: number,
    isMobile: boolean,
  ) {
    this.camera = new THREE.PerspectiveCamera(47, 1, 0.2, 220)
    this.scene.background = new THREE.Color(0x040406)

    // 1. Raymarched Schwarzschild Black Hole
    this.blackHole = new BlackHoleSingularity(isMobile, fluidDyeTex, fluidVelTex, fluidSignedMode)

    // 2. Sculpted Flamm's Paraboloid Geodesic Funnel around the event horizon
    this.funnelGeo = new THREE.RingGeometry(4.0, 38.0, 96, 44)
    this.funnelGeo.rotateX(-Math.PI / 2)
    this.funnelMat = new THREE.RawShaderMaterial({
      glslVersion: THREE.GLSL3,
      vertexShader: FLAMM_FUNNEL_VERT,
      fragmentShader: FLAMM_FUNNEL_FRAG,
      side: THREE.DoubleSide,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uCamPos: { value: new THREE.Vector3() },
        uFluidDye: { value: fluidDyeTex },
        uTime: { value: 0 },
        uOpacity: { value: 1 },
        uEclipseCalm: { value: 0 },
      },
    })
    this.funnelMesh = new THREE.Mesh(this.funnelGeo, this.funnelMat)
    this.funnelMesh.position.set(BLACK_HOLE_CENTER.x, BLACK_HOLE_CENTER.y, BLACK_HOLE_CENTER.z)
    this.funnelMesh.frustumCulled = false

    // 3. Curved Singularity Seal Membrane before Domain Expansion
    this.sealGeo = new THREE.PlaneGeometry(13.5, 7.6, 28, 28)
    this.sealMat = new THREE.RawShaderMaterial({
      glslVersion: THREE.GLSL3,
      vertexShader: SEAL_MEMBRANE_VERT,
      fragmentShader: SEAL_MEMBRANE_FRAG,
      side: THREE.DoubleSide,
      transparent: true,
      depthWrite: false,
      uniforms: {
        uMudraMap: { value: mudraTexture },
        uFluidDye: { value: fluidDyeTex },
        uTime: { value: 0 },
        uOpacity: { value: 1 },
        uDissolve: { value: 0 },
      },
    })
    this.sealMesh = new THREE.Mesh(this.sealGeo, this.sealMat)
    this.sealMesh.position.set(0, 0.35, -19.2)
    this.sealMesh.frustumCulled = false

    // 4 & 5. RK2 Orbital Slingshot Comets & Extruded Trajectory Ribbon
    this.comets = new SlingshotComets()

    this.scene.add(this.blackHole.mesh, this.funnelMesh, this.sealMesh, this.comets.group)
  }

  setMudraTexture(tex: THREE.Texture): void {
    this.sealMat.uniforms.uMudraMap!.value = tex
  }

  setAspect(aspect: number): void {
    this.camera.aspect = aspect
    this.camera.updateProjectionMatrix()
  }

  prewarm(renderer: THREE.WebGLRenderer, scratchTarget: THREE.WebGLRenderTarget): void {
    const prevAim = this.comets.aimLine.visible
    const prevSeal = this.sealMesh.visible
    this.comets.aimLine.visible = true
    this.sealMesh.visible = true

    renderer.compile(this.scene, this.camera)
    renderer.setRenderTarget(scratchTarget)
    renderer.render(this.scene, this.camera)
    renderer.setRenderTarget(null)

    this.comets.aimLine.visible = prevAim
    this.sealMesh.visible = prevSeal
  }

  update(
    fluidVelTex: THREE.Texture,
    fluidDyeTex: THREE.Texture,
    scroll: number,
    pointerX: number,
    pointerY: number,
    timeSec: number,
    dtSec: number,
    domainTriggered: boolean,
    aimStrength: number,
    isPortrait: boolean,
  ): void {
    const eclipseCalm = Math.max(0, Math.min(1, (scroll - 0.9) / 0.08))

    this.blackHole.update(
      this.camera,
      fluidDyeTex,
      fluidVelTex,
      timeSec,
      scroll,
      domainTriggered,
      pointerX,
      pointerY,
      dtSec,
    )

    const fu = this.funnelMat.uniforms
    ;(fu.uCamPos!.value as THREE.Vector3).copy(this.camera.position)
    fu.uFluidDye!.value = fluidDyeTex
    fu.uTime!.value = timeSec
    fu.uOpacity!.value = domainTriggered ? 0.95 : 0.42
    fu.uEclipseCalm!.value = eclipseCalm

    if (domainTriggered) {
      this.dissolveProgress = Math.min(1.3, this.dissolveProgress + Math.min(dtSec, 0.05) * 1.15)
    } else {
      this.dissolveProgress = Math.max(0, this.dissolveProgress - Math.min(dtSec, 0.05) * 2.0)
    }

    const scrollDissolve = Math.max(0, Math.min(1, (scroll - 0.84) / 0.06)) * 1.3
    const effectiveDissolve = Math.max(this.dissolveProgress, scrollDissolve)
    const sealVis = Math.max(0, 1.0 - effectiveDissolve)
    this.sealMesh.visible = sealVis > 0.01
    if (this.sealMesh.visible) {
      this.sealMesh.lookAt(this.camera.position)
      this.sealMesh.scale.setScalar((isPortrait ? 0.72 : 1.0) * (1.0 + effectiveDissolve * 0.25))
      const su = this.sealMat.uniforms
      su.uFluidDye!.value = fluidDyeTex
      su.uTime!.value = timeSec
      su.uOpacity!.value = sealVis
      su.uDissolve!.value = effectiveDissolve
    }

    this.comets.update(scroll, timeSec, dtSec, domainTriggered, aimStrength)
  }

  dispose(): void {
    this.blackHole.dispose()
    this.funnelGeo.dispose()
    this.funnelMat.dispose()
    this.sealGeo.dispose()
    this.sealMat.dispose()
    this.comets.dispose()
  }
}
