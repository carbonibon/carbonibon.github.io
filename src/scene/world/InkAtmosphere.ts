import * as THREE from 'three'

const INK_DROP_VERT = /* glsl */ `precision highp float;

in vec3 position;
in float aSeed;

uniform mat4 modelViewMatrix;
uniform mat4 projectionMatrix;
uniform float uTime;
uniform float uPixelRatio;

out float vAlpha;

void main() {
  vec3 p = position;
  p.y += sin(uTime * 0.45 + aSeed * 12.0) * 0.45;
  p.x += cos(uTime * 0.35 + aSeed * 9.0) * 0.3;

  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  float dist = max(-mv.z, 1.0);
  vAlpha = (0.18 + 0.55 * fract(aSeed * 7.13)) * smoothstep(95.0, 12.0, dist);
  gl_PointSize = clamp((16.0 + 18.0 * aSeed) * uPixelRatio / dist, 1.0, 5.5);
  gl_Position = projectionMatrix * mv;
}
`

const INK_DROP_FRAG = /* glsl */ `precision highp float;

in float vAlpha;
out vec4 fragColor;

void main() {
  vec2 c = gl_PointCoord - 0.5;
  float r2 = dot(c, c);
  if (r2 > 0.25) discard;
  float soft = smoothstep(0.25, 0.04, r2);
  fragColor = vec4(vec3(0.95), soft * vAlpha);
}
`

const SLASH_RIBBON_VERT = /* glsl */ `precision highp float;

in vec3 position;
in vec2 uv;
out vec2 vUv;

void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`

const SLASH_RIBBON_FRAG = /* glsl */ `precision highp float;

in vec2 vUv;
out vec4 fragColor;

uniform vec2 uStart;
uniform vec2 uEnd;
uniform float uPulse;
uniform float uAspect;

void main() {
  if (uPulse <= 0.005) discard;

  vec2 p = vUv * 2.0 - 1.0;
  p.x *= uAspect;

  vec2 a = vec2(uStart.x * uAspect, uStart.y);
  vec2 b = vec2(uEnd.x * uAspect, uEnd.y);
  vec2 ba = b - a;
  float baLen = max(length(ba), 0.1);
  vec2 pa = p - a;
  float h = clamp(dot(pa, ba) / (baLen * baLen), 0.0, 1.0);

  // Tapered calligraphic katana curve arc (slight parabolic bow)
  vec2 perp = normalize(vec2(-ba.y, ba.x));
  float bow = sin(h * 3.14159) * 0.085;
  vec2 arcPt = a + ba * h + perp * bow;
  float d = length(p - arcPt);

  float taper = sin(h * 3.14159);
  float width = (0.004 + 0.018 * taper) * uPulse;
  float blade = exp(-abs(d) / max(width, 0.001));
  float halo = exp(-abs(d) * 14.0) * taper * uPulse * 0.85;

  float lum = (blade * 2.6 + halo) * uPulse;
  if (lum <= 0.01) discard;
  fragColor = vec4(vec3(lum), clamp(lum, 0.0, 1.0));
}
`

export class InkAtmosphere {
  readonly inkPoints: THREE.Points
  readonly slashMesh: THREE.Mesh

  private readonly pointsGeo: THREE.BufferGeometry
  private readonly pointsMat: THREE.RawShaderMaterial
  private readonly slashGeo: THREE.PlaneGeometry
  private readonly slashMat: THREE.RawShaderMaterial

  constructor(isMobile: boolean) {
    const count = isMobile ? 750 : 1200
    const positions = new Float32Array(count * 3)
    const seeds = new Float32Array(count)

    for (let i = 0; i < count; i++) {
      const i3 = i * 3
      positions[i3] = (Math.random() - 0.5) * 24.0
      positions[i3 + 1] = (Math.random() - 0.5) * 14.0
      positions[i3 + 2] = 48.0 - Math.random() * 144.0
      seeds[i] = Math.random()
    }

    this.pointsGeo = new THREE.BufferGeometry()
    this.pointsGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    this.pointsGeo.setAttribute('aSeed', new THREE.BufferAttribute(seeds, 1))

    this.pointsMat = new THREE.RawShaderMaterial({
      glslVersion: THREE.GLSL3,
      vertexShader: INK_DROP_VERT,
      fragmentShader: INK_DROP_FRAG,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uTime: { value: 0 },
        uPixelRatio: { value: isMobile ? 1.35 : 1.75 },
      },
    })

    this.inkPoints = new THREE.Points(this.pointsGeo, this.pointsMat)
    this.inkPoints.frustumCulled = false

    this.slashGeo = new THREE.PlaneGeometry(2, 2, 1, 1)
    this.slashMat = new THREE.RawShaderMaterial({
      glslVersion: THREE.GLSL3,
      vertexShader: SLASH_RIBBON_VERT,
      fragmentShader: SLASH_RIBBON_FRAG,
      transparent: true,
      depthTest: false,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uStart: { value: new THREE.Vector2(-0.6, -0.6) },
        uEnd: { value: new THREE.Vector2(0.6, 0.6) },
        uPulse: { value: 0 },
        uAspect: { value: 1.6 },
      },
    })

    this.slashMesh = new THREE.Mesh(this.slashGeo, this.slashMat)
    this.slashMesh.frustumCulled = false
    this.slashMesh.renderOrder = 20
    this.slashMesh.visible = false
  }

  update(
    timeSec: number,
    dpr: number,
    aspect: number,
    slashStartX: number,
    slashStartY: number,
    slashEndX: number,
    slashEndY: number,
    slashPulse: number,
  ): void {
    this.pointsMat.uniforms.uTime!.value = timeSec
    this.pointsMat.uniforms.uPixelRatio!.value = dpr

    this.slashMesh.visible = slashPulse > 0.005
    if (this.slashMesh.visible) {
      ;(this.slashMat.uniforms.uStart!.value as THREE.Vector2).set(slashStartX, slashStartY)
      ;(this.slashMat.uniforms.uEnd!.value as THREE.Vector2).set(slashEndX, slashEndY)
      this.slashMat.uniforms.uPulse!.value = slashPulse
      this.slashMat.uniforms.uAspect!.value = aspect
    }
  }

  dispose(): void {
    this.pointsGeo.dispose()
    this.pointsMat.dispose()
    this.slashGeo.dispose()
    this.slashMat.dispose()
  }
}
