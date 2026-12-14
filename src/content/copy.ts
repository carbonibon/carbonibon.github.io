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
    title: 'CARBONIBON // ISSUE 06',
    skip: 'Skip to interface',
    preloader: {
      loading: 'INKING PLATES',
      ready: 'ISSUE 06',
    },
    chrome: {
      brand: 'CARBONIBON',
      issueTag: 'VOL.06',
      modes: {
        ink: 'INK',
        manga: 'MANGA',
        dark: 'DARK',
      },
      chapters: ['01 // COVER', '02 // SLASH', '03 // ARCHIVES', '04 // DOMAIN', '05 // FIN'],
    },
    ch1: {
      stamp: 'ISSUE 06',
      jpStamp: '第六巻',
      title: 'CARBONIBON',
      sub: '8 YEARS JS · AI · MATH · PHYSICS',
      cue: 'SCROLL OR SWIPE TO SLASH',
    },
    ch2: {
      chapterTag: 'CH.02 // FRACTURE',
      title: 'CODE AS PHYSICS.',
      line: '8 years of JavaScript — reforged with AI, mathematics, and real-time shaders.',
      hint: 'SWIPE TO SLASH THE PANEL',
    },
    ch3: {
      chapterTag: 'CH.03 // SPECIMENS',
      inspect: 'OPEN PLATE',
      live: 'LIVE',
      repo: 'SOURCE',
      close: 'CLOSE',
      hint: 'CLICK PANEL',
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
          scrollAnchor: 0.47,
        },
        {
          index: 1,
          code: '02',
          title: 'CARBON // ISSUE 06',
          subtitle: '2.5D MANGA SHADERS · 36-SHARD FRACTURE',
          imageUrl: '/manga/panel_engine.webp',
          summary:
            'Bespoke monochrome manga ink artwork fused directly into a real-time WebGL2 shader pipeline: luminance depth-relief displacement, live katana swipe slicing, magnetic polygon shattering, and Domain Expansion lensing.',
          specs: [
            { k: 'ARTWORK', v: '6 CUSTOM MONOCHROME SEINEN PLATES (.WEBP)' },
            { k: 'PHYSICS', v: 'KATANA SLICE SHEAR + 48-SHARD SHATTER + GRAVITY' },
            { k: 'POST', v: 'HDR BLOOM + RADIAL SPEEDLINES + INK/MANGA/DARK' },
            { k: 'LOOP', v: 'LENIS + TEMPUS ZERO-GC PIPELINE' },
          ],
          repoUrl: 'https://github.com/carbonibon/carbonibon.github.io',
          scrollAnchor: 0.57,
        },
        {
          index: 2,
          code: '03',
          title: 'AI × PHYSICS',
          subtitle: 'DYNAMICAL SYSTEMS · GPU SOLVERS',
          imageUrl: '/manga/panel_physics.webp',
          summary:
            'Applying 8 years of JavaScript and TypeScript engine craft to AI agents, relativistic geodesic math, and GPU-accelerated simulations tuned to lock crisp frame times on mobile.',
          specs: [
            { k: 'DOMAIN', v: 'APPLIED AI · DIFFERENTIAL GEOMETRY · WEBGL2' },
            { k: 'RUNTIME', v: '8 YEARS JAVASCRIPT / STRICT TYPESCRIPT' },
            { k: 'SANDBOX', v: 'REAL-TIME SCHWARZSCHILD GRAVITY SLINGSHOT' },
            { k: 'STATUS', v: 'ACTIVE RESEARCH' },
          ],
          repoUrl: 'https://github.com/carbonibon',
          scrollAnchor: 0.67,
        },
      ],
    },
    ch4: {
      chapterTag: 'CH.04 // CLIMAX',
      title: 'DOMAIN EXPANSION',
      sub: 'INFINITE MONOCHROME',
      button: 'EXPAND DOMAIN',
      whisper: 'TAP TO LAUNCH MATTER · DRAG TO BEND SPACETIME',
    },
    ch5: {
      stamp: 'FIN // ISSUE 06',
      title: 'CARBONIBON',
      github: 'GITHUB',
      copy: 'COPY HANDLE',
      copied: 'COPIED @CARBONIBON',
      replay: 'REPLAY',
    },
  },
  tr: {
    title: 'CARBONIBON // SAYI 06',
    skip: 'Arayüze geç',
    preloader: {
      loading: 'MÜREKKEP YÜKLENİYOR',
      ready: 'SAYI 06',
    },
    chrome: {
      brand: 'CARBONIBON',
      issueTag: 'SAYI.06',
      modes: {
        ink: 'INK',
        manga: 'MANGA',
        dark: 'DARK',
      },
      chapters: ['01 // KAPAK', '02 // KESİK', '03 // ARŞİV', '04 // ALAN', '05 // SON'],
    },
    ch1: {
      stamp: 'SAYI 06',
      jpStamp: '第六巻',
      title: 'CARBONIBON',
      sub: '8 YIL JS · AI · MATEMATİK · FİZİK',
      cue: 'KAYDIR YA DA KES',
    },
    ch2: {
      chapterTag: 'BÖLÜM 02 // KIRILMA',
      title: 'KOD DEĞİL, FİZİK.',
      line: '8 yıllık JavaScript — AI, matematik ve gerçek zamanlı shaderlarla yeniden dövüldü.',
      hint: 'PANELİ KESMEK İÇİN SÜRÜKLE',
    },
    ch3: {
      chapterTag: 'BÖLÜM 03 // ARŞİV',
      inspect: 'DOSYAYI AÇ',
      live: 'CANLI',
      repo: 'KAYNAK',
      close: 'KAPAT',
      hint: 'PANELE DOKUN',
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
          scrollAnchor: 0.47,
        },
        {
          index: 1,
          code: '02',
          title: 'CARBON // SAYI 06',
          subtitle: '2.5D MANGA SHADER · 36 PARÇALI KIRILMA',
          imageUrl: '/manga/panel_engine.webp',
          summary:
            'Özel monokrom seinen manga çizimlerinin gerçek zamanlı WebGL2 shader motoruyla birleşimi: parlaklık derinlik haritası, canlı katana kesiği, manyetik poligon kırılması ve Alan Genişletmesi merceği.',
          specs: [
            { k: 'SANAT', v: '6 ÖZEL MONOKROM SEİNEN PLAKA (.WEBP)' },
            { k: 'FİZİK', v: 'KATANA KESİĞİ + 48 PARÇA KIRILMA + ÇEKİM' },
            { k: 'POST', v: 'HDR BLOOM + HIZ ÇİZGİLERİ + INK/MANGA/DARK' },
            { k: 'DÖNGÜ', v: 'LENIS + TEMPUS ZERO-GC MOTORU' },
          ],
          repoUrl: 'https://github.com/carbonibon/carbonibon.github.io',
          scrollAnchor: 0.57,
        },
        {
          index: 2,
          code: '03',
          title: 'AI × FİZİK',
          subtitle: 'DİNAMİK SİSTEMLER · GPU ÇÖZÜCÜLER',
          imageUrl: '/manga/panel_physics.webp',
          summary:
            '8 yıllık JavaScript ve TypeScript motor deneyimini; yapay zeka ajanları, Schwarzschild jeodezik matematiği ve telefonda dahi kilitli FPS veren GPU simülasyonlarıyla birleştiren çalışmalar.',
          specs: [
            { k: 'ALAN', v: 'UYGULAMALI AI · DİFERANSİYEL GEOMETRİ · WEBGL2' },
            { k: 'ÇALIŞMA', v: '8 YIL JAVASCRIPT / STRICT TYPESCRIPT' },
            { k: 'KUM HAVUZU', v: 'GERÇEK ZAMANLI KARA DELİK ÇEKİM SAPANI' },
            { k: 'DURUM', v: 'AKTİF ARAŞTIRMA' },
          ],
          repoUrl: 'https://github.com/carbonibon',
          scrollAnchor: 0.67,
        },
      ],
    },
    ch4: {
      chapterTag: 'BÖLÜM 04 // DORUK',
      title: 'ALAN GENİŞLETMESİ',
      sub: 'SONSUZ MONOKROM',
      button: 'ALANI AÇ',
      whisper: 'MADDE FIRLATMAK İÇİN DOKUN · BÜKMEK İÇİN SÜRÜKLE',
    },
    ch5: {
      stamp: 'SON // SAYI 06',
      title: 'CARBONIBON',
      github: 'GITHUB',
      copy: 'HANDLE KOPYALA',
      copied: '@CARBONIBON KOPYALANDI',
      replay: 'BAŞA DÖN',
    },
  },
}
