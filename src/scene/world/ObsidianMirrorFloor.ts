import * as THREE from 'three'
import type { VisualMode } from '../../engine/store'

const KAWASE_BLUR_VERT = /* glsl */ `
precision highp float;

in vec3 position;

uniform vec2 uTexelSize;
uniform vec2 uHalfTexelSize;
uniform float uKernel;

out vec2 vUv0;
out vec2 vUv1;
out vec2 vUv2;
out vec2 vUv3;

void main() {
  vec2 uv = position.xy * 0.5 + 0.5;
  vec2 dUv = uTexelSize * uKernel + uHalfTexelSize;

  vUv0 = vec2(uv.x - dUv.x, uv.y + dUv.y);
  vUv1 = vec2(uv.x + dUv.x, uv.y + dUv.y);
  vUv2 = vec2(uv.x + dUv.x, uv.y - dUv.y);
  vUv3 = vec2(uv.x - dUv.x, uv.y - dUv.y);

  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`

const KAWASE_BLUR_FRAG = /* glsl */ `
precision highp float;

uniform sampler2D uInput;

in vec2 vUv0;
in vec2 vUv1;
in vec2 vUv2;
in vec2 vUv3;

out vec4 fragColor;

void main() {
  vec2 lo = vec2(0.002);
  vec2 hi = vec2(0.998);

  vec3 sum = texture(uInput, clamp(vUv0, lo, hi)).rgb;
  sum += texture(uInput, clamp(vUv1, lo, hi)).rgb;
  sum += texture(uInput, clamp(vUv2, lo, hi)).rgb;
  sum += texture(uInput, clamp(vUv3, lo, hi)).rgb;

  fragColor = vec4(sum * 0.25, 1.0);
}
`

const FLOOR_VERT = /* glsl */ `
precision highp float;

in vec3 position;

uniform mat4 modelMatrix;
uniform mat4 modelViewMatrix;
uniform mat4 projectionMatrix;
uniform mat4 uTextureMatrix;

out vec4 vReflUv;
out vec3 vWorldPos;

void main() {
  vec4 localPos = vec4(position, 1.0);
  vReflUv = uTextureMatrix * localPos;
  vec4 worldPos = modelMatrix * localPos;
  vWorldPos = worldPos.xyz;
  gl_Position = projectionMatrix * modelViewMatrix * localPos;
}
`

