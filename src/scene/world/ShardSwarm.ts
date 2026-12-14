import * as THREE from 'three'
import {
  OBSIDIAN_SHARD_FRAG,
  OBSIDIAN_SHARD_VERT,
  SHATTER_CORE_FRAG,
  SHATTER_CORE_VERT,
} from '../shaders/obsidianShard.glsl'
import { ARCHIVE_POSITIONS } from './ArtifactPrisms'
import { createChamferedShardGeometry } from './fractureGeometry'

function hash(n: number): number {
  const s = Math.sin(n * 127.1 + 311.7) * 43758.5453123
  return s - Math.floor(s)
}

export class ShardSwarm {
  readonly group = new THREE.Group()
  readonly shardMesh: THREE.InstancedMesh
  readonly coreMesh: THREE.Mesh

  private readonly shardCount: number
  private readonly shardGeo: THREE.BufferGeometry
  private readonly shardMat: THREE.RawShaderMaterial
  private readonly coreGeo: THREE.PlaneGeometry
  private readonly coreMat: THREE.RawShaderMaterial

  // Zero-GC per-instance kinematics buffers
  private readonly pos: Float32Array
  private readonly vel: Float32Array
  private readonly rot: Float32Array
  private readonly rotVel: Float32Array
  private readonly scales: Float32Array
  private readonly seeds: Float32Array
  private readonly crownIdx: Uint8Array

  private readonly dummy = new THREE.Object3D()
  private blastGlow = 0

  constructor(
    shatterTexture: THREE.Texture,
    fluidVelTex: THREE.Texture,
    fluidDyeTex: THREE.Texture,
    fluidSignedMode: number,
    isMobile: boolean,
  ) {
    this.shardCount = isMobile ? 88 : 120
    this.shardGeo = createChamferedShardGeometry(0.46)
    this.shardMat = new THREE.RawShaderMaterial({
      glslVersion: THREE.GLSL3,
      vertexShader: OBSIDIAN_SHARD_VERT,
      fragmentShader: OBSIDIAN_SHARD_FRAG,
      transparent: true,
      uniforms: {
        uCamPos: { value: new THREE.Vector3() },
        uFluidDye: { value: fluidDyeTex },
        uTime: { value: 0 },
        uBlastGlow: { value: 0 },
        uOpacity: { value: 1 },
      },
    })

    this.shardMesh = new THREE.InstancedMesh(this.shardGeo, this.shardMat, this.shardCount)
    this.shardMesh.frustumCulled = false

    this.pos = new Float32Array(this.shardCount * 3)
    this.vel = new Float32Array(this.shardCount * 3)
    this.rot = new Float32Array(this.shardCount * 3)
    this.rotVel = new Float32Array(this.shardCount * 3)
    this.scales = new Float32Array(this.shardCount)
    this.seeds = new Float32Array(this.shardCount)
    this.crownIdx = new Uint8Array(this.shardCount)

    for (let i = 0; i < this.shardCount; i++) {
      const i3 = i * 3
      const s = hash(i * 17.13 + 5.1)
      this.seeds[i] = s
      this.scales[i] = 0.42 + hash(i * 9.7) * 0.92
      this.crownIdx[i] = i % 3

      const ang = (i / this.shardCount) * Math.PI * 2 + s * 0.8
      const r = 1.6 + hash(i * 31.3) * 4.8
      this.pos[i3] = Math.cos(ang) * r
      this.pos[i3 + 1] = (hash(i * 11.9) - 0.5) * 4.4 + 0.35
      this.pos[i3 + 2] = 10.0 + Math.sin(ang) * r * 0.7

      this.rot[i3] = hash(i * 3.1) * Math.PI * 2
      this.rot[i3 + 1] = hash(i * 4.7) * Math.PI * 2
      this.rot[i3 + 2] = hash(i * 6.3) * Math.PI * 2

      this.rotVel[i3] = (hash(i * 13.7) - 0.5) * 1.6
      this.rotVel[i3 + 1] = (hash(i * 19.1) - 0.5) * 1.9
      this.rotVel[i3 + 2] = (hash(i * 23.3) - 0.5) * 1.4
    }

    // 36x20 curved fluid-refracted relief core for spread_shatter.webp (1120x630 16:9)
    this.coreGeo = new THREE.PlaneGeometry(7.6, 4.27, 36, 20)
    this.coreMat = new THREE.RawShaderMaterial({
      glslVersion: THREE.GLSL3,
      vertexShader: SHATTER_CORE_VERT,
      fragmentShader: SHATTER_CORE_FRAG,
      side: THREE.DoubleSide,
      transparent: true,
      uniforms: {
        uCamPos: { value: new THREE.Vector3() },
        uShatterMap: { value: shatterTexture },
        uFluidVel: { value: fluidVelTex },
        uFluidDye: { value: fluidDyeTex },
        uTime: { value: 0 },
        uOpacity: { value: 0 },
        uBlastGlow: { value: 0 },
        uWellStrength: { value: 0 },
        uFluidSignedMode: { value: fluidSignedMode },
      },
    })

    this.coreMesh = new THREE.Mesh(this.coreGeo, this.coreMat)
    this.coreMesh.position.set(0, 0.3, 10.0)

    this.group.add(this.coreMesh, this.shardMesh)
  }

