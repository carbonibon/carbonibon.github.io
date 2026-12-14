import * as THREE from 'three'
import { MANGA_PANEL_FRAG, MANGA_PANEL_VERT } from '../shaders/mangaPanel.glsl'
import { createFractureGeometry } from './fractureGeometry'

export class ShatteredSpread {
  readonly mesh: THREE.Mesh
  private readonly geometry: THREE.BufferGeometry
  private readonly material: THREE.RawShaderMaterial

  constructor(texture: THREE.Texture) {
    // 6x3 grid -> 36 crisp triangular shards rendered in a single draw call
    this.geometry = createFractureGeometry(6.4, 3.6, 6, 3, 17)
    this.material = new THREE.RawShaderMaterial({
      glslVersion: THREE.GLSL3,
      vertexShader: MANGA_PANEL_VERT,
      fragmentShader: MANGA_PANEL_FRAG,
      side: THREE.DoubleSide,
      transparent: true,
      uniforms: {
        uMap: { value: texture },
        uPointer: { value: new THREE.Vector2() },
        uTime: { value: 0 },
        uScrollVel: { value: 0 },
        uShatter: { value: 1 },
        uOrbitMix: { value: 0 },
        uMagnetStrength: { value: 0.7 },
        uOpacity: { value: 0 },
        uFocus: { value: 0.15 },
        uCrackGlow: { value: 0.45 },
        uBorder: { value: 1 },
        uEdgeFade: { value: 0 },
        uParallax: { value: 0.025 },
        uSlashOrigin: { value: new THREE.Vector2() },
        uSlashDir: { value: new THREE.Vector2(0.8, 0.6) },
        uSlashPulse: { value: 0 },
        uSplitBias: { value: 0 },
      },
    })

    this.mesh = new THREE.Mesh(this.geometry, this.material)
    this.mesh.position.set(0, 0.2, 10.0)
    this.mesh.visible = false
  }

  update(
    scroll: number,
    scrollVel: number,
    pointerX: number,
    pointerY: number,
    timeSec: number,
    slashAngle: number,
    slashPulse: number,
    isPortrait: boolean,
  ): void {
    const enterFade = Math.max(0, Math.min(1, (scroll - 0.13) / 0.08))
    const exitFade = 1 - Math.max(0, Math.min(1, (scroll - 0.37) / 0.07))
    const opacity = enterFade * exitFade

    this.mesh.visible = opacity > 0.005
    if (!this.mesh.visible) return

    // Assemble from shard chaos (0.15 -> 0.24), lock cleanly (0.24 -> 0.33), explode outward (0.33 -> 0.43)
    const assembleT = 1 - Math.max(0, Math.min(1, (scroll - 0.15) / 0.09))
    const explodeT = Math.max(0, Math.min(1, (scroll - 0.33) / 0.10))
    const shatter = Math.pow(assembleT, 1.5) * 0.85 + Math.pow(explodeT, 1.3) * 1.45 + slashPulse * 0.28

    const scale = isPortrait ? 0.68 : 1.18
    this.mesh.scale.setScalar(scale)
    this.mesh.position.y = (isPortrait ? 0.92 : 0.72) + Math.sin(timeSec * 0.7) * 0.05
    this.mesh.rotation.y = pointerX * 0.08
    this.mesh.rotation.x = -pointerY * 0.05

    const u = this.material.uniforms
    ;(u.uPointer!.value as THREE.Vector2).set(pointerX, pointerY)
    u.uTime!.value = timeSec
    u.uScrollVel!.value = scrollVel
    u.uShatter!.value = shatter
    u.uMagnetStrength!.value = Math.max(0, 1.0 - assembleT - explodeT) * 0.95
    u.uOpacity!.value = opacity
    u.uCrackGlow!.value = Math.min(2.0, 0.28 + shatter * 0.9 + slashPulse * 1.4)
    ;(u.uSlashDir!.value as THREE.Vector2).set(Math.cos(slashAngle), Math.sin(slashAngle))
    u.uSlashPulse!.value = slashPulse
  }

  dispose(): void {
    this.geometry.dispose()
    this.material.dispose()
  }
}
