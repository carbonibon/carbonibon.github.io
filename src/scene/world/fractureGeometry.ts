import * as THREE from 'three'

function hash(n: number): number {
  const s = Math.sin(n * 127.1 + 311.7) * 43758.5453123
  return s - Math.floor(s)
}

function attachEmptyShardAttrs(geo: THREE.BufferGeometry): void {
  const count = geo.attributes.position!.count
  geo.setAttribute('aShardCenter', new THREE.BufferAttribute(new Float32Array(count * 3), 3))
  geo.setAttribute('aShardVel', new THREE.BufferAttribute(new Float32Array(count * 3), 3))
  geo.setAttribute('aShardSeed', new THREE.BufferAttribute(new Float32Array(count), 1))
  geo.setAttribute('aEdgeGlow', new THREE.BufferAttribute(new Float32Array(count), 1))
}

export function createPanelGeometry(
  width: number,
  height: number,
  segX = 20,
  segY = 26,
): THREE.BufferGeometry {
  const geo = new THREE.PlaneGeometry(width, height, segX, segY)
  attachEmptyShardAttrs(geo)
  return geo
}

/**
 * Slices a 2D quad into two diagonal halves along y / h = x / w * 0.85
 * so the cover cleanly shears open down a diagonal katana cut.
 */
export function createSlicedHalfGeometry(
  width: number,
  height: number,
  side: -1 | 1,
): THREE.BufferGeometry {
  const hw = width * 0.5
  const hh = height * 0.5
  const cutY = Math.min(hh * 0.88, hh * 0.85)

  // Corners of full rect: BL(-hw,-hh), BR(hw,-hh), TR(hw,hh), TL(-hw,hh)
  // Diagonal cut goes from (-hw, -cutY) to (hw, cutY)
  const verts: number[] = []
  const uvs: number[] = []
  const edges: number[] = []

  const pushTri = (
    x0: number,
    y0: number,
    e0: number,
    x1: number,
    y1: number,
    e1: number,
    x2: number,
    y2: number,
    e2: number,
  ) => {
    verts.push(x0, y0, 0, x1, y1, 0, x2, y2, 0)
    uvs.push(
      x0 / width + 0.5,
      y0 / height + 0.5,
      x1 / width + 0.5,
      y1 / height + 0.5,
      x2 / width + 0.5,
      y2 / height + 0.5,
    )
    edges.push(e0, e1, e2)
  }

  if (side > 0) {
    // Upper-left half: (-hw,-cutY) -> (hw,cutY) -> (hw,hh) -> (-hw,hh)
    pushTri(-hw, -cutY, 1.0, hw, cutY, 1.0, hw, hh, 0.0)
    pushTri(-hw, -cutY, 1.0, hw, hh, 0.0, -hw, hh, 0.0)
  } else {
    // Lower-right half: (-hw,-cutY) -> (-hw,-hh) -> (hw,-hh) -> (hw,cutY)
    pushTri(-hw, -cutY, 1.0, -hw, -hh, 0.0, hw, -hh, 0.0)
    pushTri(-hw, -cutY, 1.0, hw, -hh, 0.0, hw, cutY, 1.0)
  }

  const geo = new THREE.BufferGeometry()
  const count = verts.length / 3
  geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(verts), 3))
  geo.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(uvs), 2))
  geo.setAttribute('aShardCenter', new THREE.BufferAttribute(new Float32Array(count * 3), 3))
  geo.setAttribute('aShardVel', new THREE.BufferAttribute(new Float32Array(count * 3), 3))
  geo.setAttribute('aShardSeed', new THREE.BufferAttribute(new Float32Array(count), 1))
  geo.setAttribute('aEdgeGlow', new THREE.BufferAttribute(new Float32Array(edges), 1))
  return geo
}

/**
 * Tessellates a manga panel into individual non-indexed triangular shards
 * animated in a single WebGL draw call via per-shard attributes.
 */
