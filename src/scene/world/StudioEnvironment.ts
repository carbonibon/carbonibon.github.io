import * as THREE from 'three'
import type { VisualMode } from '../../engine/store'

const CYCLORAMA_VERT = /* glsl */ `
precision highp float;

in vec3 position;

uniform mat4 modelViewMatrix;
uniform mat4 projectionMatrix;

out vec3 vLocalDir;

void main() {
  vLocalDir = normalize(position);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`

const CYCLORAMA_FRAG = /* glsl */ `
precision highp float;

in vec3 vLocalDir;

uniform float uTime;
uniform float uEnvRotY;
uniform float uVisualMode;

out vec4 fragColor;

float hash12(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

void main() {
  vec3 dir = normalize(vLocalDir);
  float y = dir.y;

  // Rotate azimuthal direction with PMREM studio rotation so cyclorama light aligns with speculars
  float c = cos(uEnvRotY);
  float s = sin(uEnvRotY);
  vec2 az = vec2(dir.x * c - dir.z * s, dir.x * s + dir.z * c);

  // True linear HDR studio cyclorama profile (renders after ACES + sRGB gamma as luxury #07070b -> #171921 velvet obsidian)
  vec3 floorCol = vec3(0.0010, 0.0011, 0.0016);
  vec3 midCol = vec3(0.0068, 0.0074, 0.0105);
  vec3 zenithCol = vec3(0.0010, 0.0011, 0.0016);

  if (uVisualMode > 0.5 && uVisualMode < 1.5) {
    // Noir darkroom velvet
    floorCol = vec3(0.0005, 0.0005, 0.0008);
    midCol = vec3(0.0036, 0.0039, 0.0054);
    zenithCol = vec3(0.0005, 0.0005, 0.0007);
  } else if (uVisualMode >= 1.5) {
    // Wire technical studio obsidian-slate
    floorCol = vec3(0.0010, 0.0014, 0.0024);
    midCol = vec3(0.0064, 0.0090, 0.0142);
    zenithCol = vec3(0.0009, 0.0012, 0.0021);
  }

  // Smooth horizon architectural glow band centered around y = 0.18
  float horizonRise = smoothstep(-0.05, 0.18, y);
  float zenithFall = smoothstep(0.15, 0.68, y);
  vec3 col = mix(floorCol, midCol, horizonRise);
  col = mix(col, zenithCol, zenithFall);

  // Subtle linear-calibrated directional softbox spill along horizon azimuth
  float sideGlow = pow(max(0.0, az.x * 0.72 + az.y * 0.69), 3.0) * exp(-pow((y - 0.15) * 5.2, 2.0));
  float rimGlow = pow(max(0.0, -az.x * 0.68 - az.y * 0.73), 4.0) * exp(-pow((y - 0.22) * 4.8, 2.0));
  float softboxScale = uVisualMode > 0.5 && uVisualMode < 1.5 ? 0.0036 : 0.0058;
  col += vec3(0.76, 0.82, 0.96) * sideGlow * softboxScale;
  col += vec3(0.66, 0.72, 0.88) * rimGlow * (softboxScale * 0.68);

  // Ultra-subtle overhead studio zenith bloom in linear space
  float breath = 0.92 + 0.08 * sin(uTime * 0.45);
  float zenithBloom = pow(max(y, 0.0), 6.5) * (0.0072 * breath);
  col += vec3(0.82, 0.86, 0.96) * zenithBloom;

  // Faint horizon altitude rings in wire mode (linear calibrated)
  if (uVisualMode >= 1.5 && y > 0.0) {
    float band = abs(fract(y * 12.0 + 0.5) - 0.5);
    float line = 1.0 - smoothstep(0.0, 0.015, band);
    col += vec3(0.16, 0.24, 0.38) * line * 0.045 * smoothstep(0.0, 0.14, y) * smoothstep(0.82, 0.25, y);
  }

  // Subtle dither in linear space to avoid banding after sRGB conversion
  float dither = (hash12(gl_FragCoord.xy) - 0.5) * 0.00035;
  col = max(col + dither, vec3(0.0));

  fragColor = vec4(col, 1.0);
}
`

function modeToFloat(mode: VisualMode): number {
  if (mode === 'noir') return 1
  if (mode === 'wire') return 2
  return 0
}

export class StudioEnvironment {
  private readonly scene: THREE.Scene
  private readonly envRT: THREE.WebGLRenderTarget
  private readonly keyLight: THREE.DirectionalLight
  private readonly rimLight: THREE.DirectionalLight
  private readonly fillLight: THREE.HemisphereLight
  private readonly domeGeometry: THREE.SphereGeometry
  private readonly domeMaterial: THREE.RawShaderMaterial
  private readonly domeMesh: THREE.Mesh
  private readonly fog: THREE.FogExp2
  private readonly background: THREE.Color

