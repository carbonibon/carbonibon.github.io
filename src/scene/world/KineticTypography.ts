import * as THREE from 'three'
import type { Lang } from '../../content/copy'
import { KINETIC_TYPE_FRAG, KINETIC_TYPE_VERT } from '../shaders/kineticType.glsl'

const TEX_W = 1024
const TEX_H = 220

const HEADLINES: Record<Lang, string> = {
  en: 'CODE AS PHYSICS',
  tr: 'KOD DEĞİL, FİZİK',
}

export class KineticTypography {
  readonly mesh: THREE.Mesh

  private readonly canvas: HTMLCanvasElement
  private readonly ctx: CanvasRenderingContext2D | null
  private readonly texture: THREE.CanvasTexture
  private readonly geometry: THREE.PlaneGeometry
  private readonly material: THREE.RawShaderMaterial
  private currentLang: Lang = 'en'
  private disposed = false

  constructor(fluidVelTex: THREE.Texture, fluidDyeTex: THREE.Texture, fluidSignedMode: number) {
    this.canvas = document.createElement('canvas')
    this.canvas.width = TEX_W
    this.canvas.height = TEX_H
    this.ctx = this.canvas.getContext('2d')

    this.texture = new THREE.CanvasTexture(this.canvas)
    this.texture.colorSpace = THREE.NoColorSpace
    this.texture.minFilter = THREE.LinearFilter
    this.texture.magFilter = THREE.LinearFilter
    this.texture.generateMipmaps = false

    this.drawPlate('en')
    void document.fonts?.ready.then(() => {
      if (!this.disposed) {
        this.drawPlate(this.currentLang)
      }
    })

    this.geometry = new THREE.PlaneGeometry(11.0, 2.36, 32, 8)
    this.material = new THREE.RawShaderMaterial({
      glslVersion: THREE.GLSL3,
      vertexShader: KINETIC_TYPE_VERT,
      fragmentShader: KINETIC_TYPE_FRAG,
      side: THREE.DoubleSide,
      transparent: true,
      depthWrite: false,
      uniforms: {
        uCamPos: { value: new THREE.Vector3() },
        uTypeTex: { value: this.texture },
        uFluidVel: { value: fluidVelTex },
        uFluidDye: { value: fluidDyeTex },
        uTime: { value: 0 },
        uOpacity: { value: 1 },
        uFluidSignedMode: { value: fluidSignedMode },
      },
    })

    this.mesh = new THREE.Mesh(this.geometry, this.material)
    this.mesh.position.set(0, 0.65, -2.5)
    this.mesh.visible = true
  }

  setLang(lang: Lang): void {
    if (this.currentLang === lang) return
    this.currentLang = lang
    this.drawPlate(lang)
  }

  private drawPlate(lang: Lang): void {
    const ctx = this.ctx
    if (!ctx) return

    const headline = HEADLINES[lang]
    ctx.clearRect(0, 0, TEX_W, TEX_H)
    ctx.fillStyle = '#000000'
    ctx.fillRect(0, 0, TEX_W, TEX_H)

    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'

    ctx.fillStyle = '#f2f1ec'
    ctx.font = '800 138px "Barlow Condensed", sans-serif'
    ctx.fillText(headline, TEX_W * 0.5, TEX_H * 0.52)

    this.texture.needsUpdate = true
  }

  update(
    camera: THREE.PerspectiveCamera,
    fluidVelTex: THREE.Texture,
    fluidDyeTex: THREE.Texture,
    timeSec: number,
    isPortrait: boolean,
  ): void {
    this.mesh.visible = true
    this.mesh.scale.setScalar(isPortrait ? 0.52 : 0.78)
    this.mesh.position.y = isPortrait ? 0.85 : 0.65
    this.mesh.lookAt(camera.position.x * 0.3, camera.position.y * 0.3, camera.position.z)

    const u = this.material.uniforms
    ;(u.uCamPos!.value as THREE.Vector3).copy(camera.position)
    u.uFluidVel!.value = fluidVelTex
    u.uFluidDye!.value = fluidDyeTex
    u.uTime!.value = timeSec
    u.uOpacity!.value = 1.0
  }

  dispose(): void {
    this.disposed = true
    this.geometry.dispose()
    this.material.dispose()
    this.texture.dispose()
  }
}