const FLOOR_FRAG = /* glsl */ `
precision highp float;

uniform sampler2D uReflection;
uniform sampler2D uReflectionBlur;
uniform float uTime;
uniform float uVisualMode;
uniform float uShockwavePulse;
uniform vec2 uShockwaveOrigin;
uniform vec3 uCameraPos;

in vec4 vReflUv;
in vec3 vWorldPos;

out vec4 fragColor;

// Fast deterministic 2D hash & smooth value noise for volcanic brushed obsidian micro-roughness
float hash21(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float vnoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  float a = hash21(i);
  float b = hash21(i + vec2(1.0, 0.0));
  float c = hash21(i + vec2(0.0, 1.0));
  float d = hash21(i + vec2(1.0, 1.0));
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}

// 3-octave volcanic brushed-obsidian micro-roughness field
float obsidianFbm(vec2 p) {
  const mat2 m = mat2(0.80, -0.60, 0.60, 0.80);
  float v = 0.0;
  float a = 0.52;
  vec2 q = vec2(p.x * 0.72 + p.y * 0.28, p.y * 1.15 - p.x * 0.22);
  for (int i = 0; i < 3; i++) {
    v += a * vnoise(q);
    q = m * q * 2.13 + vec2(13.7, 7.3);
    a *= 0.48;
  }
  return v;
}

float aaLine(float value, float halfWidth) {
  float w = max(fwidth(value), 0.0005);
  return 1.0 - smoothstep(halfWidth - w, halfWidth + w, abs(value));
}

void main() {
  vec2 xz = vWorldPos.xz;
  float radialDist = length(xz);

  // 3-octave brushed obsidian micro-roughness + finite-difference micro-normal
  float nC = obsidianFbm(xz * 0.68);
  float nX = obsidianFbm((xz + vec2(0.09, 0.0)) * 0.68);
  float nZ = obsidianFbm((xz + vec2(0.0, 0.09)) * 0.68);
  vec2 microGrad = vec2(nX - nC, nZ - nC);

  float microGrain = vnoise(xz * 5.2);
  float roughness = clamp(0.10 + nC * 0.22 + microGrain * 0.07, 0.07, 0.44);

  // Expanding silver specular shockwave ripple across the wet floor
  float pulseStrength = clamp(uShockwavePulse, 0.0, 1.4);
  float waveProgress = clamp(1.0 - min(pulseStrength, 1.0), 0.0, 1.0);
  float waveRadius = 0.55 + waveProgress * 18.5;
  vec2 toWave = xz - uShockwaveOrigin;
  float waveDist = length(toWave);
  vec2 waveDir = waveDist > 0.001 ? toWave / waveDist : vec2(0.0, 1.0);
  float waveEnv = smoothstep(0.0, 0.14, pulseStrength) * min(pulseStrength, 1.0);

  float primaryRing = exp(-pow((waveDist - waveRadius) * 1.35, 2.0));
  float trailingRing = exp(-pow((waveDist - (waveRadius - 1.35)) * 1.9, 2.0)) * 0.45;
  float rippleCrest = (primaryRing + trailingRing) * waveEnv;
  float rippleOsc = sin((waveDist - waveRadius) * 5.2) * primaryRing * waveEnv;

  // Projective reflection UVs perturbed subtly by wet-stone micro-normal & shockwave ripple
  vec2 projUv = vReflUv.xy / max(vReflUv.w, 0.0001);
  vec2 microOffset = microGrad * (0.010 + roughness * 0.010);
  vec2 rippleOffset = waveDir * (rippleOsc * 0.022);

  vec2 sharpUv = clamp(projUv + microOffset * 0.6 + rippleOffset, vec2(0.002), vec2(0.998));
  vec2 blurUv = clamp(projUv + microOffset * 1.35 + rippleOffset * 1.3, vec2(0.002), vec2(0.998));

  vec3 sharpRefl = texture(uReflection, sharpUv).rgb;
  vec3 blurRefl = texture(uReflectionBlur, blurUv).rgb;

  // View vector & Schlick Fresnel grazing boost (floor normal is +Y)
  vec3 viewVec = uCameraPos - vWorldPos;
  float camDist = length(viewVec);
  vec3 V = viewVec / max(camDist, 0.0001);
  float ndotv = clamp(V.y, 0.0, 1.0);
  float fresnel = 0.08 + 0.92 * pow(1.0 - ndotv, 3.6);

  // Sharp glowing reflections at grazing angles, softly blurred right beneath sculptures
  float sharpness = clamp(mix(0.28, 0.90, fresnel) * (1.0 - roughness * 0.52), 0.10, 0.94);
  vec3 reflColor = mix(blurRefl, sharpRefl, sharpness);

  // Subtle ambient contact darkening beneath the expanded monolith ring zone
  float ringContact = 1.0 - 0.32 * exp(-pow((radialDist - 13.4) * 0.45, 2.0));

  // True-linear dark volcanic black-glass base tone + tight overhead studio specular sheen
  vec3 keyDir = normalize(vec3(0.42, 0.82, 0.39));
  vec3 halfVec = normalize(keyDir + V);
  vec3 microN = normalize(vec3(-microGrad.x * 2.2 + waveDir.x * rippleOsc * 0.35, 1.0, -microGrad.y * 2.2 + waveDir.y * rippleOsc * 0.35));
  float specPow = mix(112.0, 32.0, roughness);
  float studioSpec = pow(max(dot(microN, halfVec), 0.0), specPow) * (0.032 + 0.048 * (1.0 - roughness));

  vec3 baseObsidian = mix(vec3(0.0012, 0.0013, 0.0019), vec3(0.0038, 0.0042, 0.0058), nC) * ringContact;
  float reflGain = mix(0.44, 0.94, fresnel) * (1.0 - roughness * 0.24);

  // Architectural machined inlaid rings at r = 5.5, 11.2, 16.5 + cardinal hairlines
  float ring55 = aaLine(radialDist - 5.5, 0.016);
  float ring112 = aaLine(radialDist - 11.2, 0.020);
  float ring165 = aaLine(radialDist - 16.5, 0.022);
  float rings = max(ring55, max(ring112 * 1.1, ring165 * 0.8));

  float crossX = aaLine(xz.x, 0.013) * smoothstep(1.2, 3.2, radialDist) * smoothstep(22.0, 15.0, radialDist);
  float crossZ = aaLine(xz.y, 0.013) * smoothstep(1.2, 3.2, radialDist) * smoothstep(22.0, 15.0, radialDist);
  float crosshair = max(crossX, crossZ);

  // Subtle compass index marks along the 11.2m sanctuary ring
  float angle = atan(xz.y, xz.x);
  float tickBand = smoothstep(0.30, 0.0, abs(radialDist - 11.2));
  float tickLine = aaLine(fract(angle / 0.39269908 + 0.5) - 0.5, 0.012) * tickBand;

  float archLines = clamp(rings * 0.85 + crosshair * 0.42 + tickLine * 0.52, 0.0, 1.0);
  float ringGlint = 0.72 + 0.28 * sin(angle * 2.0 + uTime * 0.4);

  vec3 col;
  vec3 fogColor = vec3(0.0018, 0.0020, 0.0028); // True linear deep obsidian matching StudioEnvironment

  if (uVisualMode > 0.5 && uVisualMode < 1.5) {
    // NOIR: pitch volcanic black glass with stark silver reflections
    fogColor = vec3(0.0008, 0.0009, 0.0013);
    vec3 contrastRefl = pow(max(reflColor, vec3(0.0)), vec3(1.12)) * 1.15;
    col = baseObsidian * 0.5 + contrastRefl * (reflGain * 1.02);
    col += vec3(0.92, 0.94, 0.98) * studioSpec * 1.1;
    col += vec3(0.62, 0.65, 0.74) * archLines * 0.032 * ringGlint;
  } else if (uVisualMode >= 1.5) {
    // WIRE: crisp architectural coordinate grid lines on deep obsidian glass
    fogColor = vec3(0.0015, 0.0022, 0.0036);
    float minorGridX = aaLine(fract(xz.x + 0.5) - 0.5, 0.015);
    float minorGridZ = aaLine(fract(xz.y + 0.5) - 0.5, 0.015);
    float minorGrid = max(minorGridX, minorGridZ) * 0.34;

    float majorGridX = aaLine(fract(xz.x * 0.2 + 0.5) - 0.5, 0.008);
    float majorGridZ = aaLine(fract(xz.y * 0.2 + 0.5) - 0.5, 0.008);
    float majorGrid = max(majorGridX, majorGridZ) * 0.72;

    float wireFade = exp(-radialDist * 0.044);
    col = baseObsidian * 0.8 + reflColor * (reflGain * 0.62);
    col += vec3(0.42, 0.58, 0.84) * (minorGrid + majorGrid) * 0.058 * wireFade;
    col += vec3(0.66, 0.78, 0.98) * archLines * 0.095 * ringGlint;
  } else {
    // STUDIO: luxury dark volcanic wet-obsidian mirror with razor-sharp reflections
    col = baseObsidian + reflColor * reflGain;
    col += vec3(0.86, 0.90, 0.98) * studioSpec;
    col += vec3(0.72, 0.76, 0.88) * archLines * (0.044 + 0.042 * fresnel) * ringGlint;
  }

  // Expanding silver specular shockwave ripple across wet obsidian
  col += vec3(0.88, 0.92, 1.0) * rippleCrest * (0.34 + 0.42 * fresnel);

  // Smooth fade into true-linear deep obsidian fog with radial distance exp(-dist * 0.048)
  float radialFog = exp(-radialDist * 0.048);
  float edgeFade = smoothstep(32.5, 21.0, radialDist);
  float visibility = clamp(radialFog * edgeFade, 0.0, 1.0);
  col = mix(fogColor, col, visibility);

  fragColor = vec4(col, 1.0);
}
`

