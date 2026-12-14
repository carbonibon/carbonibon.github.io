import * as THREE from 'three'

function hash(n: number): number {
  const s = Math.sin(n * 127.1 + 311.7) * 43758.5453123
  return s - Math.floor(s)
}

interface ReliefBuilders {
  pos: number[]
  norm: number[]
  uv: number[]
  half: number[]
  seam: number[]
  faceMask: number[]
}

function pushTri(
  b: ReliefBuilders,
  ax: number,
  ay: number,
  az: number,
  bx: number,
  by: number,
  bz: number,
  cx: number,
  cy: number,
  cz: number,
  nx: number,
  ny: number,
  nz: number,
  halfVal: number,
  sa: number,
  sb: number,
  sc: number,
  faceMask: number,
  w: number,
  h: number,
): void {
  b.pos.push(ax, ay, az, bx, by, bz, cx, cy, cz)
  b.norm.push(nx, ny, nz, nx, ny, nz, nx, ny, nz)
  b.uv.push(
    ax / w + 0.5,
    ay / h + 0.5,
    bx / w + 0.5,
    by / h + 0.5,
    cx / w + 0.5,
    cy / h + 0.5,
  )
  b.half.push(halfVal, halfVal, halfVal)
  b.seam.push(sa, sb, sc)
  b.faceMask.push(faceMask, faceMask, faceMask)
}

function pushQuad(
  b: ReliefBuilders,
  ax: number,
  ay: number,
  az: number,
  bx: number,
  by: number,
  bz: number,
  cx: number,
  cy: number,
  cz: number,
  dx: number,
  dy: number,
  dz: number,
  nx: number,
  ny: number,
  nz: number,
  halfVal: number,
  seamVal: number,
  faceMask: number,
  w: number,
  h: number,
): void {
  pushTri(
    b,
    ax,
    ay,
    az,
    bx,
    by,
    bz,
    cx,
    cy,
    cz,
    nx,
    ny,
    nz,
    halfVal,
    seamVal,
    seamVal,
    seamVal,
    faceMask,
    w,
    h,
  )
  pushTri(
    b,
    ax,
    ay,
    az,
    cx,
    cy,
    cz,
    dx,
    dy,
    dz,
    nx,
    ny,
    nz,
    halfVal,
    seamVal,
    seamVal,
    seamVal,
    faceMask,
    w,
    h,
  )
}

/**
 * Builds a dense 56x72 3D obsidian relief monolith cleanly split along the diagonal
 * katana cut line y = x * slope with non-shared vertices, extruded bevel walls,
 * and internal fracture seam walls so cleaving exposes real 3D slab thickness.
 */
