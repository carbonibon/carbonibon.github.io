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
    readonly modes: {
      readonly ink: string
      readonly manga: string
      readonly dark: string
    }
    readonly chapters: readonly [string, string, string, string, string]
    readonly chapterTitles: readonly [string, string, string, string, string]
  }
  readonly ch1: {
    readonly jpStamp: string
    readonly title: string
    readonly sub: string
    readonly cue: string
  }
  readonly ch2: {
    readonly title: string
    readonly line: string
    readonly hint: string
  }
  readonly ch3: {
    readonly inspect: string
    readonly live: string
    readonly repo: string
    readonly close: string
    readonly hint: string
    readonly archives: readonly [ArchiveSpec, ArchiveSpec, ArchiveSpec]
  }
  readonly ch4: {
    readonly title: string
    readonly sub: string
    readonly button: string
    readonly whisper: string
  }
  readonly ch5: {
    readonly footnote: string
    readonly title: string
    readonly github: string
    readonly copy: string
    readonly copied: string
    readonly replay: string
  }
}

export const COPY: Record<Lang, MangaCopy> = {
  en: {
    title: 'CARBONIBON — Interactive WebGL2 Monograph',
    skip: 'Skip to interface',
    a11y: {
      regionLabel: 'Interactive 3D monograph status',
      controlsHint: 'Scroll through five movements, press keys 1 to 5 to jump worlds, or click Explore to open a specimen dossier.',
    },
    preloader: {
      loading: 'Compiling shaders',
      ready: 'Ready',
    },
    chrome: {
      brand: 'CARBONIBON',
      modes: {
        ink: 'INK',
        manga: 'MANGA',
        dark: 'DARK',
      },
      chapters: ['I', 'II', 'III', 'IV', 'V'],
      chapterTitles: ['Core', 'Abyss', 'Specimens', 'Horizon', 'Eclipse'],
    },
    ch1: {
      jpStamp: '墨黒',
      title: 'CARBONIBON',
      sub: 'Eight years of JavaScript, applied AI, and real-time physics.',
      cue: 'Drag to reveal · Swipe to cleave',
    },
    ch2: {
      title: 'CODE AS PHYSICS',
      line: 'Eulerian Navier-Stokes fluid, 4D conformal geometry, and analytical mechanics running live on the GPU.',
      hint: 'Hold to bend space · Swipe to scatter shards',
    },
    ch3: {
      inspect: 'Explore',
      live: 'Live',
      repo: 'Source',
      close: 'Close',
      hint: 'Drag specimen to rotate',
      archives: [
        {
          index: 0,
          code: 'I',
          title: 'AXON-01',
          subtitle: '20,000 procedural GPU neurons',
          imageUrl: '/manga/panel_axon.webp',
          summary:
            'Hackathon build combining WebGL2 cortical hemispheres, 440 procedural surface axons, multi-lobe camera choreography, and an exploded CAD capsule driven on a single Tempus loop.',
          specs: [
            { k: 'Stack', v: 'Three.js, React 19, TypeScript, GSAP, Lenis' },
            { k: 'Geometry', v: '20,000 procedural neurons + 440 axons' },
            { k: 'Assets', v: 'Zero external .glb files' },
            { k: 'Budget', v: 'Under 16 draw calls on a single RAF loop' },
          ],
          liveUrl: 'https://axon-3d-experience.vercel.app',
          repoUrl: 'https://github.com/Oguzhancnbaz/axon-3d-experience',
          scrollAnchor: 0.545,
        },
        {
          index: 1,
          code: 'II',
          title: 'CARBON V5',
          subtitle: 'Multi-world WebGL2 optical cinema',
          imageUrl: '/manga/panel_engine.webp',
          summary:
            'Four autonomous WebGL2 worlds bridged via Dual-FBO optical portals: 6-DOF Brownian spring camera, 4D hypersphere Möbius warp, carved Snell-refracting crystals, and Schwarzschild geodesics.',
          specs: [
            { k: 'Pipeline', v: 'Dual-FBO portals + 128×128 Navier-Stokes' },
            { k: 'Camera', v: '6-DOF fBm drift + critically damped springs' },
            { k: 'Geometry', v: '4D Möbius conformal warp + carved crystals' },
            { k: 'Budget', v: '3–10 active draws · zero-GC Tempus loop' },
          ],
          repoUrl: 'https://github.com/carbonibon/carbonibon.github.io',
          scrollAnchor: 0.635,
        },
        {
          index: 2,
          code: 'III',
          title: 'AI × PHYSICS',
          subtitle: 'Dynamical systems & GPU solvers',
          imageUrl: '/manga/panel_physics.webp',
          summary:
            'Applying 8 years of JavaScript and strict TypeScript engine craft to AI agents, differential geometry, and GPU-accelerated simulations tuned for desktop and mobile.',
          specs: [
            { k: 'Focus', v: 'Applied AI, differential geometry, WebGL2' },
            { k: 'Craft', v: '8 years JavaScript & strict TypeScript' },
            { k: 'Physics', v: 'RK2 Schwarzschild gravitational slingshot' },
            { k: 'Status', v: 'Active research' },
          ],
          repoUrl: 'https://github.com/carbonibon',
          scrollAnchor: 0.725,
        },
      ],
    },
    ch4: {
      title: 'EVENT HORIZON',
      sub: 'Schwarzschild metric & RK2 orbital slingshot',
      button: 'Collapse horizon',
      whisper: 'Drag center to aim orbit · Tap to release',
    },
    ch5: {
      footnote: 'Istanbul · Systems, AI & Graphics',
      title: 'CARBONIBON',
      github: 'GitHub',
      copy: 'Copy handle',
      copied: 'Copied @carbonibon',
      replay: 'Replay',
    },
  },
  tr: {
    title: 'CARBONIBON — Etkileşimli WebGL2 Monografi',
    skip: 'Arayüze geç',
    a11y: {
      regionLabel: 'Etkileşimli 3B monografi durumu',
      controlsHint: 'Beş bölüm boyunca kaydırın, dünyalar arası geçiş için 1-5 tuşlarını kullanın veya İncele ile dosyayı açın.',
    },
    preloader: {
      loading: 'Shaderlar hazırlanıyor',
      ready: 'Hazır',
    },
    chrome: {
      brand: 'CARBONIBON',
      modes: {
        ink: 'INK',
        manga: 'MANGA',
        dark: 'DARK',
      },
      chapters: ['I', 'II', 'III', 'IV', 'V'],
      chapterTitles: ['Çekirdek', 'Uçurum', 'Örnekler', 'Ufuk', 'Tutulma'],
    },
    ch1: {
      jpStamp: '墨黒',
      title: 'CARBONIBON',
      sub: 'Sekiz yıllık JavaScript, uygulamalı yapay zekâ ve gerçek zamanlı fizik.',
      cue: 'Ortaya çıkarmak için sürükle · Kesmek için savur',
    },
    ch2: {
      title: 'KOD DEĞİL, FİZİK',
      line: 'GPU üzerinde canlı çalışan Eulerian Navier-Stokes akışkanı, 4B konformal geometri ve analitik mekanik.',
      hint: 'Uzayı bükmek için basılı tut · Parçalamak için savur',
    },
    ch3: {
      inspect: 'İncele',
      live: 'Canlı',
      repo: 'Kaynak',
      close: 'Kapat',
      hint: 'Döndürmek için sürükle',
      archives: [
        {
          index: 0,
          code: 'I',
          title: 'AXON-01',
          subtitle: '20.000 prosedürel GPU nöronu',
          imageUrl: '/manga/panel_axon.webp',
          summary:
            'Hackathon için üretilmiş; prosedürel kortikal yarımküreler, 440 akson fiberi, çok loblu kamera koreografisi ve tek Tempus döngüsünde çalışan patlatılmış CAD kapsül.',
          specs: [
            { k: 'Yığın', v: 'Three.js, React 19, TypeScript, GSAP, Lenis' },
            { k: 'Geometri', v: '20.000 prosedürel nöron + 440 akson' },
            { k: 'Varlık', v: 'Sıfır harici .glb dosyası' },
            { k: 'Bütçe', v: 'Tek RAF döngüsünde 16 draw call altı' },
          ],
          liveUrl: 'https://axon-3d-experience.vercel.app',
          repoUrl: 'https://github.com/Oguzhancnbaz/axon-3d-experience',
          scrollAnchor: 0.545,
        },
        {
          index: 1,
          code: 'II',
          title: 'CARBON V5',
          subtitle: 'Çok dünyalı WebGL2 optik sineması',
          imageUrl: '/manga/panel_engine.webp',
          summary:
            'Çift-FBO optik portallarla bağlanan dört bağımsız WebGL2 dünyası: 6-DOF fBm yaylı kamera, 4B hiperküre Möbius bükümü, yontulmuş Snell kristalleri ve Schwarzschild fiziği.',
          specs: [
            { k: 'Hat', v: 'Çift-FBO portallar + 128×128 Navier-Stokes' },
            { k: 'Kamera', v: '6-DOF fBm salınımı + kritik sönümlü yaylar' },
            { k: 'Geometri', v: '4B Möbius konformal büküm + yontma kristaller' },
            { k: 'Bütçe', v: '3–10 aktif çizim · sıfır-GC Tempus döngüsü' },
          ],
          repoUrl: 'https://github.com/carbonibon/carbonibon.github.io',
          scrollAnchor: 0.635,
        },
        {
          index: 2,
          code: 'III',
          title: 'AI × FİZİK',
          subtitle: 'Dinamik sistemler ve GPU çözücüler',
          imageUrl: '/manga/panel_physics.webp',
          summary:
            '8 yıllık JavaScript ve katı TypeScript motor ustalığını; yapay zekâ ajanları, diferansiyel geometri ve mobil cihazlarda dahi akıcı GPU simülasyonlarıyla birleştiren çalışmalar.',
          specs: [
            { k: 'Odak', v: 'Uygulamalı AI, diferansiyel geometri, WebGL2' },
            { k: 'Ustalık', v: '8 yıl JavaScript ve katı TypeScript' },
            { k: 'Fizik', v: 'RK2 Schwarzschild kütleçekim sapanı' },
            { k: 'Durum', v: 'Aktif araştırma' },
          ],
          repoUrl: 'https://github.com/carbonibon',
          scrollAnchor: 0.725,
        },
      ],
    },
    ch4: {
      title: 'OLAY UFKU',
      sub: 'Schwarzschild metriği ve RK2 yörünge sapanı',
      button: 'Ufku çökert',
      whisper: 'Yörünge nişanı için merkezi sürükle · Fırlatmak için dokun',
    },
    ch5: {
      footnote: 'İstanbul · Sistemler, AI ve Grafik',
      title: 'CARBONIBON',
      github: 'GitHub',
      copy: 'Kullanıcı adını kopyala',
      copied: '@carbonibon kopyalandı',
      replay: 'Başa dön',
    },
  },
}