function modeToFloat(mode: VisualMode): number {
  if (mode === 'noir') return 1
  if (mode === 'wire') return 2
  return 0
}

function probeMirrorTargetType(renderer: THREE.WebGLRenderer): THREE.TextureDataType {
  const gl = renderer.getContext()
  gl.getExtension('EXT_color_buffer_half_float')
  gl.getExtension('EXT_color_buffer_float')

  const probe = new THREE.WebGLRenderTarget(4, 4, {
    type: THREE.HalfFloatType,
    format: THREE.RGBAFormat,
    minFilter: THREE.LinearFilter,
    magFilter: THREE.LinearFilter,
    depthBuffer: true,
    stencilBuffer: false,
    generateMipmaps: false,
  })

  const prevTarget = renderer.getRenderTarget()
  renderer.setRenderTarget(probe)
  const complete = gl.checkFramebufferStatus(gl.FRAMEBUFFER) === gl.FRAMEBUFFER_COMPLETE
  renderer.setRenderTarget(prevTarget)
  probe.dispose()

  return complete ? THREE.HalfFloatType : THREE.UnsignedByteType
}

const KAWASE_KERNELS = [0.0, 1.0, 2.0] as const

export class ObsidianMirrorFloor {
  readonly mesh: THREE.Mesh
  readonly isActive: boolean