export function createReliefMonolithGeometry(
  width: number,
  height: number,
  segX = 56,
  segY = 72,
  thickness = 0.28,
): THREE.BufferGeometry {
  const hw = width * 0.5
  const hh = height * 0.5
  const hz = thickness * 0.5
  const slope = (hh * 0.72) / hw

  const b: ReliefBuilders = {
    pos: [],
    norm: [],
    uv: [],
    half: [],
    seam: [],
    faceMask: [],
  }

  // Signed distance to diagonal cut line y - slope * x = 0
  const distCut = (x: number, y: number) => y - slope * x

  // Emit front face triangles split cleanly across d = 0 with independent vertices per half
  const emitFrontCellTri = (
    x0: number,
    y0: number,
    x1: number,
    y1: number,
    x2: number,
    y2: number,
  ) => {
    const pts = [
      { x: x0, y: y0, d: distCut(x0, y0) },
      { x: x1, y: y1, d: distCut(x1, y1) },
      { x: x2, y: y2, d: distCut(x2, y2) },
    ]

    const eps = 1e-5
    const posSide: Array<{ x: number; y: number; seam: number }> = []
    const negSide: Array<{ x: number; y: number; seam: number }> = []

    // Sutherland-Hodgman style clip of 1 triangle against d >= 0 and d <= 0
    for (let i = 0; i < 3; i++) {
      const cur = pts[i]!
      const nxt = pts[(i + 1) % 3]!
      const curPos = cur.d >= -eps
      const nxtPos = nxt.d >= -eps
      const curNeg = cur.d <= eps
      const nxtNeg = nxt.d <= eps

      if (curPos) posSide.push({ x: cur.x, y: cur.y, seam: Math.abs(cur.d) < 0.045 ? 1 : 0 })
      if (curNeg) negSide.push({ x: cur.x, y: cur.y, seam: Math.abs(cur.d) < 0.045 ? 1 : 0 })

      if ((cur.d > eps && nxt.d < -eps) || (cur.d < -eps && nxt.d > eps)) {
        const t = cur.d / (cur.d - nxt.d)
        const ix = cur.x + (nxt.x - cur.x) * t
        const iy = cur.y + (nxt.y - cur.y) * t
        posSide.push({ x: ix, y: iy, seam: 1 })
        negSide.push({ x: ix, y: iy, seam: 1 })
      } else if (curPos !== nxtPos && Math.abs(cur.d) <= eps && nxtPos) {
        // boundary vertex already included
      } else if (curNeg !== nxtNeg && Math.abs(cur.d) <= eps && nxtNeg) {
        // boundary vertex already included
      }
    }

    const fanEmit = (poly: Array<{ x: number; y: number; seam: number }>, halfVal: number) => {
      if (poly.length < 3) return
      const p0 = poly[0]!
      for (let i = 1; i < poly.length - 1; i++) {
        const p1 = poly[i]!
        const p2 = poly[i + 1]!
        // Verify positive winding (+Z normal)
        const crossZ = (p1.x - p0.x) * (p2.y - p0.y) - (p1.y - p0.y) * (p2.x - p0.x)
        if (Math.abs(crossZ) < 1e-8) continue
        if (crossZ > 0) {
          pushTri(
            b,
            p0.x,
            p0.y,
            hz,
            p1.x,
            p1.y,
            hz,
            p2.x,
            p2.y,
            hz,
            0,
            0,
            1,
            halfVal,
            p0.seam,
            p1.seam,
            p2.seam,
            1.0,
            width,
            height,
          )
        } else {
          pushTri(
            b,
            p0.x,
            p0.y,
            hz,
            p2.x,
            p2.y,
            hz,
            p1.x,
            p1.y,
            hz,
            0,
            0,
            1,
            halfVal,
            p0.seam,
            p2.seam,
            p1.seam,
            1.0,
            width,
            height,
          )
        }
      }
    }

    fanEmit(posSide, 1)
    fanEmit(negSide, -1)
  }

  const dx = width / segX
  const dy = height / segY
  for (let r = 0; r < segY; r++) {
    const y0 = -hh + r * dy
    const y1 = y0 + dy
    for (let c = 0; c < segX; c++) {
      const x0 = -hw + c * dx
      const x1 = x0 + dx
      emitFrontCellTri(x0, y0, x1, y0, x1, y1)
      emitFrontCellTri(x0, y0, x1, y1, x0, y1)
    }
  }

  // Back plates for upper (+1) and lower (-1) halves
  const cutY = slope * hw
  // Upper-left back: (-hw, -cutY), (hw, cutY), (hw, hh), (-hw, hh)
  pushTri(b, -hw, -cutY, -hz, -hw, hh, -hz, hw, hh, -hz, 0, 0, -1, 1, 1, 0, 0, 0, width, height)
  pushTri(b, -hw, -cutY, -hz, hw, hh, -hz, hw, cutY, -hz, 0, 0, -1, 1, 1, 0, 1, 0, width, height)
  // Lower-right back: (-hw, -cutY), (-hw, -hh), (hw, -hh), (hw, cutY)
  pushTri(b, -hw, -cutY, -hz, hw, cutY, -hz, hw, -hh, -hz, 0, 0, -1, -1, 1, 1, 0, 0, width, height)
  pushTri(b, -hw, -cutY, -hz, hw, -hh, -hz, -hw, -hh, -hz, 0, 0, -1, -1, 1, 0, 0, 0, width, height)

  // Perimeter extruded side walls split cleanly along cutY
  // Top edge (upper half)
  pushQuad(b, -hw, hh, hz, -hw, hh, -hz, hw, hh, -hz, hw, hh, hz, 0, 1, 0, 1, 0, 0, width, height)
  // Bottom edge (lower half)
  pushQuad(b, hw, -hh, hz, hw, -hh, -hz, -hw, -hh, -hz, -hw, -hh, hz, 0, -1, 0, -1, 0, 0, width, height)
  // Left edge: upper (-cutY..hh) & lower (-hh..-cutY)
  pushQuad(b, -hw, -cutY, hz, -hw, -cutY, -hz, -hw, hh, -hz, -hw, hh, hz, -1, 0, 0, 1, 0, 0, width, height)
  pushQuad(b, -hw, -hh, hz, -hw, -hh, -hz, -hw, -cutY, -hz, -hw, -cutY, hz, -1, 0, 0, -1, 0, 0, width, height)
  // Right edge: upper (cutY..hh) & lower (-hh..cutY)
  pushQuad(b, hw, hh, hz, hw, hh, -hz, hw, cutY, -hz, hw, cutY, hz, 1, 0, 0, 1, 0, 0, width, height)
  pushQuad(b, hw, cutY, hz, hw, cutY, -hz, hw, -hh, -hz, hw, -hh, hz, 1, 0, 0, -1, 0, 0, width, height)

  // Internal diagonal katana fracture walls (both halves expose glowing beveled thickness when split)
  const nLen = Math.hypot(slope, 1)
  const snx = slope / nLen
  const sny = -1 / nLen
  pushQuad(
    b,
    -hw,
    -cutY,
    hz,
    hw,
    cutY,
    hz,
    hw,
    cutY,
    -hz,
    -hw,
    -cutY,
    -hz,
    snx,
    sny,
    0,
    1,
    1,
    0,
    width,
    height,
  )
  pushQuad(
    b,
    hw,
    cutY,
    hz,
    -hw,
    -cutY,
    hz,
    -hw,
    -cutY,
    -hz,
    hw,
    cutY,
    -hz,
    -snx,
    -sny,
    0,
    -1,
    1,
    0,
    width,
    height,
  )

  const geo = new THREE.BufferGeometry()
  geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(b.pos), 3))
  geo.setAttribute('normal', new THREE.BufferAttribute(new Float32Array(b.norm), 3))
  geo.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(b.uv), 2))
  geo.setAttribute('aHalf', new THREE.BufferAttribute(new Float32Array(b.half), 1))
  geo.setAttribute('aSeam', new THREE.BufferAttribute(new Float32Array(b.seam), 1))
  geo.setAttribute('aFaceMask', new THREE.BufferAttribute(new Float32Array(b.faceMask), 1))
  return geo
}

