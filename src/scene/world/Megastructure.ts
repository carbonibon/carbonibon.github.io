import * as THREE from 'three'
import {
  ARCH_CONCRETE_FRAG,
  ARCH_INSTANCED_VERT,
  ARCH_SLIT_FRAG,
} from '../shaders/architecture.glsl'

function seeded(i: number): number {
  const x = Math.sin(i * 12.9898 + 78.233) * 43758.5453123
  return x - Math.floor(x)
}

export class Megastructure {
  readonly group = new THREE.Group()
  private readonly boxGeo: THREE.BoxGeometry
  private readonly canyonMat: THREE.RawShaderMaterial
  private readonly tunnelMat: THREE.RawShaderMaterial
  private readonly slitMat: THREE.RawShaderMaterial

  constructor() {
    this.boxGeo = new THREE.BoxGeometry(1, 1, 1)

    this.canyonMat = new THREE.RawShaderMaterial({
      glslVersion: THREE.GLSL3,
      vertexShader: ARCH_INSTANCED_VERT,
      fragmentShader: ARCH_CONCRETE_FRAG,
      uniforms: {
        uCamPos: { value: new THREE.Vector3() },
        uTime: { value: 0 },
        uIsTunnel: { value: 0 },
      },
    })

    this.tunnelMat = new THREE.RawShaderMaterial({
      glslVersion: THREE.GLSL3,
      vertexShader: ARCH_INSTANCED_VERT,
      fragmentShader: ARCH_CONCRETE_FRAG,
      uniforms: {
        uCamPos: { value: new THREE.Vector3() },
        uTime: { value: 0 },
        uIsTunnel: { value: 1 },
      },
    })

    this.slitMat = new THREE.RawShaderMaterial({
      glslVersion: THREE.GLSL3,
      vertexShader: ARCH_INSTANCED_VERT,
      fragmentShader: ARCH_SLIT_FRAG,
      uniforms: {
        uCamPos: { value: new THREE.Vector3() },
        uTime: { value: 0 },
      },
    })

    this.buildCanyon()
    this.buildTunnel()
  }

  private buildCanyon(): void {
    // 110 colossal monoliths + cantilevered megastructure bridges flanking z = +50 down to z = +8
    const count = 110
    const mesh = new THREE.InstancedMesh(this.boxGeo, this.canyonMat, count)
    mesh.frustumCulled = false
    const dummy = new THREE.Object3D()

    let idx = 0

    // 46 left + 46 right flanking canyon monolith towers (rows 0..91)
    for (let i = 0; i < 92; i++) {
      const side = i % 2 === 0 ? -1 : 1
      const row = Math.floor(i / 2)
      const r1 = seeded(i * 3.1 + 1)
      const r2 = seeded(i * 7.3 + 2)
      const r3 = seeded(i * 11.7 + 3)
      const r4 = seeded(i * 17.9 + 4)

      const z = 50 - (row / 45) * 42 + (r1 - 0.5) * 1.4
      // Narrow dramatic throat near z=10, grander spread at start z=46
      const corridorHalf = 4.6 + r2 * 4.4 + (i % 6 === 0 ? 5.2 : 0)
      const width = 2.1 + r3 * 3.8
      const depth = 2.0 + r4 * 4.2
      const height = 18 + r2 * 28

      dummy.position.set(side * (corridorHalf + width * 0.5), -3.6 + height * 0.5, z)
      dummy.rotation.set((r1 - 0.5) * 0.04, (r3 - 0.5) * 0.14, side * -0.025)
      dummy.scale.set(width, height, depth)
      dummy.updateMatrix()
      mesh.setMatrixAt(idx++, dummy.matrix)
    }

    // 8 towering distant background silhouettes framing the mist throat
    for (let b = 0; b < 8; b++) {
      const side = b % 2 === 0 ? -1 : 1
      const r1 = seeded(200 + b * 5.7)
      const r2 = seeded(300 + b * 9.1)
      dummy.position.set(side * (6.8 + b * 2.1), 11 + r1 * 6, 4.5 - r2 * 5.5)
      dummy.rotation.set(0, (r1 - 0.5) * 0.2, 0)
      dummy.scale.set(3.2 + r2 * 2.5, 34 + r1 * 18, 3.0 + r1 * 2.0)
      dummy.updateMatrix()
      mesh.setMatrixAt(idx++, dummy.matrix)
    }

    // 10 monumental cantilevered overhead cross-bridges (Blame! megastructure silhouettes)
    const bridgeZs = [39, 34, 28, 23, 18, 13.5, 31, 21, 15.5, 10.5]
    for (let k = 0; k < 10; k++) {
      const r1 = seeded(500 + k * 4.3)
      const r2 = seeded(600 + k * 8.1)
      const y = k < 6 ? 12.5 + r1 * 7.5 : 17.5 + r2 * 7.0
      dummy.position.set((r1 - 0.5) * 3.5, y, bridgeZs[k]!)
      dummy.rotation.set(0, (r2 - 0.5) * 0.08, (r1 - 0.5) * 0.04)
      dummy.scale.set(22 + r2 * 10, 1.3 + r1 * 1.6, 1.8 + r2 * 1.9)
      dummy.updateMatrix()
      mesh.setMatrixAt(idx++, dummy.matrix)
    }

    mesh.instanceMatrix.needsUpdate = true
    this.group.add(mesh)
  }