  private readonly floorGeometry: THREE.PlaneGeometry
  private readonly floorMaterial: THREE.RawShaderMaterial
  private readonly reflectionRT: THREE.WebGLRenderTarget
  private readonly blurA: THREE.WebGLRenderTarget
  private readonly blurB: THREE.WebGLRenderTarget

  private readonly blurScene: THREE.Scene
  private readonly blurCamera: THREE.Camera
  private readonly blurGeometry: THREE.BufferGeometry
  private readonly blurMaterial: THREE.RawShaderMaterial
  private readonly blurMesh: THREE.Mesh

  // Preallocated zero-GC scratch objects for Lengyel oblique reflected camera
  private readonly virtualCamera = new THREE.PerspectiveCamera()
  private readonly reflectorPlane = new THREE.Plane()
  private readonly normal = new THREE.Vector3()
  private readonly reflectorWorldPosition = new THREE.Vector3()
  private readonly cameraWorldPosition = new THREE.Vector3()
  private readonly rotationMatrix = new THREE.Matrix4()
  private readonly lookAtPosition = new THREE.Vector3()
  private readonly clipPlane = new THREE.Vector4()
  private readonly view = new THREE.Vector3()
  private readonly target = new THREE.Vector3()
  private readonly q = new THREE.Vector4()
  private readonly textureMatrix = new THREE.Matrix4()