/**
 * Sharp faceted 3D chamfered obsidian blade/crystal shard (non-indexed for crisp dFdx/dFdy facets).
 */
export function createChamferedShardGeometry(scale = 1): THREE.BufferGeometry {
  const s = scale
  const top: [number, number, number] = [0, 0.72 * s, 0]
  const bot: [number, number, number] = [0, -0.68 * s, 0]

  const ring: Array<[number, number, number]> = [
    [0.24 * s, 0.14 * s, 0.14 * s],
    [0.0, 0.18 * s, 0.22 * s],
    [-0.22 * s, 0.12 * s, 0.12 * s],
    [-0.18 * s, -0.06 * s, -0.14 * s],
    [0.04 * s, -0.08 * s, -0.22 * s],
    [0.22 * s, 0.0 * s, -0.12 * s],
  ]

  const positions: number[] = []
  const edgeGlow: number[] = []

  const emit = (a: [number, number, number], b: [number, number, number], c: [number, number, number], g: number) => {
    positions.push(a[0], a[1], a[2], b[0], b[1], b[2], c[0], c[1], c[2])
    edgeGlow.push(g, 0.25, 0.25)
  }

  for (let i = 0; i < 6; i++) {
    const a = ring[i]!
    const b = ring[(i + 1) % 6]!
    emit(top, a, b, 1.0)
    emit(bot, b, a, 0.85)
  }

  const geo = new THREE.BufferGeometry()
  geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(positions), 3))
  geo.setAttribute('aEdge', new THREE.BufferAttribute(new Float32Array(edgeGlow), 1))
  geo.computeVertexNormals()
  return geo
}

/**
 * Closed beveled 3D architectural obsidian prism housing for Act III ArtifactPrisms.
 */
