import * as THREE from 'three'
import { MANGA_PANEL_FRAG, MANGA_PANEL_VERT } from '../shaders/mangaPanel.glsl'
import { BLACK_HOLE_CENTER } from './BlackHoleSingularity'
import { createFractureGeometry } from './fractureGeometry'

const PARTICLE_VERT = /* glsl */ `precision highp float;

in vec3 position;
in float aLife;
in float aSpeed;

uniform mat4 modelViewMatrix;
uniform mat4 projectionMatrix;
uniform float uPixelRatio;

out float vAlpha;
out float vHot;

void main() {
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  vAlpha = clamp(aLife, 0.0, 1.0) * step(0.01, aLife);
  vHot = clamp(aSpeed * 0.08, 0.0, 1.5);
  float dist = max(-mv.z, 1.0);
  gl_PointSize = clamp((145.0 + vHot * 85.0) * uPixelRatio / dist, 3.5, 22.0);
  gl_Position = projectionMatrix * mv;
}
`

const PARTICLE_FRAG = /* glsl */ `precision highp float;

in float vAlpha;
in float vHot;

out vec4 fragColor;

void main() {
  if (vAlpha <= 0.01) discard;
  vec2 c = gl_PointCoord - 0.5;
  float r2 = dot(c, c);
  if (r2 > 0.25) discard;
  float soft = exp(-r2 * 14.0);
  float lum = 1.1 + vHot * 0.9;
  fragColor = vec4(vec3(lum) * soft * vAlpha, soft * vAlpha);
}
`

const MAX_PARTICLES = 640

export class DomainExpansion {
  readonly group = new THREE.Group()
  readonly mudraMesh: THREE.Mesh
  readonly particles: THREE.Points

  private readonly mudraGeo: THREE.BufferGeometry
  private readonly mudraMat: THREE.RawShaderMaterial
  private readonly particleGeo: THREE.BufferGeometry
  private readonly particleMat: THREE.RawShaderMaterial

  private readonly pPos = new Float32Array(MAX_PARTICLES * 3)
  private readonly pVel = new Float32Array(MAX_PARTICLES * 3)
  private readonly pLife = new Float32Array(MAX_PARTICLES)
  private readonly pSpeed = new Float32Array(MAX_PARTICLES)
  private writeCursor = 0
  private shatterProgress = 0
  private initialBurstDone = false

  constructor(mudraTexture: THREE.Texture, isMobile: boolean) {
    // 8x3 grid -> 48 fractured shards around the Domain Expansion hand mudra
    this.mudraGeo = createFractureGeometry(6.4, 3.6, 8, 3, 41)
    this.mudraMat = new THREE.RawShaderMaterial({
      glslVersion: THREE.GLSL3,
      vertexShader: MANGA_PANEL_VERT,
      fragmentShader: MANGA_PANEL_FRAG,
      side: THREE.DoubleSide,
      transparent: true,
      uniforms: {
        uMap: { value: mudraTexture },
        uPointer: { value: new THREE.Vector2() },
        uTime: { value: 0 },
        uScrollVel: { value: 0 },
        uShatter: { value: 0 },
        uOrbitMix: { value: 0 },
        uMagnetStrength: { value: 0.7 },
        uOpacity: { value: 0 },
        uFocus: { value: 0.2 },
        uCrackGlow: { value: 0.35 },
        uBorder: { value: 0 },
        uEdgeFade: { value: 0.24 },
        uParallax: { value: 0.025 },
        uSlashOrigin: { value: new THREE.Vector2() },
        uSlashDir: { value: new THREE.Vector2(0.8, 0.6) },
        uSlashPulse: { value: 0 },
        uSplitBias: { value: 0 },
      },
    })

    this.mudraMesh = new THREE.Mesh(this.mudraGeo, this.mudraMat)
    this.mudraMesh.position.set(0, 0.2, -58.0)
    this.mudraMesh.visible = false

    this.particleGeo = new THREE.BufferGeometry()
    this.particleGeo.setAttribute('position', new THREE.BufferAttribute(this.pPos, 3))
    this.particleGeo.setAttribute('aLife', new THREE.BufferAttribute(this.pLife, 1))
    this.particleGeo.setAttribute('aSpeed', new THREE.BufferAttribute(this.pSpeed, 1))

    this.particleMat = new THREE.RawShaderMaterial({
      glslVersion: THREE.GLSL3,
      vertexShader: PARTICLE_VERT,
      fragmentShader: PARTICLE_FRAG,
      transparent: true,
      depthWrite: false,
      depthTest: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uPixelRatio: { value: isMobile ? 1.35 : 1.75 },
      },
    })