  constructor(renderer: THREE.WebGLRenderer, scene: THREE.Scene) {
    this.scene = scene

    // 1. Build offscreen procedural studio light-strip room and bake PMREM once
    this.envRT = this.bakeProceduralStudioPMREM(renderer)
    scene.environment = this.envRT.texture
    scene.environmentIntensity = 1.18

    // 2. Scene atmosphere: true linear deep obsidian fog & background
    this.fog = new THREE.FogExp2(0x050507, 0.025)
    this.fog.color.setRGB(0.0018, 0.002, 0.0028)
    this.background = new THREE.Color().setRGB(0.0018, 0.002, 0.0028)
    scene.fog = this.fog
    scene.background = this.background

    // 3. 3-point architectural lighting rig
    this.keyLight = new THREE.DirectionalLight(0xf6f7fb, 2.8)
    this.keyLight.position.set(8.5, 16, 10)
    this.keyLight.castShadow = true
    this.keyLight.shadow.mapSize.set(1024, 1024)
    this.keyLight.shadow.camera.left = -14
    this.keyLight.shadow.camera.right = 14
    this.keyLight.shadow.camera.top = 14
    this.keyLight.shadow.camera.bottom = -14
    this.keyLight.shadow.camera.near = 2
    this.keyLight.shadow.camera.far = 42
    this.keyLight.shadow.bias = -0.0004
    this.keyLight.shadow.normalBias = 0.02
    this.keyLight.shadow.radius = 2.5
    scene.add(this.keyLight)

    this.rimLight = new THREE.DirectionalLight(0xcdd4e4, 1.75)
    this.rimLight.position.set(-10, 8.5, -11)
    scene.add(this.rimLight)

    this.fillLight = new THREE.HemisphereLight(0xd8dde8, 0x090a0e, 0.42)
    scene.add(this.fillLight)

    // 4. Atmospheric BackSide studio cyclorama horizon dome (radius = 44)
    this.domeGeometry = new THREE.SphereGeometry(44, 32, 20)
    this.domeMaterial = new THREE.RawShaderMaterial({
      glslVersion: THREE.GLSL3,
      vertexShader: CYCLORAMA_VERT,
      fragmentShader: CYCLORAMA_FRAG,
      side: THREE.BackSide,
      depthWrite: false,
      depthTest: true,
      uniforms: {
        uTime: { value: 0 },
        uEnvRotY: { value: 0 },
        uVisualMode: { value: 0 },
      },
    })
    this.domeMesh = new THREE.Mesh(this.domeGeometry, this.domeMaterial)
    this.domeMesh.name = 'studio_cyclorama_dome'
    this.domeMesh.frustumCulled = false
    this.domeMesh.renderOrder = -10
    scene.add(this.domeMesh)
  }