export function createFractureGeometry(
  width: number,
  height: number,
  cols: number,
  rows: number,
  seedOffset = 1,
): THREE.BufferGeometry {
  const gridX: number[][] = []
  const gridY: number[][] = []

  const cellW = width / cols
  const cellH = height / rows

  for (let r = 0; r <= rows; r++) {
    const rowX: number[] = []
    const rowY: number[] = []
    for (let c = 0; c <= cols; c++) {
      let x = -width * 0.5 + c * cellW
      let y = -height * 0.5 + r * cellH
      if (c > 0 && c < cols) {
        x += (hash(r * 41 + c * 17 + seedOffset) - 0.5) * cellW * 0.52
      }
      if (r > 0 && r < rows) {
        y += (hash(r * 73 + c * 29 + seedOffset * 3) - 0.5) * cellH * 0.52
      }
      rowX.push(x)
      rowY.push(y)
    }
    gridX.push(rowX)
    gridY.push(rowY)
  }

  const triCount = cols * rows * 2
  const vertCount = triCount * 3
  const positions = new Float32Array(vertCount * 3)
  const uvs = new Float32Array(vertCount * 2)
  const centers = new Float32Array(vertCount * 3)
  const vels = new Float32Array(vertCount * 3)
  const seeds = new Float32Array(vertCount)
  const edges = new Float32Array(vertCount)

  let vi = 0
  let triIdx = 0

  const addTri = (
    ax: number,
    ay: number,
    bx: number,
    by: number,
    cx: number,
    cy: number,
  ) => {
    const centX = (ax + bx + cx) / 3
    const centY = (ay + by + cy) / 3
    const seed = hash(triIdx * 13.37 + seedOffset * 7.1)

    const radialLen = Math.hypot(centX, centY) + 0.2
    const rx = centX / radialLen
    const ry = centY / radialLen

    const vx = rx * (4.5 + seed * 6.5) + (hash(triIdx * 3.1) - 0.5) * 3.4
    const vy = ry * (3.2 + seed * 4.8) + (hash(triIdx * 5.7) - 0.5) * 2.8
    const vz = 3.5 + seed * 10.5

    const pts = [
      [ax, ay, 0.95],
      [bx, by, 0.35],
      [cx, cy, 0.85],
    ] as const

    for (let k = 0; k < 3; k++) {
      const [px, py, e] = pts[k]!
      const i3 = vi * 3
      const i2 = vi * 2

      positions[i3] = px
      positions[i3 + 1] = py
      positions[i3 + 2] = 0

      uvs[i2] = px / width + 0.5
      uvs[i2 + 1] = py / height + 0.5

      centers[i3] = centX
      centers[i3 + 1] = centY
      centers[i3 + 2] = 0

      vels[i3] = vx
      vels[i3 + 1] = vy
      vels[i3 + 2] = vz

      seeds[vi] = seed
      edges[vi] = e
      vi++
    }
    triIdx++
  }

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const x00 = gridX[r]![c]!
      const y00 = gridY[r]![c]!
      const x10 = gridX[r]![c + 1]!
      const y10 = gridY[r]![c + 1]!
      const x01 = gridX[r + 1]![c]!
      const y01 = gridY[r + 1]![c]!
      const x11 = gridX[r + 1]![c + 1]!
      const y11 = gridY[r + 1]![c + 1]!

      if ((r + c) % 2 === 0) {
        addTri(x00, y00, x10, y10, x11, y11)
        addTri(x00, y00, x11, y11, x01, y01)
      } else {
        addTri(x00, y00, x10, y10, x01, y01)
        addTri(x10, y10, x11, y11, x01, y01)
      }
    }
  }

  const geo = new THREE.BufferGeometry()
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3))
  geo.setAttribute('uv', new THREE.BufferAttribute(uvs, 2))
  geo.setAttribute('aShardCenter', new THREE.BufferAttribute(centers, 3))
  geo.setAttribute('aShardVel', new THREE.BufferAttribute(vels, 3))
  geo.setAttribute('aShardSeed', new THREE.BufferAttribute(seeds, 1))
  geo.setAttribute('aEdgeGlow', new THREE.BufferAttribute(edges, 1))
  return geo
}
