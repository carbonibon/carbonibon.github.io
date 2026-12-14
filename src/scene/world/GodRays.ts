import * as THREE from 'three'
import { MONOLITH_POSITIONS } from '../cameraPath'

const GODRAY_VERT = /* glsl */ `precision highp float;

in vec3 position;
in vec2 uv;

uniform mat4 modelMatrix;
uniform mat4 viewMatrix;
uniform mat4 projectionMatrix;
uniform vec3 uCamPos;

out vec2 vUv;
out float vViewFade;

void main() {
  vec4 world = modelMatrix * vec4(position, 1.0);
  vec3 worldNormal = normalize(mat3(modelMatrix) * vec3(0.0, 0.0, 1.0));
  vec3 viewDir = normalize(uCamPos - world.xyz);
  vViewFade = pow(abs(dot(worldNormal, viewDir)), 1.35);
  vUv = uv;
  gl_Position = projectionMatrix * viewMatrix * world;
}
`

const GODRAY_FRAG = /* glsl */ `precision highp float;

in vec2 vUv;
in float vViewFade;
out vec4 fragColor;

uniform float uTime;
uniform float uIntensity;

void main() {
  // Smooth bell profile horizontally & top-to-bottom fade (zero visible plane borders)
  float horiz = pow(sin(vUv.x * 3.14159265), 2.4);
  float vert = smoothstep(0.0, 0.35, vUv.y) * smoothstep(1.0, 0.08, vUv.y);
  float drift = 0.72 + 0.28 * sin(vUv.x * 9.0 + uTime * 0.28) * cos(vUv.y * 4.0 - uTime * 0.18);
  float lum = horiz * vert * drift * vViewFade * uIntensity;
  if (lum < 0.002) discard;
  fragColor = vec4(vec3(lum), lum);
}
`

const MOTES_VERT = /* glsl */ `precision highp float;

in vec3 position;
in vec3 aSeed;

uniform mat4 modelViewMatrix;
uniform mat4 projectionMatrix;
uniform float uTime;
uniform float uPointSize;

out float vAlpha;

void main() {
  vec3 pos = position;
  pos.x += sin(uTime * 0.28 + aSeed.x * 6.2831) * 0.55;
  pos.y += mod(aSeed.y * 12.0 + uTime * (0.14 + aSeed.z * 0.18), 16.0) - 8.0;
  pos.z += cos(uTime * 0.22 + aSeed.z * 6.2831) * 0.45;

  vec4 mv = modelViewMatrix * vec4(pos, 1.0);
  float dist = max(-mv.z, 0.5);
  gl_PointSize = clamp(uPointSize * (16.0 / dist), 1.0, 4.0);
  vAlpha = smoothstep(48.0, 6.0, dist) * (0.28 + 0.52 * aSeed.x);
  gl_Position = projectionMatrix * mv;
}
`

const MOTES_FRAG = /* glsl */ `precision highp float;

in float vAlpha;
out vec4 fragColor;

void main() {
  vec2 c = gl_PointCoord - 0.5;
  float r = length(c);
  if (r > 0.5) discard;
  float soft = smoothstep(0.5, 0.05, r);
  fragColor = vec4(vec3(0.92), soft * vAlpha * 0.55);
}
`

export class GodRays {
  readonly group = new THREE.Group()
  private readonly planeGeo: THREE.PlaneGeometry
  private readonly rayMat: THREE.RawShaderMaterial
  private readonly mistMat: THREE.RawShaderMaterial
  private readonly motesGeo: THREE.BufferGeometry
  private readonly motesMat: THREE.RawShaderMaterial

  constructor(isMobile: boolean) {
    this.planeGeo = new THREE.PlaneGeometry(1, 1)
    this.rayMat = new THREE.RawShaderMaterial({
      glslVersion: THREE.GLSL3,
      vertexShader: GODRAY_VERT,
      fragmentShader: GODRAY_FRAG,
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uCamPos: { value: new THREE.Vector3() },
        uTime: { value: 0 },
        uIntensity: { value: 0.24 },
      },
    })

    // Diagonal Act I canyon god-ray shafts piercing between monolith towers
    const canyonRays: Array<{ pos: [number, number, number]; scale: [number, number]; rot: [number, number, number] }> = [
      { pos: [-1.4, 7.5, 36], scale: [5.5, 24], rot: [0.06, 0.14, -0.32] },
      { pos: [1.6, 8.2, 28], scale: [6.2, 25], rot: [0.05, -0.12, 0.29] },
      { pos: [-0.8, 7.2, 20], scale: [5.2, 24], rot: [0.04, 0.1, -0.26] },
      { pos: [0.6, 6.8, 12], scale: [6.4, 22], rot: [0.02, -0.08, 0.22] },
      { pos: [0.0, 5.5, 7.5], scale: [8.0, 20], rot: [0.0, 0.0, 0.05] },
    ]
    for (const r of canyonRays) {
      const m = new THREE.Mesh(this.planeGeo, this.rayMat)
      m.position.set(r.pos[0], r.pos[1], r.pos[2])
      m.scale.set(r.scale[0], r.scale[1], 1)
      m.rotation.set(r.rot[0], r.rot[1], r.rot[2])
      this.group.add(m)
    }

