import * as THREE from 'three'
import { OBSIDIAN_SHARD_FRAG, OBSIDIAN_SHARD_VERT } from '../shaders/obsidianShard.glsl'
import { createChamferedShardGeometry } from './fractureGeometry'

function hash(n: number): number {
  const s = Math.sin(n * 127.1 + 311.7) * 43758.5453123
  return s - Math.floor(s)
}

export class ShardSwarm {
  readonly shardMesh: THREE.InstancedMesh

  private readonly shardCount: number
  private readonly shardGeo: THREE.BufferGeometry
  private readonly shardMat: THREE.RawShaderMaterial

  // Zero-GC per-instance kinematics buffers
  private readonly pos: Float32Array
  private readonly vel: Float32Array
  private readonly rot: Float32Array
  private readonly rotVel: Float32Array
  private readonly scales: Float32Array
  private readonly seeds: Float32Array

  private readonly dummy = new THREE.Object3D()
  private blastGlow = 0

  constructor(fluidDyeTex: THREE.Texture, isMobile: boolean) {
    this.shardCount = isMobile ? 54 : 84
    this.shardGeo = createChamferedShardGeometry(0.48)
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

    for (let i = 0; i < this.shardCount; i++) {
      const i3 = i * 3
      const s = hash(i * 17.13 + 5.1)
      this.seeds[i] = s
      this.scales[i] = 0.44 + hash(i * 9.7) * 0.94

      const ang = (i / this.shardCount) * Math.PI * 2 + s * 0.9
      const r = 2.6 + hash(i * 31.3) * 4.8
      this.pos[i3] = Math.cos(ang) * r
      this.pos[i3 + 1] = (hash(i * 11.9) - 0.5) * 4.6
      this.pos[i3 + 2] = 2.0 + hash(i * 23.1) * 14.0

      this.rot[i3] = hash(i * 3.1) * Math.PI * 2
      this.rot[i3 + 1] = hash(i * 4.7) * Math.PI * 2
      this.rot[i3 + 2] = hash(i * 6.3) * Math.PI * 2

      this.rotVel[i3] = (hash(i * 13.7) - 0.5) * 1.6
      this.rotVel[i3 + 1] = (hash(i * 19.1) - 0.5) * 1.9
      this.rotVel[i3 + 2] = (hash(i * 23.3) - 0.5) * 1.4
    }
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
      const py = this.pos[i3 + 1]!
      const pz = this.pos[i3 + 2]! - 9.0
      const dist = Math.hypot(px, py, pz) + 0.35
      const burst = 8.5 + s * 6.5

      this.vel[i3]! += (px / dist) * burst + nx * 6.5
      this.vel[i3 + 1]! += (py / dist) * burst + ny * 5.5
      this.vel[i3 + 2]! += (pz / dist) * (burst * 0.7)

      this.rotVel[i3]! += (s - 0.5) * 6.5
      this.rotVel[i3 + 1]! += (0.5 - s) * 7.2
    }
  }

  update(
    camera: THREE.PerspectiveCamera,
    fluidDyeTex: THREE.Texture,
    timeSec: number,
    dtSec: number,
    wellActive: boolean,
    wellX: number,
    wellY: number,
    wellZ: number,
    wellStrength: number,
    isPortrait: boolean,
  ): void {
    const dt = Math.min(dtSec, 0.05)
    this.blastGlow = this.blastGlow > 0.005 ? this.blastGlow * Math.exp(-dt * 4.5) : 0

    const su = this.shardMat.uniforms
    ;(su.uCamPos!.value as THREE.Vector3).copy(camera.position)
    su.uFluidDye!.value = fluidDyeTex
    su.uTime!.value = timeSec
    su.uBlastGlow!.value = this.blastGlow
    su.uOpacity!.value = 1.0

    const damping = Math.exp(-3.1 * dt)

    for (let i = 0; i < this.shardCount; i++) {
      const i3 = i * 3
      const s = this.seeds[i]!

      // Full 360-degree helical orbital ring framing the 4D Möbius Abyss (zero clumping)
      const baseAngle = (i / this.shardCount) * Math.PI * 2
      const vAng = baseAngle + timeSec * (0.28 + s * 0.22)
      const vRad = 4.6 + s * 4.4
      const zSpread = ((i * 7) % this.shardCount) / this.shardCount
      const tx = Math.cos(vAng) * vRad
      const ty = Math.sin(vAng) * vRad * 0.68 + Math.sin(timeSec * 0.9 + baseAngle * 2.0) * 0.75
      const tz = 1.5 + zSpread * 13.5

      let px = this.pos[i3]!
      let py = this.pos[i3 + 1]!
      let pz = this.pos[i3 + 2]!

      let vx = this.vel[i3]!
      let vy = this.vel[i3 + 1]!
      let vz = this.vel[i3 + 2]!

      const spring = 10.5
      vx += (tx - px) * spring * dt
      vy += (ty - py) * spring * dt
      vz += (tz - pz) * spring * dt

      if (wellActive && wellStrength > 0.02) {
        const dx = wellX - px
        const dy = wellY - py
        const dz = wellZ - pz
        const dist = Math.hypot(dx, dy, dz) + 0.35
        const pull = (wellStrength * 28.0) / (dist * 0.38 + 0.75)
        vx += (dx / dist) * pull * dt - (dz / dist) * pull * 0.7 * dt
        vy += (dy / dist) * pull * dt
        vz += (dz / dist) * pull * dt + (dx / dist) * pull * 0.7 * dt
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
      this.dummy.scale.setScalar(this.scales[i]! * (isPortrait ? 0.78 : 1.0))
      this.dummy.updateMatrix()
      this.shardMesh.setMatrixAt(i, this.dummy.matrix)
    }
    this.shardMesh.instanceMatrix.needsUpdate = true
  }

  dispose(): void {
    this.shardGeo.dispose()
    this.shardMat.dispose()
  }
}
