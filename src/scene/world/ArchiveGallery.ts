import * as THREE from 'three'
import type { ArchiveIndex } from '../../engine/store'
import { MANGA_PANEL_FRAG, MANGA_PANEL_VERT } from '../shaders/mangaPanel.glsl'
import { createPanelGeometry } from './fractureGeometry'

export const ARCHIVE_POSITIONS: ReadonlyArray<[number, number, number]> = [
  [-2.15, 0.2, -18.0],
  [2.15, 0.25, -30.0],
  [-2.10, 0.2, -42.0],
]

interface ArchivePanelUnit {
  readonly index: 0 | 1 | 2
  readonly root: THREE.Group
  readonly mesh: THREE.Mesh
  readonly frameMesh: THREE.LineSegments
  readonly material: THREE.RawShaderMaterial
  readonly frameMat: THREE.LineBasicMaterial
  readonly basePos: readonly [number, number, number]
}

export class ArchiveGallery {
  readonly group = new THREE.Group()
  readonly hitMeshes: THREE.Mesh[] = []

  private readonly sharedPanelGeo: THREE.BufferGeometry
  private readonly sharedFrameGeo: THREE.EdgesGeometry
  private readonly units: ArchivePanelUnit[] = []

  constructor(textures: readonly [THREE.Texture, THREE.Texture, THREE.Texture]) {
    const width = 3.1
    const height = 4.13
    this.sharedPanelGeo = createPanelGeometry(width, height, 18, 24)
    const frameBox = new THREE.BoxGeometry(width + 0.16, height + 0.16, 0.04)
    this.sharedFrameGeo = new THREE.EdgesGeometry(frameBox)
    frameBox.dispose()

    for (let i = 0; i < 3; i++) {
      const idx = i as 0 | 1 | 2
      const basePos = ARCHIVE_POSITIONS[idx]!
      const root = new THREE.Group()
      root.position.set(basePos[0], basePos[1], basePos[2])
      root.rotation.y = Math.sign(basePos[0]) * -0.18

      const material = new THREE.RawShaderMaterial({
        glslVersion: THREE.GLSL3,
        vertexShader: MANGA_PANEL_VERT,
        fragmentShader: MANGA_PANEL_FRAG,
        side: THREE.DoubleSide,
        transparent: true,
        uniforms: {
          uMap: { value: textures[idx]! },
          uPointer: { value: new THREE.Vector2() },
          uTime: { value: 0 },
          uScrollVel: { value: 0 },
          uShatter: { value: 0 },
          uOrbitMix: { value: 0 },
          uMagnetStrength: { value: 0 },
          uOpacity: { value: 1 },
          uFocus: { value: 0 },
          uCrackGlow: { value: 0 },
          uBorder: { value: 1 },
          uEdgeFade: { value: 0 },
          uParallax: { value: 0.024 },
          uSlashOrigin: { value: new THREE.Vector2() },
          uSlashDir: { value: new THREE.Vector2(0.8, 0.6) },
          uSlashPulse: { value: 0 },
          uSplitBias: { value: 0 },
        },
      })

      const mesh = new THREE.Mesh(this.sharedPanelGeo, material)
      mesh.userData.archiveIndex = idx
      this.hitMeshes.push(mesh)

      const frameMat = new THREE.LineBasicMaterial({
        color: 0xf2f1ec,
        transparent: true,
        opacity: 0.35,
      })
      const frameMesh = new THREE.LineSegments(this.sharedFrameGeo, frameMat)
      frameMesh.position.z = 0.06

      root.add(mesh, frameMesh)
      this.group.add(root)
      this.units.push({
        index: idx,
        root,
        mesh,
        frameMesh,
        material,
        frameMat,
        basePos,
      })
    }
  }

  update(
    scroll: number,
    scrollVel: number,
    pointerX: number,
    pointerY: number,
    timeSec: number,
    focusedIndex: ArchiveIndex,
    slashAngle: number,
    slashPulse: number,
    isPortrait: boolean,
  ): void {
    const enterFade = Math.max(0, Math.min(1, (scroll - 0.35) / 0.08))
    const exitFade = 1 - Math.max(0, Math.min(1, (scroll - 0.68) / 0.04))
    const groupAlpha = enterFade * exitFade

    this.group.visible = groupAlpha > 0.005
    if (!this.group.visible) return

    const slashDirX = Math.cos(slashAngle)
    const slashDirY = Math.sin(slashAngle)

    for (const unit of this.units) {
      const targetX = isPortrait ? Math.sign(unit.basePos[0]) * 0.35 : unit.basePos[0]
      const targetY = (isPortrait ? 0.68 : unit.basePos[1]) + Math.sin(timeSec * 0.8 + unit.index * 1.9) * 0.08
      unit.root.position.x += (targetX - unit.root.position.x) * 0.14
      unit.root.position.y = targetY
      unit.root.rotation.y = (isPortrait ? Math.sign(unit.basePos[0]) * -0.06 : Math.sign(unit.basePos[0]) * -0.18) + pointerX * 0.06

      const targetFocus = unit.index === focusedIndex ? 1.0 : 0.0
      const curF = unit.material.uniforms.uFocus!.value as number
      const nextF = curF + (targetFocus - curF) * 0.12

      unit.frameMesh.scale.setScalar(1.0 + nextF * 0.035)
      unit.frameMat.opacity = (0.28 + nextF * 0.62) * groupAlpha

      const u = unit.material.uniforms
      ;(u.uPointer!.value as THREE.Vector2).set(pointerX, pointerY)
      u.uTime!.value = timeSec
      u.uScrollVel!.value = scrollVel
      u.uOpacity!.value = groupAlpha * (0.68 + nextF * 0.32)
      u.uFocus!.value = nextF
      u.uCrackGlow!.value = slashPulse * 1.1
      ;(u.uSlashDir!.value as THREE.Vector2).set(slashDirX, slashDirY)
      u.uSlashPulse!.value = slashPulse
    }
  }

  dispose(): void {
    this.sharedPanelGeo.dispose()
    this.sharedFrameGeo.dispose()
    for (const unit of this.units) {
      unit.material.dispose()
      unit.frameMat.dispose()
    }
  }
}
