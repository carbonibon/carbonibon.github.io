export type Lang = 'en' | 'tr'

export interface MonolithSpec {
  readonly index: 0 | 1 | 2
  readonly code: string
  readonly title: string
  readonly subtitle: string
  readonly summary: string
  readonly specs: ReadonlyArray<{ readonly k: string; readonly v: string }>
  readonly liveUrl?: string
  readonly repoUrl: string
  readonly scrollAnchor: number
}

export interface CinemaCopy {
  readonly title: string
  readonly skip: string
  readonly preloader: {
    readonly ready: string
    readonly loading: string
  }
  readonly chrome: {
    readonly brand: string
    readonly film: string
    readonly manga: string
  }
  readonly act1: {
    readonly title: string
    readonly sub: string
    readonly cue: string
  }
  readonly act2: {
    readonly title: string
    readonly line: string
  }
  readonly act3: {
    readonly inspect: string
    readonly live: string
    readonly repo: string
    readonly close: string
    readonly hint: string
    readonly monoliths: readonly [MonolithSpec, MonolithSpec, MonolithSpec]
  }
  readonly act4: {
    readonly whisper: string
    readonly finaleTitle: string
    readonly github: string
    readonly copy: string
    readonly copied: string
    readonly backTop: string
  }
}

export const COPY: Record<Lang, CinemaCopy> = {
  en: {
    title: 'CARBONIBON',
    skip: 'Skip to interface',
    preloader: {
      loading: 'COMPILING SHADERS',
      ready: 'READY',
    },
    chrome: {
      brand: 'CARBONIBON',
      film: 'FILM',
      manga: 'MANGA',
    },
    act1: {
      title: 'CARBONIBON',
      sub: '8 YEARS JS · AI · MATH · PHYSICS',
      cue: 'SCROLL',
    },
    act2: {
      title: 'CODE AS PHYSICS.',
      line: 'No borrowed models. Pure math, shaders, and runtime craft.',
    },
    act3: {
      inspect: 'INSPECT',
      live: 'LIVE',
      repo: 'SOURCE',
      close: 'CLOSE',
      hint: 'CLICK MONOLITH',
      monoliths: [
        {
          index: 0,
          code: '01',
          title: 'AXON-01',
          subtitle: '20,000 GPU NEURONS · 0 GLB',
          summary:
            'Built for a hackathon with zero external 3D files and zero static imagery. Procedural cortical hemispheres, 440 surface axons, 5-lobe camera locks, and an exploded CAD capsule running on a single Tempus loop.',
          specs: [
            { k: 'STACK', v: 'THREE.JS · REACT 19 · TYPESCRIPT · GSAP · LENIS' },
            { k: 'GEOMETRY', v: '20,000 PROCEDURAL NEURONS + 440 AXONS' },
            { k: 'ASSETS', v: '0 EXTERNAL .GLB / 0 STATIC IMAGES' },
            { k: 'BUDGET', v: '~16 DRAW CALLS · SINGLE RAF LOOP' },
          ],
          liveUrl: 'https://axon-3d-experience.vercel.app',
          repoUrl: 'https://github.com/Oguzhancnbaz/axon-3d-experience',
          scrollAnchor: 0.54,
        },
        {
          index: 1,
          code: '02',
          title: 'CARBON // ENGINE',
          subtitle: 'GLSL3 · GEODESIC LENSING · INSTANCING',
          summary:
            'The real-time WebGL2 cinema world you are navigating. Dual Catmull-Rom spline camera, 110 instanced canyon monoliths, brutalist rib tunnel, quarter-res HDR bloom, and Schwarzschild null-geodesic raymarching.',
          specs: [
            { k: 'STACK', v: 'WEBGL2 / GLSL3 · THREE.JS · LENIS · TEMPUS' },
            { k: 'BLACK HOLE', v: 'SCHWARZSCHILD GEODESIC + KEPLERIAN SHEAR' },
            { k: 'POST', v: 'HALF-FLOAT HDR BLOOM + FILM / MANGA SCREENTONE' },
            { k: 'LOOP', v: 'ZERO-GC TRANSIENT STATE · <= 10 DRAW CALLS' },
          ],
          repoUrl: 'https://github.com/carbonibon/carbonibon.github.io',
          scrollAnchor: 0.64,
        },
        {
          index: 2,
          code: '03',
          title: 'AI × PHYSICS',
          subtitle: 'SHADER SYNTHESIS · DYNAMICAL SYSTEMS',
          summary:
            'Ongoing work combining 8 years of JavaScript runtime engineering with applied AI agents and computational physics. Built to hold locked frame pacing on mobile GPUs without bloat.',
          specs: [
            { k: 'DOMAIN', v: 'APPLIED AI · DIFFERENTIAL GEOMETRY · WEBGL' },
            { k: 'RUNTIME', v: '8 YEARS JAVASCRIPT / STRICT TYPESCRIPT' },
            { k: 'TARGET', v: 'DETERMINISTIC 60 FPS ON PHONE & DESKTOP' },
            { k: 'STATUS', v: 'ACTIVE RESEARCH' },
          ],
          repoUrl: 'https://github.com/carbonibon',
          scrollAnchor: 0.74,
        },
      ],
    },
    act4: {
      whisper: 'DRAG TO BEND SPACETIME',
      finaleTitle: 'CARBONIBON',
      github: 'GITHUB',
      copy: 'COPY HANDLE',
      copied: 'COPIED @CARBONIBON',
      backTop: 'RETURN',
    },
  },
  tr: {
    title: 'CARBONIBON',
    skip: 'Arayüze geç',
    preloader: {
      loading: 'SHADER DERLENİYOR',
      ready: 'HAZIR',
    },
    chrome: {
      brand: 'CARBONIBON',
      film: 'FİLM',
      manga: 'MANGA',
    },
    act1: {
      title: 'CARBONIBON',
      sub: '8 YIL JS · AI · MATEMATİK · FİZİK',
      cue: 'KAYDIR',
    },
    act2: {
      title: 'KOD DEĞİL, FİZİK.',
      line: 'Hazır model yok. Saf matematik, shader ve motor işçiliği.',
    },
    act3: {
      inspect: 'İNCELE',
      live: 'CANLI',
      repo: 'KAYNAK',
      close: 'KAPAT',
      hint: 'MONOLİTE DOKUN',
      monoliths: [
        {
          index: 0,
          code: '01',
          title: 'AXON-01',
          subtitle: '20.000 GPU NÖRON · 0 GLB',
          summary:
            'Hackathon için sıfır harici 3D model ve sıfır statik görselle üretildi. Prosedürel kortikal yarımküreler, 440 akson fiberi, 5 loblu kamera kilidi ve tek Tempus döngüsünde çalışan patlatılmış CAD kapsül.',
          specs: [
            { k: 'YIĞIN', v: 'THREE.JS · REACT 19 · TYPESCRIPT · GSAP · LENIS' },
            { k: 'GEOMETRİ', v: '20.000 PROSEDÜREL NÖRON + 440 AKSON' },
            { k: 'VARLIK', v: '0 HARİCİ .GLB / 0 STATİK GÖRSEL' },
            { k: 'BÜTÇE', v: '~16 DRAW CALL · TEK RAF DÖNGÜSÜ' },
          ],
          liveUrl: 'https://axon-3d-experience.vercel.app',
          repoUrl: 'https://github.com/Oguzhancnbaz/axon-3d-experience',
          scrollAnchor: 0.54,
        },
        {
          index: 1,
          code: '02',
          title: 'CARBON // MOTOR',
          subtitle: 'GLSL3 · JEODEZİK MERCEK · INSTANCING',
          summary:
            'Şu an içinde gezdiğin gerçek zamanlı WebGL2 sinema dünyası. Çift Catmull-Rom kamera rayı, 110 instanced kanyon monoliti, brütalist kaburga tüneli, çeyrek-çözünürlüklü HDR bloom ve Schwarzschild kara delik ışın izleyici.',
          specs: [
            { k: 'YIĞIN', v: 'WEBGL2 / GLSL3 · THREE.JS · LENIS · TEMPUS' },
            { k: 'KARA DELİK', v: 'SCHWARZSCHILD JEODEZİK + KEPLER KAYMASI' },
            { k: 'POST', v: 'HALF-FLOAT HDR BLOOM + FİLM / MANGA TRAM' },
            { k: 'DÖNGÜ', v: 'ZERO-GC DURUM · <= 10 DRAW CALL' },
          ],
          repoUrl: 'https://github.com/carbonibon/carbonibon.github.io',
          scrollAnchor: 0.64,
        },
        {
          index: 2,
          code: '03',
          title: 'AI × FİZİK',
          subtitle: 'SHADER SENTEZİ · DİNAMİK SİSTEMLER',
          summary:
            '8 yıllık JavaScript çalışma zamanı ustalığını uygulamalı yapay zekâ ajanları ve hesaplamalı fizikle birleştiren süregelen araştırma. Mobil GPU’larda bile kare hızından ödün vermeden çalışmak üzere tasarlandı.',
          specs: [
            { k: 'ALAN', v: 'UYGULAMALI AI · DİFERANSİYEL GEOMETRİ · WEBGL' },
            { k: 'TECRÜBE', v: '8 YIL JAVASCRIPT / KATI TYPESCRIPT' },
            { k: 'HEDEF', v: 'TELEFON VE MASAÜSTÜNDE KARARLI 60 FPS' },
            { k: 'DURUM', v: 'AKTİF ARAŞTIRMA' },
          ],
          repoUrl: 'https://github.com/carbonibon',
          scrollAnchor: 0.74,
        },
      ],
    },
    act4: {
      whisper: 'UZAYZAMANI BÜKMEK İÇİN SÜRÜKLE',
      finaleTitle: 'CARBONIBON',
      github: 'GITHUB',
      copy: 'KULLANICI ADINI KOPYALA',
      copied: 'KOPYALANDI: @CARBONIBON',
      backTop: 'BAŞA DÖN',
    },
  },
}
