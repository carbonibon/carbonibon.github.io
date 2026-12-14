import * as THREE from 'three'
import { COPY } from '../../content/copy'
import { MONOLITH_POSITIONS } from '../cameraPath'
import {
  MONOLITH_ACCENT_FRAG,
  MONOLITH_SLAB_FRAG,
  MONOLITH_VERT,
} from '../shaders/monolith.glsl'

function buildPlateTexture(code: string, title: string, subtitle: string, kind: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas')
  canvas.width = 768
  canvas.height = 1152
  const ctx = canvas.getContext('2d')!

  ctx.fillStyle = '#000000'
  ctx.fillRect(0, 0, canvas.width, canvas.height)

  // Hairline architectural frame
  ctx.strokeStyle = 'rgba(255,255,255,0.45)'
  ctx.lineWidth = 2
  ctx.strokeRect(42, 42, canvas.width - 84, canvas.height - 84)

  // Header technical bar
  ctx.fillStyle = 'rgba(255,255,255,0.72)'
  ctx.font = '500 22px "IBM Plex Mono", monospace'
  ctx.fillText(`MONOLITH // ${code}`, 72, 98)
  ctx.fillText('C-06', canvas.width - 135, 98)

  ctx.strokeStyle = 'rgba(255,255,255,0.22)'
  ctx.beginPath()
  ctx.moveTo(42, 126)
  ctx.lineTo(canvas.width - 42, 126)
  ctx.stroke()

  // Center mathematical vector diagram unique to each monolith
  const cx = canvas.width * 0.5
  const cy = 505
  ctx.strokeStyle = 'rgba(255,255,255,0.82)'
  ctx.lineWidth = 2

  if (kind === 0) {
    // AXON-01: Cortical dual-hemisphere contour ellipses
    for (let i = 0; i < 6; i++) {
      ctx.beginPath()
      ctx.ellipse(cx - 56, cy, 85 - i * 9, 155 - i * 16, -0.14, 0, Math.PI * 2)
      ctx.stroke()
      ctx.beginPath()
      ctx.ellipse(cx + 56, cy, 85 - i * 9, 155 - i * 16, 0.14, 0, Math.PI * 2)
      ctx.stroke()
    }
  } else if (kind === 1) {
    // CARBON // ENGINE: Nested relativistic Schwarzschild coordinate rings
    for (let r = 42; r <= 200; r += 26) {
      ctx.beginPath()
      ctx.arc(cx, cy, r, 0, Math.PI * 2)
      ctx.stroke()
    }
    ctx.beginPath()
    ctx.moveTo(cx - 230, cy)
    ctx.lineTo(cx + 230, cy)
    ctx.moveTo(cx, cy - 230)
    ctx.lineTo(cx, cy + 230)
    ctx.stroke()
  } else {
    // AI x PHYSICS: Strange attractor phase lattice
    ctx.beginPath()
    for (let i = 0; i <= 320; i++) {
      const a = (i / 320) * Math.PI * 8
      const r = 175 * Math.sin(a * 0.375)
      const px = cx + Math.cos(a) * r
      const py = cy + Math.sin(a * 1.5) * 185
      if (i === 0) ctx.moveTo(px, py)
      else ctx.lineTo(px, py)
    }
    ctx.stroke()
  }

  // Monumental etched index & title
  ctx.fillStyle = '#ffffff'
  ctx.font = '800 116px "Barlow Condensed", sans-serif'
  ctx.fillText(code, 72, 920)

  ctx.font = '700 62px "Barlow Condensed", sans-serif'
  ctx.fillText(title, 72, 1005)

  ctx.fillStyle = 'rgba(255,255,255,0.72)'
  ctx.font = '400 22px "IBM Plex Mono", monospace'
  ctx.fillText(subtitle, 72, 1054)

  const tex = new THREE.CanvasTexture(canvas)
  tex.minFilter = THREE.LinearMipmapLinearFilter
  tex.magFilter = THREE.LinearFilter
  tex.anisotropy = 4
  tex.needsUpdate = true
  return tex
}