  constructor(renderer: THREE.WebGLRenderer, isMobile: boolean) {
    const resolution = isMobile ? 384 : 512
    const blurResolution = Math.max(128, Math.round(resolution * 0.5))
    const targetType = probeMirrorTargetType(renderer)

    this.reflectionRT = new THREE.WebGLRenderTarget(resolution, resolution, {
      type: targetType,
      format: THREE.RGBAFormat,
      minFilter: THREE.LinearFilter,
      magFilter: THREE.LinearFilter,
      depthBuffer: true,
      stencilBuffer: false,
      generateMipmaps: false,
    })

    const blurOptions: THREE.RenderTargetOptions = {
      type: targetType,
      format: THREE.RGBAFormat,
      minFilter: THREE.LinearFilter,
      magFilter: THREE.LinearFilter,
      depthBuffer: false,
      stencilBuffer: false,
      generateMipmaps: false,
    }
    this.blurA = new THREE.WebGLRenderTarget(blurResolution, blurResolution, blurOptions)
    this.blurB = new THREE.WebGLRenderTarget(blurResolution, blurResolution, blurOptions)

    // Single fullscreen triangle (3 vertices) for 3-pass Kawase blur
    this.blurGeometry = new THREE.BufferGeometry()
    this.blurGeometry.setAttribute(
      'position',
      new THREE.BufferAttribute(new Float32Array([-1, -1, 0, 3, -1, 0, -1, 3, 0]), 3),
    )

    const invBlur = 1.0 / blurResolution
    this.blurMaterial = new THREE.RawShaderMaterial({
      glslVersion: THREE.GLSL3,
      vertexShader: KAWASE_BLUR_VERT,
      fragmentShader: KAWASE_BLUR_FRAG,
      depthTest: false,
      depthWrite: false,
      blending: THREE.NoBlending,
      uniforms: {
        uInput: { value: this.reflectionRT.texture },
        uTexelSize: { value: new THREE.Vector2(invBlur, invBlur) },
        uHalfTexelSize: { value: new THREE.Vector2(invBlur * 0.5, invBlur * 0.5) },
        uKernel: { value: 0.0 },
      },
    })
    this.blurMaterial.toneMapped = false

    this.blurScene = new THREE.Scene()
    this.blurCamera = new THREE.Camera()
    this.blurMesh = new THREE.Mesh(this.blurGeometry, this.blurMaterial)
    this.blurMesh.frustumCulled = false
    this.blurScene.add(this.blurMesh)

    // True planar wet-obsidian mirror floor at y = 0, centered at (0, 0, -2)
    this.floorGeometry = new THREE.PlaneGeometry(68, 68)
    this.floorMaterial = new THREE.RawShaderMaterial({
      glslVersion: THREE.GLSL3,
      vertexShader: FLOOR_VERT,
      fragmentShader: FLOOR_FRAG,
      uniforms: {
        uReflection: { value: this.reflectionRT.texture },
        uReflectionBlur: { value: this.blurA.texture },
        uTextureMatrix: { value: this.textureMatrix },
        uTime: { value: 0 },
        uVisualMode: { value: 0 },
        uShockwavePulse: { value: 0 },
        uShockwaveOrigin: { value: new THREE.Vector2(0, 0) },
        uCameraPos: { value: new THREE.Vector3(0, 2.4, 9.2) },
      },
    })

    this.mesh = new THREE.Mesh(this.floorGeometry, this.floorMaterial)
    this.mesh.name = 'obsidian_mirror_floor'
    this.mesh.rotation.x = -Math.PI * 0.5
    this.mesh.position.set(0, 0, -2)
    this.mesh.updateMatrixWorld(true)

    this.isActive = true
  }

