export type Lang = 'en' | 'tr'

export interface ArchiveSpec {
  readonly index: 0 | 1 | 2
  readonly code: string
  readonly title: string
  readonly subtitle: string
  readonly imageUrl: string
  readonly summary: string
  readonly specs: ReadonlyArray<{ readonly k: string; readonly v: string }>
  readonly liveUrl?: string
  readonly repoUrl: string
  readonly scrollAnchor: number
}

export interface MangaCopy {
  readonly title: string
  readonly skip: string
  readonly a11y: {
    readonly regionLabel: string
    readonly controlsHint: string
  }
  readonly preloader: {
    readonly loading: string
    readonly ready: string
  }
  readonly chrome: {
    readonly brand: string
    readonly issueTag: string
    readonly modes: {
      readonly ink: string
      readonly manga: string
      readonly dark: string
    }
    readonly chapters: readonly [string, string, string, string, string]
  }
  readonly ch1: {
    readonly stamp: string
    readonly jpStamp: string
    readonly title: string
    readonly sub: string
    readonly cue: string
  }
  readonly ch2: {
    readonly chapterTag: string
    readonly title: string
    readonly line: string
    readonly hint: string
  }
  readonly ch3: {
    readonly chapterTag: string
    readonly inspect: string
    readonly live: string
    readonly repo: string
    readonly close: string
    readonly hint: string
    readonly archives: readonly [ArchiveSpec, ArchiveSpec, ArchiveSpec]
  }
  readonly ch4: {
    readonly chapterTag: string
    readonly title: string
    readonly sub: string
    readonly button: string
    readonly whisper: string
  }
  readonly ch5: {
    readonly stamp: string
    readonly title: string
    readonly github: string
    readonly copy: string
    readonly copied: string
    readonly replay: string
  }
}