  private buildTunnel(): void {
    // 24 colossal brutalist rib-portal frames spanning z = +8 down to z = -20.75 (spacing 1.25)
    const ribCount = 24
    const piecesPerRib = 3 // Left angled pillar, right angled pillar, overhead brutalist lintel
    const tunnelMesh = new THREE.InstancedMesh(
      this.boxGeo,
      this.tunnelMat,
      ribCount * piecesPerRib,
    )
    tunnelMesh.frustumCulled = false

    const slitMesh = new THREE.InstancedMesh(this.boxGeo, this.slitMat, ribCount * 2)
    slitMesh.frustumCulled = false

    const dummy = new THREE.Object3D()
    let tIdx = 0
    let sIdx = 0

    for (let i = 0; i < ribCount; i++) {
      const z = 8.0 - i * 1.25
      const tilt = (i % 2 === 0 ? 1 : -1) * 0.018

      // Left monumental concrete rib
      dummy.position.set(-4.35, 1.4, z)
      dummy.rotation.set(0, 0, -0.14 + tilt)
      dummy.scale.set(1.35, 11.2, 0.56)
      dummy.updateMatrix()
      tunnelMesh.setMatrixAt(tIdx++, dummy.matrix)

      // Right monumental concrete rib
      dummy.position.set(4.35, 1.4, z)
      dummy.rotation.set(0, 0, 0.14 + tilt)
      dummy.scale.set(1.35, 11.2, 0.56)
      dummy.updateMatrix()
      tunnelMesh.setMatrixAt(tIdx++, dummy.matrix)

      // Heavy overhead brutalist lintel beam
      dummy.position.set(0, 6.55, z)
      dummy.rotation.set(0, 0, tilt * 0.5)
      dummy.scale.set(8.8, 1.65, 0.62)
      dummy.updateMatrix()
      tunnelMesh.setMatrixAt(tIdx++, dummy.matrix)

      // Alternating crisp HDR light slits embedded on inner rib bevels
      const side = i % 2 === 0 ? -1 : 1
      dummy.position.set(side * 3.55, 1.5, z + 0.05)
      dummy.rotation.set(0, 0, side * 0.14)
      dummy.scale.set(0.05, 8.6, 0.08)
      dummy.updateMatrix()
      slitMesh.setMatrixAt(sIdx++, dummy.matrix)

      // Thin ceiling slit bar every 2nd rib
      if (i % 2 === 0) {
        dummy.position.set(0, 5.65, z + 0.05)
        dummy.rotation.set(0, 0, 0)
        dummy.scale.set(5.4, 0.055, 0.08)
        dummy.updateMatrix()
        slitMesh.setMatrixAt(sIdx++, dummy.matrix)
      } else {
        dummy.position.set(0, -100, 0)
        dummy.scale.set(0.001, 0.001, 0.001)
        dummy.updateMatrix()
        slitMesh.setMatrixAt(sIdx++, dummy.matrix)
      }
    }

    tunnelMesh.instanceMatrix.needsUpdate = true
    slitMesh.instanceMatrix.needsUpdate = true
    this.group.add(tunnelMesh)
    this.group.add(slitMesh)
  }

  update(cameraPos: THREE.Vector3, timeSec: number): void {
    ;(this.canyonMat.uniforms.uCamPos!.value as THREE.Vector3).copy(cameraPos)
    this.canyonMat.uniforms.uTime!.value = timeSec
    ;(this.tunnelMat.uniforms.uCamPos!.value as THREE.Vector3).copy(cameraPos)
    this.tunnelMat.uniforms.uTime!.value = timeSec
    ;(this.slitMat.uniforms.uCamPos!.value as THREE.Vector3).copy(cameraPos)
    this.slitMat.uniforms.uTime!.value = timeSec
  }

  dispose(): void {
    this.boxGeo.dispose()
    this.canyonMat.dispose()
    this.tunnelMat.dispose()
    this.slitMat.dispose()
  }
}
