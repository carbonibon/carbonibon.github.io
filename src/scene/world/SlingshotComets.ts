import * as THREE from 'three'
import {
  AIM_ARC_FRAG,
  AIM_ARC_VERT,
  COMET_STREAK_FRAG,
  COMET_STREAK_VERT,
} from '../shaders/cometStreak.glsl'
import { BLACK_HOLE_CENTER } from './BlackHoleSingularity'

const MAX_COMETS = 420
const ARC_STEPS = 64
const GRAV_K = 128.0
const MIN_EVENT_RADIUS = 7.4

export class SlingshotComets {
  readonly group = new THREE.Group()
  readonly cometsMesh: THREE.InstancedMesh
  readonly aimLine: THREE.Mesh

  private readonly streakGeo: THREE.PlaneGeometry
  private readonly streakMat: THREE.RawShaderMaterial
  private readonly arcGeo: THREE.BufferGeometry
  private readonly arcMat: THREE.RawShaderMaterial

  private readonly cPos = new Float32Array(MAX_COMETS * 3)
  private readonly cVel = new Float32Array(MAX_COMETS * 3)
  private readonly cLife = new Float32Array(MAX_COMETS)
  private readonly cIntensity: THREE.InstancedBufferAttribute
  private readonly cIntensityArr = new Float32Array(MAX_COMETS)

  private readonly arcPos = new Float32Array(ARC_STEPS * 2 * 3)
  private readonly arcUvs = new Float32Array(ARC_STEPS * 2 * 2)

  // Zero-GC scratch objects
  private readonly scratchVec = new THREE.Vector3()
  private readonly scratchDir = new THREE.Vector3()
  private readonly scratchLaunchOrigin = new THREE.Vector3()
  private readonly scratchLaunchVel = new THREE.Vector3()
  private readonly scratchUp = new THREE.Vector3(0, 1, 0)
  private readonly scratchPos = new THREE.Vector3()
  private readonly scratchVel = new THREE.Vector3()
  private readonly scratchSide = new THREE.Vector3()
  private readonly scratchLook = new THREE.Matrix4()
  private readonly scratchFinal = new THREE.Matrix4()
  private readonly scratchQuat = new THREE.Quaternion()

  private writeCursor = 0
  private activeComets = 0
  private initialRingDone = false
  private aimValid = false

  constructor() {
    this.streakGeo = new THREE.PlaneGeometry(0.11, 1.0, 1, 1)
    this.streakGeo.rotateX(Math.PI / 2)

    const instAttr = new THREE.InstancedBufferAttribute(this.cIntensityArr, 1)
    this.cIntensity = instAttr
    this.streakGeo.setAttribute('aCometIntensity', instAttr)

    this.streakMat = new THREE.RawShaderMaterial({
      glslVersion: THREE.GLSL3,
      vertexShader: COMET_STREAK_VERT,
      fragmentShader: COMET_STREAK_FRAG,
      side: THREE.DoubleSide,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uOpacity: { value: 1 },
      },
    })

    this.cometsMesh = new THREE.InstancedMesh(this.streakGeo, this.streakMat, MAX_COMETS)
    this.cometsMesh.frustumCulled = false
    this.cometsMesh.renderOrder = 4

    const indices: number[] = []
    for (let i = 0; i < ARC_STEPS; i++) {
      const u = i / (ARC_STEPS - 1)
      const vi = i * 4
      this.arcUvs[vi] = u
      this.arcUvs[vi + 1] = 0
      this.arcUvs[vi + 2] = u
      this.arcUvs[vi + 3] = 1
      if (i < ARC_STEPS - 1) {
        const a = i * 2
        const b = a + 1
        const c = a + 2
        const d = a + 3
        indices.push(a, b, c, b, d, c)
      }
    }
    this.arcGeo = new THREE.BufferGeometry()
    this.arcGeo.setAttribute('position', new THREE.BufferAttribute(this.arcPos, 3))
    this.arcGeo.setAttribute('uv', new THREE.BufferAttribute(this.arcUvs, 2))
    this.arcGeo.setIndex(indices)

    this.arcMat = new THREE.RawShaderMaterial({
      glslVersion: THREE.GLSL3,
      vertexShader: AIM_ARC_VERT,
      fragmentShader: AIM_ARC_FRAG,
      side: THREE.DoubleSide,
      transparent: true,
      depthWrite: false,
      depthTest: false,
      uniforms: {
        uTime: { value: 0 },
        uOpacity: { value: 0 },
      },
    })