    this.particles = new THREE.Points(this.particleGeo, this.particleMat)
    this.particles.frustumCulled = false
    this.particles.renderOrder = 4

    this.group.add(this.mudraMesh, this.particles)
  }

  /**
   * Launches orbiting matter particles around BLACK_HOLE_CENTER from a world-space point/ray.
   */
  launchMatter(ndcX: number, ndcY: number, camera: THREE.PerspectiveCamera, count = 36): void {
    const vec = new THREE.Vector3(ndcX, ndcY, 0.5).unproject(camera)
    const dir = vec.sub(camera.position).normalize()
    // Intersect ray with plane z = -80 near the accretion perimeter
    const tPlane = (-80.0 - camera.position.z) / (Math.abs(dir.z) > 1e-4 ? dir.z : -1)
    const spawnX = camera.position.x + dir.x * Math.max(tPlane, 8)
    const spawnY = camera.position.y + dir.y * Math.max(tPlane, 8)

    const cx = BLACK_HOLE_CENTER.x
    const cy = BLACK_HOLE_CENTER.y
    const cz = BLACK_HOLE_CENTER.z

    for (let i = 0; i < count; i++) {
      const idx = this.writeCursor
      this.writeCursor = (this.writeCursor + 1) % MAX_PARTICLES

      const jitterA = Math.random() * Math.PI * 2
      const jitterR = Math.random() * 1.4
      const px = spawnX + Math.cos(jitterA) * jitterR
      const py = spawnY + Math.sin(jitterA) * jitterR
      const pz = cz + (Math.random() - 0.5) * 4.5

      const dx = px - cx
      const dy = py - cy
      const dz = pz - cz
      const dist = Math.max(Math.hypot(dx, dy, dz), 3.0)

      // Tangential Keplerian orbital velocity + slight vertical swirl
      const orbitalSpeed = Math.sqrt(118.0 / dist) * (0.78 + Math.random() * 0.45)
      const invPlanar = 1 / Math.max(Math.hypot(dx, dz), 0.1)
      const tx = -dz * invPlanar
      const tz = dx * invPlanar

      const i3 = idx * 3
      this.pPos[i3] = px
      this.pPos[i3 + 1] = py
      this.pPos[i3 + 2] = pz

      this.pVel[i3] = tx * orbitalSpeed + (Math.random() - 0.5) * 1.8
      this.pVel[i3 + 1] = -dy * 0.25 + (Math.random() - 0.5) * 2.1
      this.pVel[i3 + 2] = tz * orbitalSpeed + (Math.random() - 0.5) * 1.8

      this.pLife[idx] = 1.0 + Math.random() * 0.6
      this.pSpeed[idx] = orbitalSpeed
    }
  }

  seedCelebrationRing(): void {
    const cx = BLACK_HOLE_CENTER.x
    const cy = BLACK_HOLE_CENTER.y
    const cz = BLACK_HOLE_CENTER.z

    for (let i = 0; i < 180; i++) {
      const idx = this.writeCursor
      this.writeCursor = (this.writeCursor + 1) % MAX_PARTICLES

      const ang = (i / 180) * Math.PI * 2 + (Math.random() - 0.5) * 0.35
      const r = 5.4 + Math.random() * 9.6
      const px = cx + Math.cos(ang) * r
      const pz = cz + Math.sin(ang) * r
      const py = cy + (Math.random() - 0.5) * 2.8

      const speed = Math.sqrt(118.0 / r) * (0.86 + Math.random() * 0.32)
      const i3 = idx * 3
      this.pPos[i3] = px
      this.pPos[i3 + 1] = py
      this.pPos[i3 + 2] = pz

      this.pVel[i3] = -Math.sin(ang) * speed
      this.pVel[i3 + 1] = (Math.random() - 0.5) * 1.5
      this.pVel[i3 + 2] = Math.cos(ang) * speed

      this.pLife[idx] = 1.65 + Math.random() * 0.65
      this.pSpeed[idx] = speed
    }
  }

  update(
    scroll: number,
    scrollVel: number,
    pointerX: number,
    pointerY: number,
    timeSec: number,
    dtSec: number,
    domainTriggered: boolean,
    slashAngle: number,
    slashPulse: number,
    dpr: number,
    isPortrait: boolean,
  ): void {
    this.particleMat.uniforms.uPixelRatio!.value = dpr

    if (domainTriggered && !this.initialBurstDone) {
      this.initialBurstDone = true
      this.seedCelebrationRing()
    }

    const mudraEnter = Math.max(0, Math.min(1, (scroll - 0.68) / 0.05))
    const targetShatter = domainTriggered ? 1.0 : 0.0
    const damp = 1 - Math.pow(1 - 0.08, dtSec * 60)
    this.shatterProgress += (targetShatter - this.shatterProgress) * damp

    const mudraAlpha = domainTriggered ? 0.9 * mudraEnter : mudraEnter

    this.mudraMesh.visible = mudraAlpha > 0.005
    if (this.mudraMesh.visible) {
      const orbitMix = Math.min(1, this.shatterProgress * 1.15)
      const explodeOut = Math.sin(Math.min(1, this.shatterProgress) * Math.PI) * 1.25

      this.mudraMesh.scale.setScalar(isPortrait && orbitMix < 0.3 ? 0.66 : 1.0)
      this.mudraMesh.position.y = (isPortrait && orbitMix < 0.3 ? 0.72 : 0.38) + Math.sin(timeSec * 0.65) * 0.05
      this.mudraMesh.rotation.y = (1 - orbitMix) * pointerX * 0.07
      this.mudraMesh.rotation.x = (1 - orbitMix) * -pointerY * 0.05

      const u = this.mudraMat.uniforms
      ;(u.uPointer!.value as THREE.Vector2).set(pointerX, pointerY)
      u.uTime!.value = timeSec
      u.uScrollVel!.value = scrollVel
      u.uShatter!.value = explodeOut
      u.uOrbitMix!.value = orbitMix
      u.uMagnetStrength!.value = (1 - orbitMix) * 0.8
      u.uOpacity!.value = mudraAlpha
      u.uCrackGlow!.value = domainTriggered
        ? 1.55
        : 0.28 + Math.max(0, Math.sin(timeSec * 3.2)) * 0.45 + slashPulse * 1.1
      ;(u.uSlashDir!.value as THREE.Vector2).set(Math.cos(slashAngle), Math.sin(slashAngle))
      u.uSlashPulse!.value = slashPulse
    }

    // Zero-GC Schwarzschild-style orbital particle integration
    const cx = BLACK_HOLE_CENTER.x
    const cy = BLACK_HOLE_CENTER.y
    const cz = BLACK_HOLE_CENTER.z
    const dt = Math.min(dtSec, 0.04)

    let activeCount = 0
    for (let i = 0; i < MAX_PARTICLES; i++) {
      if (this.pLife[i]! <= 0.005) continue
      activeCount++

      const i3 = i * 3
      const x = this.pPos[i3]!
      const y = this.pPos[i3 + 1]!
      const z = this.pPos[i3 + 2]!

      const dx = cx - x
      const dy = cy - y
      const dz = cz - z
      const r2 = dx * dx + dy * dy + dz * dz
      const r = Math.sqrt(r2)

      if (r < 2.45 || r > 58.0) {
        this.pLife[i] = 0
        continue
      }

      const accel = 118.0 / (r2 * r + 4.0)
      let vx = this.pVel[i3]! + dx * accel * dt
      let vy = this.pVel[i3 + 1]! + dy * accel * dt
      let vz = this.pVel[i3 + 2]! + dz * accel * dt

      // Subtle frame-drag twist + gentle orbital damping near horizon
      const drag = 1 - 0.05 * dt
      vx *= drag
      vy *= drag
      vz *= drag

      this.pVel[i3] = vx
      this.pVel[i3 + 1] = vy
      this.pVel[i3 + 2] = vz

      this.pPos[i3] = x + vx * dt
      this.pPos[i3 + 1] = y + vy * dt
      this.pPos[i3 + 2] = z + vz * dt

      this.pSpeed[i] = Math.hypot(vx, vy, vz)
      this.pLife[i] = this.pLife[i]! - dt * 0.11
    }

    if (domainTriggered && scroll > 0.74 && activeCount < 40) {
      this.seedCelebrationRing()
      activeCount = 180
    }

    const activeParticles = activeCount > 0
    this.particles.visible = activeParticles && scroll > 0.68
    if (activeParticles) {
      this.particleGeo.attributes.position!.needsUpdate = true
      this.particleGeo.attributes.aLife!.needsUpdate = true
      this.particleGeo.attributes.aSpeed!.needsUpdate = true
    }
  }

  dispose(): void {
    this.mudraGeo.dispose()
    this.mudraMat.dispose()
    this.particleGeo.dispose()
    this.particleMat.dispose()
  }
}