export function createBeveledPrismGeometry(
  width: number,
  height: number,
  depth: number,
  bevel: number,
): THREE.BufferGeometry {
  const hw = width * 0.5
  const hh = height * 0.5
  const hz = depth * 0.5
  const bw = Math.min(bevel, hw * 0.35, hh * 0.35, hz * 0.85)

  // Inner front/back face bounds, outer mid-waist bounds
  const iw = hw - bw
  const ih = hh - bw
  const iz = hz - bw

  const pos: number[] = []
  const norm: number[] = []
  const uvs: number[] = []
  const bevelMask: number[] = []

  const addTri = (
    ax: number,
    ay: number,
    az: number,
    bx: number,
    by: number,
    bz: number,
    cx: number,
    cy: number,
    cz: number,
    b0: number,
    b1: number,
    b2: number,
  ) => {
    const ux = bx - ax
    const uy = by - ay
    const uz = bz - az
    const vx = cx - ax
    const vy = cy - ay
    const vz = cz - az
    let nx = uy * vz - uz * vy
    let ny = uz * vx - ux * vz
    let nz = ux * vy - uy * vx
    const len = Math.hypot(nx, ny, nz) || 1
    nx /= len
    ny /= len
    nz /= len

    pos.push(ax, ay, az, bx, by, bz, cx, cy, cz)
    norm.push(nx, ny, nz, nx, ny, nz, nx, ny, nz)
    uvs.push(ax / width + 0.5, ay / height + 0.5, bx / width + 0.5, by / height + 0.5, cx / width + 0.5, cy / height + 0.5)
    bevelMask.push(b0, b1, b2)
  }

  const addQuad = (
    a: [number, number, number],
    b: [number, number, number],
    c: [number, number, number],
    d: [number, number, number],
    bm: number,
  ) => {
    addTri(a[0], a[1], a[2], b[0], b[1], b[2], c[0], c[1], c[2], bm, bm, bm)
    addTri(a[0], a[1], a[2], c[0], c[1], c[2], d[0], d[1], d[2], bm, bm, bm)
  }

  // Front face (+hz) & Back face (-hz)
  addQuad([-iw, -ih, hz], [iw, -ih, hz], [iw, ih, hz], [-iw, ih, hz], 0.0)
  addQuad([iw, -ih, -hz], [-iw, -ih, -hz], [-iw, ih, -hz], [iw, ih, -hz], 0.0)

  // Front outer frame vertices at z = iz, Back outer frame vertices at z = -iz
  const fBL: [number, number, number] = [-iw, -ih, hz]
  const fBR: [number, number, number] = [iw, -ih, hz]
  const fTR: [number, number, number] = [iw, ih, hz]
  const fTL: [number, number, number] = [-iw, ih, hz]

  const mFBL: [number, number, number] = [-hw, -hh, iz]
  const mFBR: [number, number, number] = [hw, -hh, iz]
  const mFTR: [number, number, number] = [hw, hh, iz]
  const mFTL: [number, number, number] = [-hw, hh, iz]

  const mBBL: [number, number, number] = [-hw, -hh, -iz]
  const mBBR: [number, number, number] = [hw, -hh, -iz]
  const mBTR: [number, number, number] = [hw, hh, -iz]
  const mBTL: [number, number, number] = [-hw, hh, -iz]

  const bBL: [number, number, number] = [-iw, -ih, -hz]
  const bBR: [number, number, number] = [iw, -ih, -hz]
  const bTR: [number, number, number] = [iw, ih, -hz]
  const bTL: [number, number, number] = [-iw, ih, -hz]

  // Front chamfer bevels
  addQuad(mFBL, mFBR, fBR, fBL, 1.0)
  addQuad(mFBR, mFTR, fTR, fBR, 1.0)
  addQuad(mFTR, mFTL, fTL, fTR, 1.0)
  addQuad(mFTL, mFBL, fBL, fTL, 1.0)

  // Outer perimeter side walls
  addQuad(mBBL, mBBR, mFBR, mFBL, 0.5)
  addQuad(mBBR, mBTR, mFTR, mFBR, 0.5)
  addQuad(mBTR, mBTL, mFTL, mFTR, 0.5)
  addQuad(mBTL, mBBL, mFBL, mFTL, 0.5)

  // Back chamfer bevels
  addQuad(bBL, bBR, mBBR, mBBL, 1.0)
  addQuad(bBR, bTR, mBTR, mBBR, 1.0)
  addQuad(bTR, bTL, mBTL, mBTR, 1.0)
  addQuad(bTL, bBL, mBBL, mBTL, 1.0)

  const geo = new THREE.BufferGeometry()
  geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(pos), 3))
  geo.setAttribute('normal', new THREE.BufferAttribute(new Float32Array(norm), 3))
  geo.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(uvs), 2))
  geo.setAttribute('aBevelMask', new THREE.BufferAttribute(new Float32Array(bevelMask), 1))
  return geo
}