  setShatterTexture(tex: THREE.Texture): void {
    this.coreMat.uniforms.uShatterMap!.value = tex
  }

  triggerBlast(dirX: number, dirY: number): void {
    this.blastGlow = 1.0
    const len = Math.hypot(dirX, dirY) || 1
    const nx = dirX / len
    const ny = dirY / len

    for (let i = 0; i < this.shardCount; i++) {
      const i3 = i * 3
      const s = this.seeds[i]!
      const px = this.pos[i3]!
      const py = this.pos[i3 + 1]! - 0.35
      const pz = this.pos[i3 + 2]! - 10.0
      const dist = Math.hypot(px, py, pz) + 0.35
      const burst = 7.5 + s * 6.5

      this.vel[i3]! += (px / dist) * burst + nx * 6.2
      this.vel[i3 + 1]! += (py / dist) * burst + ny * 5.2
      this.vel[i3 + 2]! += (pz / dist) * (burst * 0.7)

      this.rotVel[i3]! += (s - 0.5) * 6.0
      this.rotVel[i3 + 1]! += (0.5 - s) * 7.0
    }
  }

  update(
    camera: THREE.PerspectiveCamera,
    fluidVelTex: THREE.Texture,
    fluidDyeTex: THREE.Texture,
    scroll: number,
    timeSec: number,
    dtSec: number,
    cleaveAmount: number,
    wellActive: boolean,
    wellX: number,
    wellY: number,
    wellZ: number,
    wellStrength: number,
    isPortrait: boolean,
  ): void {
    const dt = Math.min(dtSec, 0.05)
    this.blastGlow = this.blastGlow > 0.005 ? this.blastGlow * Math.exp(-dt * 4.5) : 0

    // Core shatter panel visibility across Act II
    const coreEnter = Math.max(0, Math.min(1, (scroll - 0.17) / 0.06))
    const coreExit = 1.0 - Math.max(0, Math.min(1, (scroll - 0.42) / 0.07))
    const coreVis = coreEnter * coreExit
    this.coreMesh.visible = coreVis > 0.01
    if (this.coreMesh.visible) {
      this.coreMesh.scale.setScalar(isPortrait ? 0.66 : 1.0)
      this.coreMesh.position.y = (isPortrait ? 0.65 : 0.3) + Math.sin(timeSec * 0.8) * 0.04
      const cu = this.coreMat.uniforms
      ;(cu.uCamPos!.value as THREE.Vector3).copy(camera.position)
      cu.uFluidVel!.value = fluidVelTex
      cu.uFluidDye!.value = fluidDyeTex
      cu.uTime!.value = timeSec
      cu.uOpacity!.value = coreVis
      cu.uBlastGlow!.value = this.blastGlow
      cu.uWellStrength!.value = wellStrength
    }

    // Shards remain continuous from Act I cleave through Act III prism crowns
    const shardEnter = Math.max(0, Math.min(1, (scroll - 0.09) / 0.08 + cleaveAmount * 0.8))
    const shardExit = 1.0 - Math.max(0, Math.min(1, (scroll - 0.72) / 0.06))
    const shardVis = shardEnter * shardExit
    this.shardMesh.visible = shardVis > 0.01
    if (!this.shardMesh.visible) return

    const su = this.shardMat.uniforms
    ;(su.uCamPos!.value as THREE.Vector3).copy(camera.position)
    su.uFluidDye!.value = fluidDyeTex
    su.uTime!.value = timeSec
    su.uBlastGlow!.value = this.blastGlow
    su.uOpacity!.value = shardVis

    // Transition weights: 0..0.19 Cleave cluster -> 0.19..0.44 Fracture vortex -> 0.44..0.74 Prism crowns
    const toVortex = Math.max(0, Math.min(1, (scroll - 0.15) / 0.09))
    const toCrowns = Math.max(0, Math.min(1, (scroll - 0.40) / 0.09))
    const damping = Math.exp(-3.2 * dt)

    for (let i = 0; i < this.shardCount; i++) {
      const i3 = i * 3
      const s = this.seeds[i]!
      const crown = this.crownIdx[i]!

      let tx = 0
      let ty = 0
      let tz = 0

      if (toCrowns > 0.001) {
        const aPos = ARCHIVE_POSITIONS[crown]!
        const cx = isPortrait ? Math.sign(aPos[0]) * 0.42 : aPos[0]
        const cy = (isPortrait ? 0.62 : 0.35) + (i % 2 === 0 ? 2.55 : -2.55)
        const cz = aPos[2]
        const orbitA = timeSec * (0.48 + (crown - 1) * 0.12) + (i / this.shardCount) * Math.PI * 12
        const orbitR = 1.35 + s * 0.95
        const crX = cx + Math.cos(orbitA) * orbitR
        const crY = cy + Math.sin(orbitA * 1.4 + s * 4.0) * 0.25
        const crZ = cz + Math.sin(orbitA) * orbitR

        const vAng = timeSec * (0.42 + s * 0.35) + s * 6.28
        const vRad = 2.6 + s * 3.8
        const vx = Math.cos(vAng) * vRad
        const vy = 0.35 + Math.sin(vAng * 1.3 + s * 3.0) * 1.85
        const vz = 10.0 + Math.sin(vAng) * vRad * 0.72

        tx = vx + (crX - vx) * toCrowns
        ty = vy + (crY - vy) * toCrowns
        tz = vz + (crZ - vz) * toCrowns
      } else {
        // Blend between Act I cleave seam halo (z=34.8) and Act II swirling fracture vortex (z=10.0)
        const seamAng = (i / this.shardCount) * Math.PI * 2 + timeSec * 0.35
        const seamR = 2.2 + s * 2.1 + cleaveAmount * 1.8
        const sx = Math.cos(seamAng) * seamR
        const sy = 0.35 + Math.sin(seamAng) * seamR * 0.85
        const sz = 34.8 + Math.sin(seamAng * 2.0) * 1.1

        const vAng = timeSec * (0.42 + s * 0.35) + s * 6.28
        const vRad = 2.6 + s * 3.8
        const vx = Math.cos(vAng) * vRad
        const vy = 0.35 + Math.sin(vAng * 1.3 + s * 3.0) * 1.85
        const vz = 10.0 + Math.sin(vAng) * vRad * 0.72

        tx = sx + (vx - sx) * toVortex
        ty = sy + (vy - sy) * toVortex
        tz = sz + (vz - sz) * toVortex
      }

      let px = this.pos[i3]!
      let py = this.pos[i3 + 1]!
      let pz = this.pos[i3 + 2]!

      let vx = this.vel[i3]!
      let vy = this.vel[i3 + 1]!
      let vz = this.vel[i3 + 2]!

      // Spring toward sculpted phase target
      const spring = 11.5
      vx += (tx - px) * spring * dt
      vy += (ty - py) * spring * dt
      vz += (tz - pz) * spring * dt

      // Act II Hold 3D Gravity Well attraction & swirl
      if (wellActive && wellStrength > 0.02 && toCrowns < 0.75) {
        const dx = wellX - px
        const dy = wellY + 1.2 - py
        const dz = wellZ - pz
        const dist = Math.hypot(dx, dy, dz) + 0.35
        const pull = (wellStrength * 26.0) / (dist * 0.4 + 0.8)
        vx += (dx / dist) * pull * dt - (dz / dist) * pull * 0.65 * dt
        vy += (dy / dist) * pull * dt
        vz += (dz / dist) * pull * dt + (dx / dist) * pull * 0.65 * dt
      }

      vx *= damping
      vy *= damping
      vz *= damping

      px += vx * dt
      py += vy * dt
      pz += vz * dt

      this.pos[i3] = px
      this.pos[i3 + 1] = py
      this.pos[i3 + 2] = pz
      this.vel[i3] = vx
      this.vel[i3 + 1] = vy
      this.vel[i3 + 2] = vz

      const rx = this.rot[i3]! + this.rotVel[i3]! * dt
      const ry = this.rot[i3 + 1]! + this.rotVel[i3 + 1]! * dt
      const rz = this.rot[i3 + 2]! + this.rotVel[i3 + 2]! * dt
      this.rot[i3] = rx
      this.rot[i3 + 1] = ry
      this.rot[i3 + 2] = rz

      this.dummy.position.set(px, py, pz)
      this.dummy.rotation.set(rx, ry, rz)
      this.dummy.scale.setScalar(this.scales[i]! * (1.0 - toCrowns * 0.36) * (isPortrait ? 0.78 : 1.0))
      this.dummy.updateMatrix()
      this.shardMesh.setMatrixAt(i, this.dummy.matrix)
    }
    this.shardMesh.instanceMatrix.needsUpdate = true
  }

  dispose(): void {
    this.shardGeo.dispose()
    this.shardMat.dispose()
    this.coreGeo.dispose()
    this.coreMat.dispose()
  }
}
