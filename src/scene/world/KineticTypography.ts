import * as THREE from 'three'
import type { Lang } from '../../content/copy'
import { KINETIC_TYPE_FRAG, KINETIC_TYPE_VERT } from '../shaders/kineticType.glsl'

const TEX_W = 1024
const TEX_H = 256

const HEADLINES: Record<Lang, readonly [string, string]> = {
  en: ['CODE AS PHYSICS', '8 YRS JS · AI · MATH · WEBGL2'],
  tr: ['KOD DEĞİL, FİZİK', '8 YIL JS · AI · MATEMATİK · FİZİK'],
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

    this.geometry = new THREE.PlaneGeometry(11.6, 2.9, 32, 8)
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
        uOpacity: { value: 0 },
        uFluidSignedMode: { value: fluidSignedMode },
      },
    })

    this.mesh = new THREE.Mesh(this.geometry, this.material)
    this.mesh.position.set(0, 2.85, 5.2)
    this.mesh.visible = false
  }

  setLang(lang: Lang): void {
    if (this.currentLang === lang) return
    this.currentLang = lang
    this.drawPlate(lang)
  }

  private drawPlate(lang: Lang): void {
    const ctx = this.ctx
    if (!ctx) return

    const [headline, sub] = HEADLINES[lang]
    ctx.clearRect(0, 0, TEX_W, TEX_H)
    ctx.fillStyle = '#000000'
    ctx.fillRect(0, 0, TEX_W, TEX_H)

    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'

    ctx.fillStyle = '#f2f1ec'
    ctx.font = '800 132px "Barlow Condensed", sans-serif'
    ctx.fillText(headline, TEX_W * 0.5, TEX_H * 0.43)

    ctx.fillStyle = '#9ca0aa'
    ctx.font = '500 22px "IBM Plex Mono", monospace'
    ctx.fillText(sub, TEX_W * 0.5, TEX_H * 0.80)

    this.texture.needsUpdate = true
  }

  update(
    camera: THREE.PerspectiveCamera,
    fluidVelTex: THREE.Texture,
    fluidDyeTex: THREE.Texture,
    scroll: number,
    timeSec: number,
    isPortrait: boolean,
  ): void {
    const enter = Math.max(0, Math.min(1, (scroll - 0.19) / 0.06))
    const exit = 1.0 - Math.max(0, Math.min(1, (scroll - 0.41) / 0.07))
    const vis = enter * exit
    this.mesh.visible = vis > 0.01
    if (!this.mesh.visible) return

    this.mesh.scale.setScalar(isPortrait ? 0.52 : 1.0)
    this.mesh.position.y = isPortrait ? 3.15 : 2.95

    const u = this.material.uniforms
    ;(u.uCamPos!.value as THREE.Vector3).copy(camera.position)
    u.uFluidVel!.value = fluidVelTex
    u.uFluidDye!.value = fluidDyeTex
    u.uTime!.value = timeSec
    u.uOpacity!.value = vis
  }

  dispose(): void {
    this.disposed = true
    this.geometry.dispose()
    this.material.dispose()
    this.texture.dispose()
  }
}