/**
 * Tessellates a panel into closed 3D extruded triangular obsidian shards preserving
 * per-shard local centroid offsets, radial velocities, and fracture wall attributes.
 */
export function createThickFractureGeometry(
  width: number,
  height: number,
  cols = 8,
  rows = 3,
  thickness = 0.16,
  seedOffset = 41,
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

  // Per triangular shard: front tri (3) + back tri (3) + 3 side quads (18) = 24 vertices
  const triCount = cols * rows * 2
  const vertsPerShard = 24
  const vertCount = triCount * vertsPerShard
  const positions = new Float32Array(vertCount * 3)
  const normals = new Float32Array(vertCount * 3)
  const uvs = new Float32Array(vertCount * 2)
  const centers = new Float32Array(vertCount * 3)
  const vels = new Float32Array(vertCount * 3)
  const seeds = new Float32Array(vertCount)
  const edges = new Float32Array(vertCount)
  const sideMask = new Float32Array(vertCount)

  const hz = thickness * 0.5
  let vi = 0
  let triIdx = 0

  const addShard = (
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

    const radialLen = Math.hypot(centX, centY) + 0.25
    const rx = centX / radialLen
    const ry = centY / radialLen
    const vx = rx * (4.2 + seed * 6.0) + (hash(triIdx * 3.1) - 0.5) * 3.2
    const vy = ry * (3.0 + seed * 4.5) + (hash(triIdx * 5.7) - 0.5) * 2.4
    const vz = 3.2 + seed * 9.0

    const pushV = (
      px: number,
      py: number,
      pz: number,
      nx: number,
      ny: number,
      nz: number,
      ux: number,
      uy: number,
      edge: number,
      isSide: number,
    ) => {
      const i3 = vi * 3
      const i2 = vi * 2
      positions[i3] = px
      positions[i3 + 1] = py
      positions[i3 + 2] = pz
      normals[i3] = nx
      normals[i3 + 1] = ny
      normals[i3 + 2] = nz
      uvs[i2] = ux / width + 0.5
      uvs[i2 + 1] = uy / height + 0.5
      centers[i3] = centX
      centers[i3 + 1] = centY
      centers[i3 + 2] = 0
      vels[i3] = vx
      vels[i3 + 1] = vy
      vels[i3 + 2] = vz
      seeds[vi] = seed
      edges[vi] = edge
      sideMask[vi] = isSide
      vi++
    }

    // Subtle chamfer inset on front & back faces for realistic thick beveled shards
    const inset = 0.94
    const fax = centX + (ax - centX) * inset
    const fay = centY + (ay - centY) * inset
    const fbx = centX + (bx - centX) * inset
    const fby = centY + (by - centY) * inset
    const fcx = centX + (cx - centX) * inset
    const fcy = centY + (cy - centY) * inset

    // Front face (+Z)
    pushV(fax, fay, hz, 0, 0, 1, ax, ay, 0.9, 0.0)
    pushV(fbx, fby, hz, 0, 0, 1, bx, by, 0.9, 0.0)
    pushV(fcx, fcy, hz, 0, 0, 1, cx, cy, 0.9, 0.0)

    // Back face (-Z)
    pushV(fax, fay, -hz, 0, 0, -1, ax, ay, 0.9, 0.5)
    pushV(fcx, fcy, -hz, 0, 0, -1, cx, cy, 0.9, 0.5)
    pushV(fbx, fby, -hz, 0, 0, -1, bx, by, 0.9, 0.5)

    // 3 extruded side walls
    const sides: Array<[[number, number, number, number], [number, number, number, number]]> = [
      [[fax, fay, ax, ay], [fbx, fby, bx, by]],
      [[fbx, fby, bx, by], [fcx, fcy, cx, cy]],
      [[fcx, fcy, cx, cy], [fax, fay, ax, ay]],
    ]
    for (let s = 0; s < 3; s++) {
      const [p0, p1] = sides[s]!
      const ex = p1[0] - p0[0]
      const ey = p1[1] - p0[1]
      const len = Math.hypot(ex, ey) || 1
      const nx = ey / len
      const ny = -ex / len
      pushV(p0[0], p0[1], hz, nx, ny, 0, p0[2], p0[3], 1.0, 1.0)
      pushV(p0[0], p0[1], -hz, nx, ny, 0, p0[2], p0[3], 1.0, 1.0)
      pushV(p1[0], p1[1], -hz, nx, ny, 0, p1[2], p1[3], 1.0, 1.0)

      pushV(p0[0], p0[1], hz, nx, ny, 0, p0[2], p0[3], 1.0, 1.0)
      pushV(p1[0], p1[1], -hz, nx, ny, 0, p1[2], p1[3], 1.0, 1.0)
      pushV(p1[0], p1[1], hz, nx, ny, 0, p1[2], p1[3], 1.0, 1.0)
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
        addShard(x00, y00, x10, y10, x11, y11)
        addShard(x00, y00, x11, y11, x01, y01)
      } else {
        addShard(x00, y00, x10, y10, x01, y01)
        addShard(x10, y10, x11, y11, x01, y01)
      }
    }
  }

  const geo = new THREE.BufferGeometry()
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3))
  geo.setAttribute('normal', new THREE.BufferAttribute(normals, 3))
  geo.setAttribute('uv', new THREE.BufferAttribute(uvs, 2))
  geo.setAttribute('aShardCenter', new THREE.BufferAttribute(centers, 3))
  geo.setAttribute('aShardVel', new THREE.BufferAttribute(vels, 3))
  geo.setAttribute('aShardSeed', new THREE.BufferAttribute(seeds, 1))
  geo.setAttribute('aEdgeGlow', new THREE.BufferAttribute(edges, 1))
  geo.setAttribute('aIsSide', new THREE.BufferAttribute(sideMask, 1))
  return geo
}

