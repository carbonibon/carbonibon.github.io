import * as THREE from 'three'
import { MANGA_PANEL_FRAG, MANGA_PANEL_VERT } from '../shaders/mangaPanel.glsl'
import { createSlicedHalfGeometry } from './fractureGeometry'

export class CoverPanel {
  readonly group = new THREE.Group()
  private readonly upperGeo: THREE.BufferGeometry
  private readonly lowerGeo: THREE.BufferGeometry
  private readonly upperMat: THREE.RawShaderMaterial
  private readonly lowerMat: THREE.RawShaderMaterial
  private readonly upperMesh: THREE.Mesh
  private readonly lowerMesh: THREE.Mesh

  constructor(texture: THREE.Texture) {
    const width = 3.4
    const height = 4.53

    this.upperGeo = createSlicedHalfGeometry(width, height, 1)
    this.lowerGeo = createSlicedHalfGeometry(width, height, -1)

    const makeMat = (splitBias: number) =>
      new THREE.RawShaderMaterial({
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
          uShatter: { value: 0 },
          uOrbitMix: { value: 0 },
          uMagnetStrength: { value: 0 },
          uOpacity: { value: 1 },
          uFocus: { value: 0 },
          uCrackGlow: { value: 0 },
          uBorder: { value: 0 },
          uEdgeFade: { value: 0.28 },
          uParallax: { value: 0.022 },
          uSlashOrigin: { value: new THREE.Vector2() },
          uSlashDir: { value: new THREE.Vector2(0.75, 0.65) },
          uSlashPulse: { value: 0 },
          uSplitBias: { value: splitBias },
        },
      })

    this.upperMat = makeMat(1)
    this.lowerMat = makeMat(-1)

    this.upperMesh = new THREE.Mesh(this.upperGeo, this.upperMat)
    this.lowerMesh = new THREE.Mesh(this.lowerGeo, this.lowerMat)

    this.group.position.set(0, 0.25, 36.0)
    this.group.add(this.upperMesh, this.lowerMesh)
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
    const visFade = 1 - Math.max(0, Math.min(1, (scroll - 0.18) / 0.06))
    this.group.visible = visFade > 0.005
    if (!this.group.visible) return

    // Diagonal katana slice unfolds across scroll 0.12 -> 0.21 + immediate swipe pulse
    const scrollSlice = Math.max(0, Math.min(1, (scroll - 0.12) / 0.09))
    const sliceOffset = scrollSlice * 2.1 + slashPulse * 0.22

    this.upperMesh.position.set(-sliceOffset * 0.78, sliceOffset * 0.56, sliceOffset * 0.85)
    this.upperMesh.rotation.z = sliceOffset * 0.11
    this.lowerMesh.position.set(sliceOffset * 0.82, -sliceOffset * 0.62, -sliceOffset * 0.45)
    this.lowerMesh.rotation.z = -sliceOffset * 0.13

    this.group.position.y = (isPortrait ? 0.45 : 0.25) + Math.sin(timeSec * 0.8) * 0.06
    this.group.rotation.y = pointerX * 0.09
    this.group.rotation.x = -pointerY * 0.06

    const slashDirX = Math.cos(slashAngle)
    const slashDirY = Math.sin(slashAngle)

    for (const mat of [this.upperMat, this.lowerMat]) {
      const u = mat.uniforms
      ;(u.uPointer!.value as THREE.Vector2).set(pointerX, pointerY)
      u.uTime!.value = timeSec
      u.uScrollVel!.value = scrollVel
      u.uOpacity!.value = visFade
      u.uCrackGlow!.value = Math.min(1.6, scrollSlice * 1.4 + slashPulse * 1.8)
      ;(u.uSlashDir!.value as THREE.Vector2).set(slashDirX, slashDirY)
      u.uSlashPulse!.value = slashPulse
    }
  }

  dispose(): void {
    this.upperGeo.dispose()
    this.lowerGeo.dispose()
    this.upperMat.dispose()
    this.lowerMat.dispose()
  }
}