    this.aimLine = new THREE.Mesh(this.arcGeo, this.arcMat)
    this.aimLine.frustumCulled = false
    this.aimLine.visible = false
    this.aimLine.renderOrder = 6

    this.group.add(this.cometsMesh, this.aimLine)
  }

  get activeCount(): number {
    return this.activeComets
  }

  private accelAt(x: number, y: number, z: number, vx: number, vy: number, vz: number, out: THREE.Vector3): void {
    const dx = BLACK_HOLE_CENTER.x - x
    const dy = BLACK_HOLE_CENTER.y - y
    const dz = BLACK_HOLE_CENTER.z - z
    const r2 = dx * dx + dy * dy + dz * dz
    const r = Math.sqrt(r2) + 0.001
    const grav = GRAV_K / (r2 * r + 4.5)
    const grBoost = 1.0 + 3.2 / (r2 + 2.5)
    const g = grav * grBoost
    const dragStrength = 14.0 / (r2 * r + 8.0)
    out.set(
      dx * g - dz * dragStrength - vx * 0.015,
      dy * g - vy * 0.02,
      dz * g + dx * dragStrength - vz * 0.015,
    )
  }

  private spawnComet(
    px: number,
    py: number,
    pz: number,
    vx: number,
    vy: number,
    vz: number,
    life: number,
  ): void {
    const idx = this.writeCursor
    this.writeCursor = (this.writeCursor + 1) % MAX_COMETS
    const i3 = idx * 3
    this.cPos[i3] = px
    this.cPos[i3 + 1] = py
    this.cPos[i3 + 2] = pz
    this.cVel[i3] = vx
    this.cVel[i3 + 1] = vy
    this.cVel[i3 + 2] = vz
    this.cLife[idx] = life
  }

  seedOrbitalRing(): void {
    const cx = BLACK_HOLE_CENTER.x
    const cy = BLACK_HOLE_CENTER.y
    const cz = BLACK_HOLE_CENTER.z
    for (let i = 0; i < 160; i++) {
      const ang = (i / 160) * Math.PI * 2 + (Math.random() - 0.5) * 0.35
      // Elliptical halo tilted in XY-XZ strictly outside Event Horizon & corona radius
      const r = 7.8 + Math.random() * 9.5
      const px = cx + Math.cos(ang) * r
      const pz = cz + Math.sin(ang) * r * 0.85
      const py = cy + Math.sin(ang) * (r * 0.24) + (Math.random() - 0.5) * 1.2
      const speed = Math.sqrt(GRAV_K / r) * (0.88 + Math.random() * 0.24)
      this.spawnComet(
        px,
        py,
        pz,
        -Math.sin(ang) * speed,
        Math.cos(ang) * speed * 0.24 + (Math.random() - 0.5) * 1.0,
        Math.cos(ang) * speed * 0.85,
        2.2 + Math.random() * 0.8,
      )
    }
  }

  launchCometBurst(ndcX: number, ndcY: number, camera: THREE.PerspectiveCamera, count = 28): void {
    this.scratchVec.set(ndcX, ndcY, 0.5).unproject(camera)
    this.scratchDir.subVectors(this.scratchVec, camera.position).normalize()
    const targetZ = BLACK_HOLE_CENTER.z + 5.5
    const tPlane = (targetZ - camera.position.z) / (Math.abs(this.scratchDir.z) > 1e-4 ? this.scratchDir.z : -1)
    const distPlane = Math.max(tPlane, 6.0)
    let spawnX = camera.position.x + this.scratchDir.x * distPlane
    let spawnY = camera.position.y + this.scratchDir.y * distPlane

    // Push outside Event Horizon minimum safety sphere
    const offX = spawnX - BLACK_HOLE_CENTER.x
    const offY = spawnY - BLACK_HOLE_CENTER.y
    const flatR = Math.hypot(offX, offY)
    if (flatR < MIN_EVENT_RADIUS) {
      const push = (MIN_EVENT_RADIUS + 0.6) / Math.max(flatR, 0.01)
      spawnX = BLACK_HOLE_CENTER.x + offX * push
      spawnY = BLACK_HOLE_CENTER.y + offY * push
    }

    for (let i = 0; i < count; i++) {
      const ang = Math.random() * Math.PI * 2
      const rad = Math.random() * 1.3
      const px = spawnX + Math.cos(ang) * rad
      const py = spawnY + Math.sin(ang) * rad
      const pz = BLACK_HOLE_CENTER.z + (Math.random() - 0.5) * 3.8

      const dx = px - BLACK_HOLE_CENTER.x
      const dy = py - BLACK_HOLE_CENTER.y
      const dz = pz - BLACK_HOLE_CENTER.z
      const dist = Math.max(Math.hypot(dx, dy, dz), 4.6)
      const speed = Math.sqrt(GRAV_K / dist) * (0.82 + Math.random() * 0.36)
      const invP = 1 / Math.max(Math.hypot(dx, dz), 0.1)

      this.spawnComet(
        px,
        py,
        pz,
        (-dz * invP) * speed + (Math.random() - 0.5) * 1.5,
        -dy * 0.18 + (Math.random() - 0.5) * 1.4,
        (dx * invP) * speed + (Math.random() - 0.5) * 1.5,
        2.0 + Math.random() * 0.8,
      )
    }
  }

  updateAimArc(
    startNdcX: number,
    startNdcY: number,
    currNdcX: number,
    currNdcY: number,
    camera: THREE.PerspectiveCamera,
    active: boolean,
  ): void {
    this.aimValid = active
    this.aimLine.visible = active
    if (!active) return

    this.scratchVec.set(startNdcX, startNdcY, 0.5).unproject(camera)
    this.scratchDir.subVectors(this.scratchVec, camera.position).normalize()
    const targetZ = BLACK_HOLE_CENTER.z + 9.0
    const tPlane = (targetZ - camera.position.z) / (Math.abs(this.scratchDir.z) > 1e-4 ? this.scratchDir.z : -1)
    const d = Math.max(tPlane, 5.5)
    this.scratchLaunchOrigin.set(
      camera.position.x + this.scratchDir.x * d,
      camera.position.y + this.scratchDir.y * d,
      BLACK_HOLE_CENTER.z + 9.0,
    )

    const dragX = startNdcX - currNdcX
    const dragY = startNdcY - currNdcY
    this.scratchLaunchVel.set(dragX * 16.5 + 3.4, dragY * 13.0, -Math.hypot(dragX, dragY) * 5.8 - 3.2)

    let px = this.scratchLaunchOrigin.x
    let py = this.scratchLaunchOrigin.y
    let pz = this.scratchLaunchOrigin.z
    let vx = this.scratchLaunchVel.x
    let vy = this.scratchLaunchVel.y
    let vz = this.scratchLaunchVel.z
    const stepDt = 0.048
    const halfWidth = 0.085

    for (let i = 0; i < ARC_STEPS; i++) {
      this.scratchPos.set(px, py, pz)
      this.scratchVel.set(vx, vy, vz).normalize()
      this.scratchDir.subVectors(camera.position, this.scratchPos).normalize()
      this.scratchSide.crossVectors(this.scratchVel, this.scratchDir).normalize().multiplyScalar(halfWidth)

      const i6 = i * 6
      this.arcPos[i6] = px - this.scratchSide.x
      this.arcPos[i6 + 1] = py - this.scratchSide.y
      this.arcPos[i6 + 2] = pz - this.scratchSide.z
      this.arcPos[i6 + 3] = px + this.scratchSide.x
      this.arcPos[i6 + 4] = py + this.scratchSide.y
      this.arcPos[i6 + 5] = pz + this.scratchSide.z

      this.accelAt(px, py, pz, vx, vy, vz, this.scratchVec)
      const mx = px + vx * (stepDt * 0.5)
      const my = py + vy * (stepDt * 0.5)
      const mz = pz + vz * (stepDt * 0.5)
      const mvx = vx + this.scratchVec.x * (stepDt * 0.5)
      const mvy = vy + this.scratchVec.y * (stepDt * 0.5)
      const mvz = vz + this.scratchVec.z * (stepDt * 0.5)

      this.accelAt(mx, my, mz, mvx, mvy, mvz, this.scratchDir)
      px += mvx * stepDt
      py += mvy * stepDt
      pz += mvz * stepDt
      vx += this.scratchDir.x * stepDt
      vy += this.scratchDir.y * stepDt
      vz += this.scratchDir.z * stepDt
    }

    this.arcGeo.attributes.position!.needsUpdate = true
  }

  fireAimedVolley(): void {
    if (!this.aimValid) return
    this.aimValid = false
    this.aimLine.visible = false

    const ox = this.scratchLaunchOrigin.x
    const oy = this.scratchLaunchOrigin.y
    const oz = this.scratchLaunchOrigin.z
    const vx = this.scratchLaunchVel.x
    const vy = this.scratchLaunchVel.y
    const vz = this.scratchLaunchVel.z

    for (let i = 0; i < 36; i++) {
      const spread = 0.45
      this.spawnComet(
        ox + (Math.random() - 0.5) * spread,
        oy + (Math.random() - 0.5) * spread,
        oz + (Math.random() - 0.5) * spread,
        vx + (Math.random() - 0.5) * 1.4,
        vy + (Math.random() - 0.5) * 1.4,
        vz + (Math.random() - 0.5) * 1.4,
        2.6 + Math.random() * 0.8,
      )
    }
  }

  update(
    scroll: number,
    timeSec: number,
    dtSec: number,
    domainTriggered: boolean,
    aimStrength: number,
  ): void {
    if (domainTriggered && !this.initialRingDone) {
      this.initialRingDone = true
      this.seedOrbitalRing()
    }

    const eclipseDim = 1.0 - Math.max(0, Math.min(1, (scroll - 0.91) / 0.07)) * 0.45
    this.cometsMesh.visible = true
    this.arcMat.uniforms.uTime!.value = timeSec
    this.arcMat.uniforms.uOpacity!.value = this.aimValid ? Math.max(0.45, aimStrength) : 0
    this.streakMat.uniforms.uOpacity!.value = eclipseDim

    const dt = Math.min(dtSec, 0.04)
    let active = 0

    for (let i = 0; i < MAX_COMETS; i++) {
      const life = this.cLife[i]!
      if (life <= 0.01) {
        this.cIntensityArr[i] = 0
        continue
      }

      const i3 = i * 3
      const x = this.cPos[i3]!
      const y = this.cPos[i3 + 1]!
      const z = this.cPos[i3 + 2]!
      const vx = this.cVel[i3]!
      const vy = this.cVel[i3 + 1]!
      const vz = this.cVel[i3 + 2]!

      const dx = x - BLACK_HOLE_CENTER.x
      const dy = y - BLACK_HOLE_CENTER.y
      const dz = z - BLACK_HOLE_CENTER.z
      const r = Math.hypot(dx, dy, dz)

      if (r < 3.6 || r > 58.0) {
        this.cLife[i] = 0
        this.cIntensityArr[i] = 0
        continue
      }

      // RK2 Midpoint Step (zero-GC)
      this.accelAt(x, y, z, vx, vy, vz, this.scratchVec)
      const mx = x + vx * (dt * 0.5)
      const my = y + vy * (dt * 0.5)
      const mz = z + vz * (dt * 0.5)
      const mvx = vx + this.scratchVec.x * (dt * 0.5)
      const mvy = vy + this.scratchVec.y * (dt * 0.5)
      const mvz = vz + this.scratchVec.z * (dt * 0.5)

      this.accelAt(mx, my, mz, mvx, mvy, mvz, this.scratchDir)
      const nx = x + mvx * dt
      const ny = y + mvy * dt
      const nz = z + mvz * dt
      const nvx = vx + this.scratchDir.x * dt
      const nvy = vy + this.scratchDir.y * dt
      const nvz = vz + this.scratchDir.z * dt

      this.cPos[i3] = nx
      this.cPos[i3 + 1] = ny
      this.cPos[i3 + 2] = nz
      this.cVel[i3] = nvx
      this.cVel[i3 + 1] = nvy
      this.cVel[i3 + 2] = nvz
      this.cLife[i] = life - dt * 0.14

      const speed = Math.hypot(nvx, nvy, nvz)
      const streakLen = Math.min(2.4, Math.max(0.28, speed * 0.14))
      this.cIntensityArr[i] = Math.min(1.5, (life * 0.75) * (0.65 + speed * 0.05))

      this.scratchPos.set(nx, ny, nz)
      this.scratchVel.set(nx + nvx, ny + nvy, nz + nvz)
      this.scratchLook.lookAt(this.scratchVel, this.scratchPos, this.scratchUp)
      this.scratchQuat.setFromRotationMatrix(this.scratchLook)
      this.scratchFinal.compose(this.scratchPos, this.scratchQuat, this.scratchUp.set(1, 1, streakLen))
      this.scratchUp.set(0, 1, 0)
      this.cometsMesh.setMatrixAt(i, this.scratchFinal)
      active++
    }

    if (domainTriggered && scroll > 0.75 && active < 36) {
      this.seedOrbitalRing()
    }

    this.activeComets = active
    this.cometsMesh.instanceMatrix.needsUpdate = true
    this.cIntensity.needsUpdate = true
  }

  dispose(): void {
    this.streakGeo.dispose()
    this.streakMat.dispose()
    this.arcGeo.dispose()
    this.arcMat.dispose()
  }
}