/**
 * Carves an asymmetric Voronoi-planed obsidian crystal monolith with BOTH smooth
 * normals and per-face facet normals so shaders can compute N_avg = normalize(N + N_smooth).
 */
export function createSculptedSpecimenGeometry(seed = 11): THREE.BufferGeometry {
  const base = new THREE.IcosahedronGeometry(1.95, 3)
  const nonIdx = base.index ? base.toNonIndexed() : base
  if (nonIdx !== base) {
    base.dispose()
  }

  const posAttr = nonIdx.getAttribute('position') as THREE.BufferAttribute
  const vCount = posAttr.count

  // Deterministic asymmetrical chiseled crystal plane-cuts + directional elongation
  const planes: Array<[number, number, number, number]> = []
  for (let i = 0; i < 9; i++) {
    const theta = hash(seed * 7.3 + i * 19.1) * Math.PI * 2
    const phi = Math.acos(2 * hash(seed * 11.7 + i * 23.3) - 1)
    const nx = Math.sin(phi) * Math.cos(theta)
    const ny = Math.cos(phi)
    const nz = Math.sin(phi) * Math.sin(theta)
    const dist = 1.28 + hash(seed * 31.9 + i * 13.1) * 0.42
    planes.push([nx, ny, nz, dist])
  }

  const smoothArr = new Float32Array(vCount * 3)
  for (let i = 0; i < vCount; i++) {
    let x = posAttr.getX(i)
    let y = posAttr.getY(i)
    let z = posAttr.getZ(i)
    const r = Math.hypot(x, y, z) || 1
    let ux = x / r
    let uy = y / r
    let uz = z / r

    let maxD = r
    for (let p = 0; p < planes.length; p++) {
      const [nx, ny, nz, dist] = planes[p]!
      const dot = ux * nx + uy * ny + uz * nz
      if (dot > 0.16) {
        const planeR = dist / dot
        if (planeR < maxD) maxD = planeR
      }
    }

    // Blend raw chiseled cut with subtle sculptural tapering (tall monolithic crystal)
    const sculptedR = Math.min(r * 1.04, maxD * 0.94 + r * 0.12)
    x = ux * sculptedR * 0.86
    y = uy * sculptedR * 1.44
    z = uz * sculptedR * 0.68

    // Gentle geological twist
    const twist = y * 0.14 * ((seed % 2 === 0 ? 1 : -1) * 0.8)
    const cosT = Math.cos(twist)
    const sinT = Math.sin(twist)
    const rx = x * cosT - z * sinT
    const rz = x * sinT + z * cosT

    posAttr.setXYZ(i, rx, y, rz)

    const sLen = Math.hypot(rx, y * 0.68, rz) || 1
    smoothArr[i * 3] = rx / sLen
    smoothArr[i * 3 + 1] = (y * 0.68) / sLen
    smoothArr[i * 3 + 2] = rz / sLen
  }

  nonIdx.computeVertexNormals()
  nonIdx.setAttribute('aSmoothNormal', new THREE.BufferAttribute(smoothArr, 3))
  return nonIdx
}