interface MonolithUnit {
  readonly index: 0 | 1 | 2
  readonly root: THREE.Group
  readonly hitMesh: THREE.Mesh
  readonly plateMat: THREE.RawShaderMaterial
  readonly bodyMat: THREE.RawShaderMaterial
  readonly accentMat: THREE.RawShaderMaterial
  readonly sculpture: THREE.Object3D
  readonly baseY: number
}

export class ArtifactMonoliths {
  readonly group = new THREE.Group()
  readonly hitMeshes: THREE.Mesh[] = []

  private readonly units: MonolithUnit[] = []
  private readonly sharedGeos: THREE.BufferGeometry[] = []
  private readonly textures: THREE.Texture[] = []
  private disposed = false

  constructor() {
    const slabGeo = new THREE.BoxGeometry(2.75, 4.35, 0.52)
    const plateGeo = new THREE.PlaneGeometry(2.58, 4.18)
    const torusGeo = new THREE.TorusGeometry(1.75, 0.025, 10, 64)
    const octaGeo = new THREE.OctahedronGeometry(0.42, 0)
    const shardGeo = new THREE.OctahedronGeometry(0.14, 0)
    this.sharedGeos.push(slabGeo, plateGeo, torusGeo, octaGeo, shardGeo)

    const specs = COPY.en.act3.monoliths

    for (let i = 0; i < 3; i++) {
      const idx = i as 0 | 1 | 2
      const spec = specs[idx]
      const pos = MONOLITH_POSITIONS[idx]!

      const root = new THREE.Group()
      root.position.set(pos[0], pos[1], pos[2])

      const tex = buildPlateTexture(spec.code, spec.title, spec.subtitle, idx)
      this.textures.push(tex)

      if (typeof document !== 'undefined' && document.fonts?.ready) {
        void document.fonts.ready.then(() => {
          if (this.disposed) return
          const fresh = buildPlateTexture(spec.code, spec.title, spec.subtitle, idx)
          tex.image = fresh.image
          tex.needsUpdate = true
        })
      }

      const bodyMat = new THREE.RawShaderMaterial({
        glslVersion: THREE.GLSL3,
        vertexShader: MONOLITH_VERT,
        fragmentShader: MONOLITH_SLAB_FRAG,
        uniforms: {
          uCamPos: { value: new THREE.Vector3() },
          uTime: { value: 0 },
          uFocused: { value: 0 },
          uPlateTex: { value: tex },
          uHasPlate: { value: 0 },
        },
      })

      const plateMat = new THREE.RawShaderMaterial({
        glslVersion: THREE.GLSL3,
        vertexShader: MONOLITH_VERT,
        fragmentShader: MONOLITH_SLAB_FRAG,
        uniforms: {
          uCamPos: { value: new THREE.Vector3() },
          uTime: { value: 0 },
          uFocused: { value: 0 },
          uPlateTex: { value: tex },
          uHasPlate: { value: 1 },
        },
      })

      const accentMat = new THREE.RawShaderMaterial({
        glslVersion: THREE.GLSL3,
        vertexShader: MONOLITH_VERT,
        fragmentShader: MONOLITH_ACCENT_FRAG,
        uniforms: {
          uCamPos: { value: new THREE.Vector3() },
          uFocused: { value: 0 },
        },
      })

      // Core obsidian slab (monolith 1 splits subtly into twin slabs)
      const hitMesh = new THREE.Mesh(slabGeo, bodyMat)
      hitMesh.userData.monolithIndex = idx
      root.add(hitMesh)
      this.hitMeshes.push(hitMesh)

      if (idx === 1) {
        const wingL = new THREE.Mesh(slabGeo, bodyMat)
        wingL.scale.set(0.32, 0.94, 0.88)
        wingL.position.set(-1.62, 0.08, -0.18)
        root.add(wingL)

        const wingR = new THREE.Mesh(slabGeo, bodyMat)
        wingR.scale.set(0.32, 0.94, 0.88)
        wingR.position.set(1.62, -0.08, -0.18)
        root.add(wingR)
      }

      const plate = new THREE.Mesh(plateGeo, plateMat)
      plate.position.set(0, 0, 0.268)
      plate.userData.monolithIndex = idx
      root.add(plate)
      this.hitMeshes.push(plate)

      // Unique orbiting 3D sculptural signature per monolith (positioned cleanly around crown so plate stays readable)
      const sculpture = new THREE.Group()
      if (idx === 0) {
        sculpture.position.set(0, 2.75, 0)
        const ringA = new THREE.Mesh(torusGeo, accentMat)
        ringA.scale.setScalar(0.58)
        ringA.rotation.set(1.15, 0.35, 0.2)
        const ringB = new THREE.Mesh(torusGeo, accentMat)
        ringB.scale.setScalar(0.42)
        ringB.rotation.set(-0.85, 0.85, -0.3)
        sculpture.add(ringA, ringB)
      } else if (idx === 1) {
        const core = new THREE.Mesh(octaGeo, accentMat)
        core.position.set(0, 2.75, 0.1)
        const halo = new THREE.Mesh(torusGeo, accentMat)
        halo.scale.setScalar(0.56)
        halo.position.set(0, 2.75, 0.1)
        halo.rotation.x = Math.PI * 0.44
        sculpture.add(core, halo)
      } else {
        for (let k = 0; k < 14; k++) {
          const ang = (k / 14) * Math.PI * 2
          const rad = 1.9 + (k % 3) * 0.35
          const shard = new THREE.Mesh(shardGeo, accentMat)
          shard.position.set(Math.cos(ang) * rad, Math.sin(ang * 2) * 1.4, Math.sin(ang) * rad * 0.55)
          shard.rotation.set(ang, k * 0.7, 0.4)
          sculpture.add(shard)
        }
      }
      root.add(sculpture)

      // Subtle architectural orientation toward center camera rail
      root.rotation.y = Math.sign(pos[0]) * -0.26

      this.group.add(root)
      this.units.push({
        index: idx,
        root,
        hitMesh,
        plateMat,
        bodyMat,
        accentMat,
        sculpture,
        baseY: pos[1],
      })
    }
  }

