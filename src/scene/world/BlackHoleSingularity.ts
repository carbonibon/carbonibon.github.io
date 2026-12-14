import * as THREE from 'three'
import { BLACK_HOLE_FRAG, BLACK_HOLE_VERT } from '../shaders/blackHole.glsl'

export const BLACK_HOLE_CENTER = new THREE.Vector3(0, 0.4, -28.0)

export class BlackHoleSingularity {
  readonly mesh: THREE.Mesh
  private readonly geometry: THREE.PlaneGeometry
  private readonly material: THREE.RawShaderMaterial
  private currentFade = 0

  constructor(
    isMobile: boolean,
    fluidDyeTex: THREE.Texture,
    fluidVelTex: THREE.Texture,
    fluidSignedMode: number,
  ) {
    this.geometry = new THREE.PlaneGeometry(52, 52, 1, 1)
    this.material = new THREE.RawShaderMaterial({
      glslVersion: THREE.GLSL3,
      vertexShader: BLACK_HOLE_VERT,
      fragmentShader: BLACK_HOLE_FRAG,
      transparent: true,
      depthWrite: false,
      depthTest: true,
      uniforms: {
        uCamPos: { value: new THREE.Vector3() },
        uHoleCenter: { value: BLACK_HOLE_CENTER },
        uFluidDye: { value: fluidDyeTex },
        uFluidVel: { value: fluidVelTex },
        uTime: { value: 0 },
        uOpacity: { value: 1 },
        uEclipseCalm: { value: 0 },
        uTilt: { value: new THREE.Vector2() },
        uFluidSignedMode: { value: fluidSignedMode },
        uMaxSteps: { value: isMobile ? 52 : 84 },
      },
    })

    this.mesh = new THREE.Mesh(this.geometry, this.material)
    this.mesh.position.copy(BLACK_HOLE_CENTER)
    this.mesh.frustumCulled = false
    this.mesh.visible = true
    this.mesh.renderOrder = 3
  }

  update(
    camera: THREE.PerspectiveCamera,
    fluidDyeTex: THREE.Texture,
    fluidVelTex: THREE.Texture,
    timeSec: number,
    scroll: number,
    domainTriggered: boolean,
    pointerX: number,
    pointerY: number,
    dtSec: number,
  ): void {
    const targetFade = domainTriggered ? 1.0 : 0.48
    const damp = 1 - Math.pow(1 - 0.14, Math.min(dtSec, 0.05) * 60)
    this.currentFade += (targetFade - this.currentFade) * damp

    const eclipseCalm = Math.max(0, Math.min(1, (scroll - 0.9) / 0.08))

    this.mesh.visible = this.currentFade > 0.005
    if (!this.mesh.visible) return

    this.mesh.quaternion.copy(camera.quaternion)

    const u = this.material.uniforms
    ;(u.uCamPos!.value as THREE.Vector3).copy(camera.position)
    u.uFluidDye!.value = fluidDyeTex
    u.uFluidVel!.value = fluidVelTex
    u.uTime!.value = timeSec
    u.uOpacity!.value = this.currentFade
    u.uEclipseCalm!.value = eclipseCalm
    ;(u.uTilt!.value as THREE.Vector2).set(pointerX, pointerY)
  }

  dispose(): void {
    this.geometry.dispose()
    this.material.dispose()
  }
}