export const COPY: Record<Lang, MangaCopy> = {
  en: {
    title: 'CARBONIBON // V4 OBSIDIAN CHAMBER',
    skip: 'Skip to interface',
    a11y: {
      regionLabel: 'Interactive 3D chamber status',
      controlsHint: 'Scroll through 5 acts, press 1 to 5 to jump chapters, or click Open Dossier in Act III.',
    },
    preloader: {
      loading: 'WARMING SHADERS',
      ready: 'CHAMBER READY',
    },
    chrome: {
      brand: 'CARBONIBON',
      issueTag: 'V4 // CHAMBER',
      modes: {
        ink: 'INK',
        manga: 'MANGA',
        dark: 'DARK',
      },
      chapters: ['01 // INKWELL', '02 // FRACTURE', '03 // OBELISKS', '04 // DOMAIN', '05 // ECLIPSE'],
    },
    ch1: {
      stamp: 'ACT 01 // V4',
      jpStamp: '墨黒の聖域',
      title: 'CARBONIBON',
      sub: '8 YEARS JS · AI · MATH · PHYSICS',
      cue: 'DRAG TO X-RAY · SWIPE TO CLEAVE',
    },
    ch2: {
      chapterTag: 'ACT 02 // FRACTURE ENGINE',
      title: 'CODE AS PHYSICS.',
      line: '8 years of JavaScript — reforged with Eulerian Navier-Stokes fluid, AI, and analytical geometry.',
      hint: 'HOLD FOR GRAVITY WELL · SWIPE TO BLAST SHARDS',
    },
    ch3: {
      chapterTag: 'ACT 03 // OBELISK ARCHIVE',
      inspect: 'OPEN DOSSIER',
      live: 'LIVE',
      repo: 'SOURCE',
      close: 'CLOSE',
      hint: 'DRAG PRISM TO SPIN · CLICK TO OPEN',
      archives: [
        {
          index: 0,
          code: '01',
          title: 'AXON-01',
          subtitle: '20,000 GPU NEURONS · 0 GLB',
          imageUrl: '/manga/panel_axon.webp',
          summary:
            'Hackathon build combining WebGL2 cortical hemispheres, 440 procedural surface axons, 5-lobe camera choreography, and an exploded CAD capsule driven on a single Tempus loop.',
          specs: [
            { k: 'STACK', v: 'THREE.JS · REACT 19 · TYPESCRIPT · GSAP · LENIS' },
            { k: 'GEOMETRY', v: '20,000 PROCEDURAL NEURONS + 440 AXONS' },
            { k: 'ASSETS', v: '0 EXTERNAL .GLB / PURE GPU BUFFERS' },
            { k: 'BUDGET', v: '~16 DRAW CALLS · SINGLE RAF LOOP' },
          ],
          liveUrl: 'https://axon-3d-experience.vercel.app',
          repoUrl: 'https://github.com/Oguzhancnbaz/axon-3d-experience',
          scrollAnchor: 0.49,
        },
        {
          index: 1,
          code: '02',
          title: 'CARBON // V4',
          subtitle: 'DUAL-REALITY OBSIDIAN CHAMBER',
          imageUrl: '/manga/panel_engine.webp',
          summary:
            'Bespoke WebGL2 GLSL3 world merging a 128×128 Eulerian Navier-Stokes X-Ray fluid solver, Katana vorticity cleave, Snell/Beer-Lambert obsidian prisms, and Flamm’s Paraboloid singularity physics.',
          specs: [
            { k: 'FLUID', v: '128×128 NAVIER-STOKES + DUAL-REALITY X-RAY MASK' },
            { k: 'OPTICS', v: 'SNELL REFRACTION · BEER-LAMBERT · JACOBIAN CAUSTICS' },
            { k: 'PHYSICS', v: 'GRAVITY WELL · RK2 SLINGSHOT · 48-SHARD BEVELS' },
            { k: 'BUDGET', v: '<= 16 DRAW CALLS · ZERO-GC TEMPUS LOOP' },
          ],
          repoUrl: 'https://github.com/carbonibon/carbonibon.github.io',
          scrollAnchor: 0.59,
        },
        {
          index: 2,
          code: '03',
          title: 'AI × PHYSICS',
          subtitle: 'DYNAMICAL SYSTEMS · GPU SOLVERS',
          imageUrl: '/manga/panel_physics.webp',
          summary:
            'Applying 8 years of JavaScript and strict TypeScript engine craft to AI agents, relativistic geodesic math, and GPU-accelerated simulations tuned to lock crisp frame times on mobile.',
          specs: [
            { k: 'DOMAIN', v: 'APPLIED AI · DIFFERENTIAL GEOMETRY · WEBGL2' },
            { k: 'RUNTIME', v: '8 YEARS JAVASCRIPT / STRICT TYPESCRIPT' },
            { k: 'SANDBOX', v: 'RK2 SCHWARZSCHILD GRAVITY SLINGSHOT' },
            { k: 'STATUS', v: 'ACTIVE RESEARCH' },
          ],
          repoUrl: 'https://github.com/carbonibon',
          scrollAnchor: 0.69,
        },
      ],
    },
    ch4: {
      chapterTag: 'ACT 04 // SINGULARITY',
      title: 'DOMAIN EXPANSION',
      sub: 'FLAMM PARABOLOID · RK2 SLINGSHOT',
      button: 'SHATTER DOMAIN',
      whisper: 'DRAG CENTER TO AIM RK2 ORBIT · TAP TO SLING COMETS',
    },
    ch5: {
      stamp: 'ACT 05 // EQUILIBRIUM',
      title: 'CARBONIBON',
      github: 'GITHUB',
      copy: 'COPY HANDLE',
      copied: 'COPIED @CARBONIBON',
      replay: 'REPLAY',
    },
  },
  tr: {
    title: 'CARBONIBON // V4 OBSİDİYEN ODA',
    skip: 'Arayüze geç',
    a11y: {
      regionLabel: 'Etkileşimli 3B oda durumu',
      controlsHint: '5 sahne boyunca kaydırın, bölümler için 1-5 tuşlarını kullanın veya Bölüm 03’te Dosyayı Aç’a tıklayın.',
    },
    preloader: {
      loading: 'SHADERLAR HAZIRLANIYOR',
      ready: 'ODA HAZIR',
    },
    chrome: {
      brand: 'CARBONIBON',
      issueTag: 'V4 // ODA',
      modes: {
        ink: 'INK',
        manga: 'MANGA',
        dark: 'DARK',
      },
      chapters: ['01 // MÜREKKEP', '02 // KIRILMA', '03 // DİKİLİTAŞ', '04 // ALAN', '05 // TUTULMA'],
    },
    ch1: {
      stamp: 'SAHNE 01 // V4',
      jpStamp: '墨黒の聖域',
      title: 'CARBONIBON',
      sub: '8 YIL JS · AI · MATEMATİK · FİZİK',
      cue: 'X-RAY İÇİN SÜRÜKLE · KESMEK İÇİN SAVUR',
    },
    ch2: {
      chapterTag: 'SAHNE 02 // KIRILMA MOTORU',
      title: 'KOD DEĞİL, FİZİK.',
      line: '8 yıllık JavaScript — Eulerian Navier-Stokes akışkanı, yapay zeka ve analitik geometriyle yeniden dövüldü.',
      hint: 'ÇEKİM KUYUSU İÇİN BASILI TUT · PARÇALAMAK İÇİN SAVUR',
    },
    ch3: {
      chapterTag: 'SAHNE 03 // DİKİLİTAŞ ARŞİVİ',
      inspect: 'DOSYAYI AÇ',
      live: 'CANLI',
      repo: 'KAYNAK',
      close: 'KAPAT',
      hint: 'DÖNDÜRMEK İÇİN SÜRÜKLE · AÇMAK İÇİN DOKUN',
      archives: [
        {
          index: 0,
          code: '01',
          title: 'AXON-01',
          subtitle: '20.000 GPU NÖRON · 0 GLB',
          imageUrl: '/manga/panel_axon.webp',
          summary:
            'Hackathon için üretilmiş; prosedürel kortikal yarımküreler, 440 akson fiberi, 5 loblu kamera koreografisi ve tek Tempus döngüsünde çalışan patlatılmış CAD kapsül.',
          specs: [
            { k: 'YIĞIN', v: 'THREE.JS · REACT 19 · TYPESCRIPT · GSAP · LENIS' },
            { k: 'GEOMETRİ', v: '20.000 PROSEDÜREL NÖRON + 440 AKSON' },
            { k: 'VARLIK', v: '0 HARİCİ .GLB / SAF GPU BUFFER' },
            { k: 'BÜTÇE', v: '~16 DRAW CALL · TEK RAF DÖNGÜSÜ' },
          ],
          liveUrl: 'https://axon-3d-experience.vercel.app',
          repoUrl: 'https://github.com/Oguzhancnbaz/axon-3d-experience',
          scrollAnchor: 0.49,
        },
        {
          index: 1,
          code: '02',
          title: 'CARBON // V4',
          subtitle: 'ÇİFT GERÇEKLİKLİ OBSİDİYEN ODA',
          imageUrl: '/manga/panel_engine.webp',
          summary:
            '128×128 Navier-Stokes X-Ray akışkan çözücüsü, Katana vortisite kesiği, Snell/Beer-Lambert prizmalar ve Flamm Paraboloidi çekim fiziğini birleştiren özel WebGL2 GLSL3 motoru.',
          specs: [
            { k: 'AKIŞKAN', v: '128×128 NAVIER-STOKES + ÇİFT GERÇEKLİK X-RAY' },
            { k: 'OPTİK', v: 'SNELL KIRILIMI · BEER-LAMBERT · JACOBIAN KOSTİK' },
            { k: 'FİZİK', v: 'ÇEKİM KUYUSU · RK2 SAPAN · 48 EĞİMLİ PARÇA' },
            { k: 'BÜTÇE', v: '<= 16 DRAW CALL · ZERO-GC TEMPUS DÖNGÜSÜ' },
          ],
          repoUrl: 'https://github.com/carbonibon/carbonibon.github.io',
          scrollAnchor: 0.59,
        },
        {
          index: 2,
          code: '03',
          title: 'AI × FİZİK',
          subtitle: 'DİNAMİK SİSTEMLER · GPU ÇÖZÜCÜLER',
          imageUrl: '/manga/panel_physics.webp',
          summary:
            '8 yıllık JavaScript ve katı TypeScript motor ustalığını; yapay zeka ajanları, göreli jeodezik matematik ve telefonda dahi akıcı çalışan GPU simülasyonlarıyla birleştiren çalışmalar.',
          specs: [
            { k: 'ALAN', v: 'UYGULAMALI AI · DİFERANSİYEL GEOMETRİ · WEBGL2' },
            { k: 'ÇALIŞMA', v: '8 YIL JAVASCRIPT / STRICT TYPESCRIPT' },
            { k: 'KUM HAVUZU', v: 'RK2 SCHWARZSCHILD ÇEKİM SAPANI' },
            { k: 'DURUM', v: 'AKTİF ARAŞTIRMA' },
          ],
          repoUrl: 'https://github.com/carbonibon',
          scrollAnchor: 0.69,
        },
      ],
    },
    ch4: {
      chapterTag: 'SAHNE 04 // TEKİLLİK',
      title: 'ALAN GENİŞLETMESİ',
      sub: 'FLAMM PARABOLOİDİ · RK2 SAPAN',
      button: 'ALANI PARÇALA',
      whisper: 'RK2 YÖRÜNGE NİŞANI İÇİN MERKEZİ SÜRÜKLE · FIRLATMAK İÇİN DOKUN',
    },
    ch5: {
      stamp: 'SAHNE 05 // DENGE',
      title: 'CARBONIBON',
      github: 'GITHUB',
      copy: 'HANDLE KOPYALA',
      copied: '@CARBONIBON KOPYALANDI',
      replay: 'BAŞA DÖN',
    },
  },
}
