import * as THREE from 'three'
import {
  GYRO_RING_FRAG,
  GYRO_RING_VERT,
  RELIEF_MONOLITH_FRAG,
  RELIEF_MONOLITH_VERT,
} from '../shaders/reliefMonolith.glsl'
import { createReliefMonolithGeometry } from './fractureGeometry'

const RING_COUNT = 3

export class InkReliefMonolith {
  readonly group = new THREE.Group()
  readonly slabMesh: THREE.Mesh
  readonly gyroMesh: THREE.InstancedMesh

  private readonly slabGeo: THREE.BufferGeometry
  private readonly slabMat: THREE.RawShaderMaterial
  private readonly ringGeo: THREE.TorusGeometry
  private readonly ringMat: THREE.RawShaderMaterial

  private readonly dummy = new THREE.Object3D()

  constructor(coverTexture: THREE.Texture, fluidVelTex: THREE.Texture, fluidDyeTex: THREE.Texture, fluidSignedMode: number) {
    // 56x72 high-subdivision 3D obsidian relief monolith matching cover_architect 3:4 proportion
    this.slabGeo = createReliefMonolithGeometry(4.65, 6.2, 56, 72, 0.28)
    this.slabMat = new THREE.RawShaderMaterial({
      glslVersion: THREE.GLSL3,
      vertexShader: RELIEF_MONOLITH_VERT,
      fragmentShader: RELIEF_MONOLITH_FRAG,
      transparent: true,
      uniforms: {
        uCamPos: { value: new THREE.Vector3() },
        uCoverMap: { value: coverTexture },
        uFluidVel: { value: fluidVelTex },
        uFluidDye: { value: fluidDyeTex },
        uPointer: { value: new THREE.Vector2() },
        uTime: { value: 0 },
        uCleave: { value: 0 },
        uOpacity: { value: 1 },
        uSlashPulse: { value: 0 },
        uFluidSignedMode: { value: fluidSignedMode },
      },
    })

    this.slabMesh = new THREE.Mesh(this.slabGeo, this.slabMat)
    this.slabMesh.position.set(0, 0.35, 34.8)

    // 3 razor-sleek faceted obsidian astrolabe rings orbiting the relief monolith
    this.ringGeo = new THREE.TorusGeometry(1.0, 0.006, 6, 96)
    this.ringMat = new THREE.RawShaderMaterial({
      glslVersion: THREE.GLSL3,
      vertexShader: GYRO_RING_VERT,
      fragmentShader: GYRO_RING_FRAG,
      transparent: true,
      uniforms: {
        uCamPos: { value: new THREE.Vector3() },
        uFluidDye: { value: fluidDyeTex },
        uOpacity: { value: 1 },
        uSlashPulse: { value: 0 },
      },
    })

    this.gyroMesh = new THREE.InstancedMesh(this.ringGeo, this.ringMat, RING_COUNT)
    this.gyroMesh.position.copy(this.slabMesh.position)
    this.gyroMesh.frustumCulled = false

    this.group.add(this.slabMesh, this.gyroMesh)
  }

  setCoverTexture(tex: THREE.Texture): void {
    this.slabMat.uniforms.uCoverMap!.value = tex
  }

  update(
    camera: THREE.PerspectiveCamera,
    fluidVelTex: THREE.Texture,
    fluidDyeTex: THREE.Texture,
    scroll: number,
    pointerX: number,
    pointerY: number,
    timeSec: number,
    cleaveAmount: number,
    slashPulse: number,
    isPortrait: boolean,
  ): void {
    const exitFade = 1.0 - Math.max(0, Math.min(1, (scroll - 0.24) / 0.07))
    const visible = exitFade > 0.01
    this.slabMesh.visible = visible
    this.gyroMesh.visible = visible
    if (!visible) return

    const baseScale = isPortrait ? 0.72 : 1.0
    const yBase = isPortrait ? 0.85 : 0.32
    this.slabMesh.scale.setScalar(baseScale)
    this.slabMesh.position.y = yBase + Math.sin(timeSec * 0.75) * 0.05
    this.slabMesh.rotation.y = pointerX * 0.14
    this.slabMesh.rotation.x = -pointerY * 0.09

    this.gyroMesh.position.copy(this.slabMesh.position)

    const su = this.slabMat.uniforms
    ;(su.uCamPos!.value as THREE.Vector3).copy(camera.position)
    su.uFluidVel!.value = fluidVelTex
    su.uFluidDye!.value = fluidDyeTex
    ;(su.uPointer!.value as THREE.Vector2).set(pointerX, pointerY)
    su.uTime!.value = timeSec
    su.uCleave!.value = cleaveAmount
    su.uOpacity!.value = exitFade
    su.uSlashPulse!.value = slashPulse

    const ru = this.ringMat.uniforms
    ;(ru.uCamPos!.value as THREE.Vector3).copy(camera.position)
    ru.uFluidDye!.value = fluidDyeTex
    ru.uOpacity!.value = exitFade
    ru.uSlashPulse!.value = slashPulse

    const radii = [3.28, 3.68, 4.12] as const
    const expand = 1.0 + cleaveAmount * 0.28 + slashPulse * 0.22
    for (let i = 0; i < RING_COUNT; i++) {
      const r = radii[i]! * baseScale * expand
      const speed = 0.28 + i * 0.14 + cleaveAmount * 0.45
      this.dummy.position.set(0, 0, 0)
      this.dummy.rotation.set(
        0.55 + i * 0.62 + timeSec * speed * (i % 2 === 0 ? 1 : -1) + pointerY * 0.18,
        i * 1.15 + timeSec * speed * 0.7 + pointerX * 0.22,
        i * 0.78 + cleaveAmount * 0.5,
      )
      this.dummy.scale.setScalar(r)
      this.dummy.updateMatrix()
      this.gyroMesh.setMatrixAt(i, this.dummy.matrix)
    }
    this.gyroMesh.instanceMatrix.needsUpdate = true
  }

  dispose(): void {
    this.slabGeo.dispose()
    this.slabMat.dispose()
    this.ringGeo.dispose()
    this.ringMat.dispose()
  }
}