  private bakeProceduralStudioPMREM(renderer: THREE.WebGLRenderer): THREE.WebGLRenderTarget {
    const envScene = new THREE.Scene()
    envScene.background = new THREE.Color().setRGB(0.003, 0.0035, 0.005)

    const tempGeometries: THREE.BufferGeometry[] = []
    const tempMaterials: THREE.Material[] = []

    // Dark matte architectural studio shell
    const shellGeo = new THREE.BoxGeometry(28, 16, 28)
    const shellMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color().setRGB(0.008, 0.009, 0.013),
      side: THREE.BackSide,
    })
    const shell = new THREE.Mesh(shellGeo, shellMat)
    shell.position.set(0, 2, 0)
    envScene.add(shell)
    tempGeometries.push(shellGeo)
    tempMaterials.push(shellMat)

    // Subtle matte lower floor bounce & mid cove band for smooth graduated metallic rolloff
    const floorStripGeo = new THREE.PlaneGeometry(24, 24)
    const floorStripMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color().setRGB(0.036, 0.039, 0.052),
      side: THREE.DoubleSide,
    })
    const floorStrip = new THREE.Mesh(floorStripGeo, floorStripMat)
    floorStrip.rotation.x = -Math.PI * 0.5
    floorStrip.position.set(0, -5.8, 0)
    envScene.add(floorStrip)
    tempGeometries.push(floorStripGeo)
    tempMaterials.push(floorStripMat)

    // Soft wrap-around mid-gray studio cyclorama cylinder band so monoliths graduate smoothly rather than hard-snapping
    const coveGeo = new THREE.CylinderGeometry(13.2, 13.2, 6.2, 32, 1, true)
    const coveMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color().setRGB(0.09, 0.098, 0.125),
      side: THREE.BackSide,
    })
    const cove = new THREE.Mesh(coveGeo, coveMat)
    cove.position.set(0, 2.6, 0)
    envScene.add(cove)
    tempGeometries.push(coveGeo)
    tempMaterials.push(coveMat)

    // 5 crisp architectural overhead & side softbox light panels in pure white / cool silver
    const panelSpecs: ReadonlyArray<{
      size: readonly [number, number]
      pos: readonly [number, number, number]
      lookAt: readonly [number, number, number]
      rgb: readonly [number, number, number]
      roll?: number
    }> = [
      // 1. Primary overhead architectural zenith light strip
      {
        size: [15.5, 2.4],
        pos: [0, 8.8, 0.6],
        lookAt: [0, 0, 0.6],
        rgb: [3.8, 3.9, 4.15],
        roll: 0.12,
      },
      // 2. Key right tall vertical architectural softbox
      {
        size: [3.4, 10.2],
        pos: [11.2, 2.4, 4.8],
        lookAt: [0, 1.5, 0],
        rgb: [3.1, 3.2, 3.4],
      },
      // 3. Rim left cool silver grazing kicker strip
      {
        size: [2.4, 10.6],
        pos: [-11.4, 3.0, -5.8],
        lookAt: [0, 1.8, 0],
        rgb: [2.75, 3.0, 3.55],
      },
      // 4. Rear horizon wide cyclorama backlight ribbon
      {
        size: [17.5, 1.8],
        pos: [0, 1.9, -12.0],
        lookAt: [0, 1.9, 0],
        rgb: [2.05, 2.18, 2.48],
      },
      // 5. Front upper cool fill softbox strip
      {
        size: [10.0, 1.6],
        pos: [-2.8, 5.6, 11.8],
        lookAt: [0, 1.2, 0],
        rgb: [1.55, 1.64, 1.82],
      },
    ]

    for (let i = 0; i < panelSpecs.length; i++) {
      const spec = panelSpecs[i]
      if (!spec) continue
      const geo = new THREE.PlaneGeometry(spec.size[0], spec.size[1])
      const mat = new THREE.MeshBasicMaterial({
        color: new THREE.Color().setRGB(spec.rgb[0], spec.rgb[1], spec.rgb[2]),
        side: THREE.DoubleSide,
      })
      const panel = new THREE.Mesh(geo, mat)
      panel.position.set(spec.pos[0], spec.pos[1], spec.pos[2])
      panel.lookAt(spec.lookAt[0], spec.lookAt[1], spec.lookAt[2])
      if (spec.roll !== undefined) {
        panel.rotateZ(spec.roll)
      }
      envScene.add(panel)
      tempGeometries.push(geo)
      tempMaterials.push(mat)
    }

    const prevToneMapping = renderer.toneMapping
    const prevTarget = renderer.getRenderTarget()
    renderer.toneMapping = THREE.NoToneMapping

    const pmrem = new THREE.PMREMGenerator(renderer)
    pmrem.compileCubemapShader()
    const envRT = pmrem.fromScene(envScene, 0.035)

    pmrem.dispose()
    renderer.toneMapping = prevToneMapping
    renderer.setRenderTarget(prevTarget)

    for (let i = 0; i < tempGeometries.length; i++) {
      tempGeometries[i]?.dispose()
    }
    for (let i = 0; i < tempMaterials.length; i++) {
      tempMaterials[i]?.dispose()
    }

    return envRT
  }

  update(
    scene: THREE.Scene,
    scroll: number,
    pointerX: number,
    visualMode: VisualMode,
    timeSec: number,
  ): void {
    const envRotY = scroll * 1.65 + pointerX * 0.25
    scene.environmentRotation.y = envRotY

    if (visualMode === 'noir') {
      scene.environmentIntensity = 0.92
      this.keyLight.intensity = 3.2
      this.rimLight.intensity = 2.25
      this.fillLight.intensity = 0.14
      this.fog.color.setRGB(0.0008, 0.0009, 0.0013)
      this.fog.density = 0.029
      this.background.setRGB(0.0008, 0.0009, 0.0013)
    } else if (visualMode === 'wire') {
      scene.environmentIntensity = 1.02
      this.keyLight.intensity = 2.15
      this.rimLight.intensity = 1.9
      this.fillLight.intensity = 0.52
      this.fog.color.setRGB(0.0015, 0.0022, 0.0036)
      this.fog.density = 0.021
      this.background.setRGB(0.0015, 0.0022, 0.0036)
    } else {
      scene.environmentIntensity = 1.18
      this.keyLight.intensity = 2.8
      this.rimLight.intensity = 1.75
      this.fillLight.intensity = 0.42
      this.fog.color.setRGB(0.0018, 0.002, 0.0028)
      this.fog.density = 0.025
      this.background.setRGB(0.0018, 0.002, 0.0028)
    }

    const u = this.domeMaterial.uniforms
    if (u.uTime) u.uTime.value = timeSec
    if (u.uEnvRotY) u.uEnvRotY.value = envRotY
    if (u.uVisualMode) u.uVisualMode.value = modeToFloat(visualMode)
  }

  dispose(): void {
    if (this.scene.environment === this.envRT.texture) {
      this.scene.environment = null
    }
    this.scene.remove(this.keyLight)
    this.scene.remove(this.rimLight)
    this.scene.remove(this.fillLight)
    this.scene.remove(this.domeMesh)

    this.keyLight.shadow.map?.dispose()
    this.keyLight.dispose()
    this.rimLight.dispose()
    this.fillLight.dispose()

    this.domeGeometry.dispose()
    this.domeMaterial.dispose()
    this.envRT.dispose()
  }
}