    // Soft bright mist veil hanging at the canyon throat (fades completely as camera enters tunnel z < 16)
    this.mistMat = new THREE.RawShaderMaterial({
      glslVersion: THREE.GLSL3,
      vertexShader: GODRAY_VERT,
      fragmentShader: /* glsl */ `precision highp float;
        in vec2 vUv;
        in float vViewFade;
        out vec4 fragColor;
        uniform float uMistAlpha;
        void main() {
          float gx = pow(sin(vUv.x * 3.14159265), 1.6);
          float gy = smoothstep(0.0, 0.25, vUv.y) * smoothstep(1.0, 0.15, vUv.y);
          float lum = gx * gy * vViewFade * uMistAlpha;
          if (lum < 0.002) discard;
          fragColor = vec4(vec3(lum), clamp(lum * 1.45, 0.0, 0.92));
        }
      `,
      transparent: true,
      depthWrite: false,
      uniforms: {
        uCamPos: { value: new THREE.Vector3() },
        uMistAlpha: { value: 0.56 },
      },
    })
    const mistCurtain = new THREE.Mesh(this.planeGeo, this.mistMat)
    mistCurtain.position.set(0, 5.2, 8.8)
    mistCurtain.scale.set(22, 24, 1)
    this.group.add(mistCurtain)

    // Cathedral overhead beams illuminating the 3 Artifact Monoliths
    for (const mPos of MONOLITH_POSITIONS) {
      const beam = new THREE.Mesh(this.planeGeo, this.rayMat)
      beam.position.set(mPos[0], 5.2, mPos[2])
      beam.scale.set(4.8, 18.0, 1)
      beam.rotation.set(0, Math.sign(mPos[0]) * -0.28, Math.sign(mPos[0]) * 0.08)
      this.group.add(beam)
    }

    // Fine drifting atmospheric dust/ash motes across the entire 120-unit cinema world
    const count = isMobile ? 850 : 1800
    const positions = new Float32Array(count * 3)
    const seeds = new Float32Array(count * 3)

    for (let i = 0; i < count; i++) {
      const s1 = Math.sin(i * 12.9898 + 1.2) * 43758.5453
      const s2 = Math.sin(i * 78.233 + 3.4) * 43758.5453
      const s3 = Math.sin(i * 45.164 + 5.6) * 43758.5453
      const r1 = s1 - Math.floor(s1)
      const r2 = s2 - Math.floor(s2)
      const r3 = s3 - Math.floor(s3)

      positions[i * 3 + 0] = (r1 - 0.5) * 18.0
      positions[i * 3 + 1] = (r2 - 0.35) * 14.0
      positions[i * 3 + 2] = 48.0 - r3 * 136.0

      seeds[i * 3 + 0] = r1
      seeds[i * 3 + 1] = r2
      seeds[i * 3 + 2] = r3
    }

    this.motesGeo = new THREE.BufferGeometry()
    this.motesGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    this.motesGeo.setAttribute('aSeed', new THREE.BufferAttribute(seeds, 3))

    this.motesMat = new THREE.RawShaderMaterial({
      glslVersion: THREE.GLSL3,
      vertexShader: MOTES_VERT,
      fragmentShader: MOTES_FRAG,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uTime: { value: 0 },
        uPointSize: { value: isMobile ? 2.4 : 2.8 },
      },
    })

    const motes = new THREE.Points(this.motesGeo, this.motesMat)
    motes.frustumCulled = false
    this.group.add(motes)
  }

  update(cameraPos: THREE.Vector3, timeSec: number): void {
    ;(this.rayMat.uniforms.uCamPos!.value as THREE.Vector3).copy(cameraPos)
    this.rayMat.uniforms.uTime!.value = timeSec
    ;(this.mistMat.uniforms.uCamPos!.value as THREE.Vector3).copy(cameraPos)
    // Dissolve canyon mist veil cleanly as camera enters the tunnel (z < 20)
    const distFade = Math.max(0, Math.min(1, (cameraPos.z - 14.0) / 14.0))
    this.mistMat.uniforms.uMistAlpha!.value = 0.62 * distFade
    this.motesMat.uniforms.uTime!.value = timeSec
  }

  dispose(): void {
    this.planeGeo.dispose()
    this.rayMat.dispose()
    this.mistMat.dispose()
    this.motesGeo.dispose()
    this.motesMat.dispose()
  }
}