  update(cameraPos: THREE.Vector3, timeSec: number, focusedIndex: number, isPortrait: boolean): void {
    for (const unit of this.units) {
      const basePos = MONOLITH_POSITIONS[unit.index]!
      const targetX = isPortrait ? Math.sign(basePos[0]) * 1.65 : basePos[0]
      unit.root.position.x += (targetX - unit.root.position.x) * 0.12
      unit.root.position.y = unit.baseY + Math.sin(timeSec * 0.75 + unit.index * 2.1) * 0.14

      unit.sculpture.rotation.y = timeSec * (0.28 + unit.index * 0.08)
      unit.sculpture.rotation.z = Math.sin(timeSec * 0.4 + unit.index) * 0.12

      const focusTarget = unit.index === focusedIndex ? 1.0 : 0.0
      const curF = unit.plateMat.uniforms.uFocused!.value as number
      const nextF = curF + (focusTarget - curF) * 0.12

      ;(unit.bodyMat.uniforms.uCamPos!.value as THREE.Vector3).copy(cameraPos)
      unit.bodyMat.uniforms.uTime!.value = timeSec
      unit.bodyMat.uniforms.uFocused!.value = nextF

      ;(unit.plateMat.uniforms.uCamPos!.value as THREE.Vector3).copy(cameraPos)
      unit.plateMat.uniforms.uTime!.value = timeSec
      unit.plateMat.uniforms.uFocused!.value = nextF

      ;(unit.accentMat.uniforms.uCamPos!.value as THREE.Vector3).copy(cameraPos)
      unit.accentMat.uniforms.uFocused!.value = nextF
    }
  }

  dispose(): void {
    this.disposed = true
    for (const g of this.sharedGeos) g.dispose()
    for (const t of this.textures) t.dispose()
    for (const u of this.units) {
      u.bodyMat.dispose()
      u.plateMat.dispose()
      u.accentMat.dispose()
    }
  }
}