  renderReflection(
    renderer: THREE.WebGLRenderer,
    scene: THREE.Scene,
    camera: THREE.PerspectiveCamera,
    onBeforeMirrorRender?: () => void,
    onAfterMirrorRender?: () => void,
  ): void {
    this.mesh.updateMatrixWorld()
    camera.updateMatrixWorld()

    this.reflectorWorldPosition.setFromMatrixPosition(this.mesh.matrixWorld)
    this.cameraWorldPosition.setFromMatrixPosition(camera.matrixWorld)

    this.rotationMatrix.extractRotation(this.mesh.matrixWorld)
    this.normal.set(0, 0, 1).applyMatrix4(this.rotationMatrix)

    this.view.subVectors(this.reflectorWorldPosition, this.cameraWorldPosition)
    // Skip reflection pass when camera is beneath the mirror plane
    if (this.view.dot(this.normal) > 0) return

    this.view.reflect(this.normal).negate().add(this.reflectorWorldPosition)

    this.rotationMatrix.extractRotation(camera.matrixWorld)
    this.lookAtPosition.set(0, 0, -1).applyMatrix4(this.rotationMatrix).add(this.cameraWorldPosition)

    this.target.subVectors(this.reflectorWorldPosition, this.lookAtPosition)
    this.target.reflect(this.normal).negate().add(this.reflectorWorldPosition)

    this.virtualCamera.position.copy(this.view)
    this.virtualCamera.up.set(0, 1, 0).applyMatrix4(this.rotationMatrix).reflect(this.normal)
    this.virtualCamera.lookAt(this.target)
    this.virtualCamera.near = camera.near
    this.virtualCamera.far = camera.far
    this.virtualCamera.fov = camera.fov
    this.virtualCamera.aspect = camera.aspect
    this.virtualCamera.updateMatrixWorld()
    this.virtualCamera.projectionMatrix.copy(camera.projectionMatrix)

    // Projective UV matrix (before oblique Z-clip modification)
    this.textureMatrix.set(
      0.5, 0.0, 0.0, 0.5,
      0.0, 0.5, 0.0, 0.5,
      0.0, 0.0, 0.5, 0.5,
      0.0, 0.0, 0.0, 1.0,
    )
    this.textureMatrix.multiply(this.virtualCamera.projectionMatrix)
    this.textureMatrix.multiply(this.virtualCamera.matrixWorldInverse)
    this.textureMatrix.multiply(this.mesh.matrixWorld)

    // Lengyel oblique near-plane clipping (http://www.terathon.com/lengyel/Lengyel-Oblique.pdf)
    this.reflectorPlane.setFromNormalAndCoplanarPoint(this.normal, this.reflectorWorldPosition)
    this.reflectorPlane.applyMatrix4(this.virtualCamera.matrixWorldInverse)
    this.clipPlane.set(
      this.reflectorPlane.normal.x,
      this.reflectorPlane.normal.y,
      this.reflectorPlane.normal.z,
      this.reflectorPlane.constant,
    )

    const proj = this.virtualCamera.projectionMatrix.elements
    this.q.x = (Math.sign(this.clipPlane.x) + proj[8]) / proj[0]
    this.q.y = (Math.sign(this.clipPlane.y) + proj[9]) / proj[5]
    this.q.z = -1.0
    this.q.w = (1.0 + proj[10]) / proj[14]

    const denom = this.clipPlane.dot(this.q)
    if (Math.abs(denom) > 1e-6) {
      this.clipPlane.multiplyScalar(2.0 / denom)
      proj[2] = this.clipPlane.x
      proj[6] = this.clipPlane.y
      proj[10] = this.clipPlane.z + 1.0 - 0.0015
      proj[14] = this.clipPlane.w
    }

    const prevTarget = renderer.getRenderTarget()
    const prevXrEnabled = renderer.xr.enabled
    const prevShadowAutoUpdate = renderer.shadowMap.autoUpdate
    const prevVisible = this.mesh.visible

    this.mesh.visible = false
    onBeforeMirrorRender?.()

    renderer.xr.enabled = false
    renderer.shadowMap.autoUpdate = false
    renderer.setRenderTarget(this.reflectionRT)
    renderer.state.buffers.depth.setMask(true)
    renderer.clear(true, true, false)
    renderer.render(scene, this.virtualCamera)

    // 3-pass Kawase blur (kernel = [0, 1, 2]): reflectionRT -> blurA -> blurB -> blurA
    const blurU = this.blurMaterial.uniforms
    let srcTex = this.reflectionRT.texture
    for (let i = 0; i < KAWASE_KERNELS.length; i++) {
      const dest = (i & 1) === 0 ? this.blurA : this.blurB
      if (blurU.uKernel) blurU.uKernel.value = KAWASE_KERNELS[i]
      if (blurU.uInput) blurU.uInput.value = srcTex
      renderer.setRenderTarget(dest)
      renderer.render(this.blurScene, this.blurCamera)
      srcTex = dest.texture
    }

    onAfterMirrorRender?.()

    renderer.xr.enabled = prevXrEnabled
    renderer.shadowMap.autoUpdate = prevShadowAutoUpdate
    this.mesh.visible = prevVisible
    renderer.setRenderTarget(prevTarget)
  }

  update(
    timeSec: number,
    visualMode: VisualMode,
    shockwavePulse: number,
    shockwaveOriginX: number,
    shockwaveOriginZ: number,
    cameraPos: THREE.Vector3,
  ): void {
    const u = this.floorMaterial.uniforms
    if (u.uTime) u.uTime.value = timeSec
    if (u.uVisualMode) u.uVisualMode.value = modeToFloat(visualMode)
    if (u.uShockwavePulse) u.uShockwavePulse.value = shockwavePulse
    if (u.uShockwaveOrigin) {
      ;(u.uShockwaveOrigin.value as THREE.Vector2).set(shockwaveOriginX, shockwaveOriginZ)
    }
    if (u.uCameraPos) {
      ;(u.uCameraPos.value as THREE.Vector3).copy(cameraPos)
    }
  }

  dispose(): void {
    this.floorGeometry.dispose()
    this.floorMaterial.dispose()
    this.blurGeometry.dispose()
    this.blurMaterial.dispose()
    this.reflectionRT.dispose()
    this.blurA.dispose()
    this.blurB.dispose()
  }
}
