export type Lang = 'en' | 'tr'

export interface ArtifactSpec {
  readonly index: 0 | 1 | 2
  readonly code: string
  readonly title: string
  readonly category: string
  readonly year: string
  readonly subtitle: string
  readonly summary: string
  readonly specs: ReadonlyArray<{ readonly k: string; readonly v: string }>
  readonly liveUrl?: string
  readonly repoUrl: string
  readonly scrollAnchor: number
}

export interface StudioCopy {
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
      readonly studio: string
      readonly noir: string
      readonly wire: string
    }
    readonly soundOn: string
    readonly soundOff: string
    readonly movements: readonly [string, string, string, string]
    readonly movementTitles: readonly [string, string, string, string]
  }
  readonly cursor: {
    readonly sculpt: string
    readonly attract: string
    readonly orbit: string
    readonly inspect: string
    readonly horizon: string
  }
  readonly hero: {
    readonly index: string
    readonly title: string
    readonly lead: string
    readonly cue: string
  }
  readonly architecture: {
    readonly heading: string
    readonly manifesto: string
    readonly metrics: ReadonlyArray<{ readonly k: string; readonly v: string }>
    readonly hint: string
  }
  readonly artifacts: {
    readonly heading: string
    readonly inspect: string
    readonly live: string
    readonly repo: string
    readonly close: string
    readonly dragHint: string
    readonly stageCaption: string
    readonly items: readonly [ArtifactSpec, ArtifactSpec, ArtifactSpec]
  }
  readonly horizon: {
    readonly title: string
    readonly subtitle: string
    readonly hint: string
  }
  readonly finale: {
    readonly footnote: string
    readonly title: string
    readonly github: string
    readonly copy: string
    readonly copied: string
    readonly replay: string
  }
}

export const COPY: Record<Lang, StudioCopy> = {
  en: {
    title: 'CARBONIBON — Interactive WebGL2 Studio Monograph',
    skip: 'Skip to content',
    a11y: {
      regionLabel: 'Interactive 3D monograph viewport',
      controlsHint:
        'Scroll through four spatial movements, press keys 1 to 4 to jump movements, or open an artifact to orbit its live 3D geometry.',
    },
    preloader: {
      loading: 'Synthesizing shaders',
      ready: 'Ready',
    },
    chrome: {
      brand: 'CARBONIBON',
      modes: {
        studio: 'STUDIO',
        noir: 'NOIR',
        wire: 'WIRE',
      },
      soundOn: 'Sound on',
      soundOff: 'Sound muted',
      movements: ['I', 'II', 'III', 'IV'],
      movementTitles: ['Matter', 'Architecture', 'Artifacts', 'Horizon'],
    },
    cursor: {
      sculpt: 'MOVE TO SCULPT',
      attract: 'HOLD TO CONDENSE',
      orbit: 'DRAG TO ORBIT',
      inspect: 'INSPECT 3D',
      horizon: 'HOLD TO WARP',
    },
    hero: {
      index: 'ISTANBUL — WEBGL2 · AI · PHYSICS',
      title: 'CARBONIBON',
      lead: 'Eight years of JavaScript fused with applied AI, differential geometry, and real-time GPU simulation.',
      cue: 'Scroll to enter · Click to pulse',
    },
    architecture: {
      heading: 'CODE AS PHYSICAL MATTER',
      manifesto:
        'Every surface here is computed live on the GPU without static image facades. Thirty-six thousand self-shadowing curl-noise particles, sixty-four kinetic obsidian blades, and a real planar mirror floor respond continuously to scroll and touch.',
      metrics: [
        { k: 'GPGPU Field', v: '4D analytical simplex curl-noise' },
        { k: 'Optics', v: 'Planar Kawase mirror + rotating PMREM' },
        { k: 'Runtime', v: 'Zero-GC Tempus loop · Lenis scroll' },
      ],
      hint: 'Hold pointer to bend the particle field',
    },
    artifacts: {
      heading: 'SELECTED ARTIFACTS',
      inspect: 'Inspect 3D',
      live: 'Live',
      repo: 'Source',
      close: 'Close [ESC]',
      dragHint: 'Drag stage to orbit live geometry',
      stageCaption: 'LIVE PROCEDURAL STAGE · ZERO STATIC IMAGES',
      items: [
        {
          index: 0,
          code: 'I',
          title: 'AXON-01',
          category: 'Neural WebGL2',
          year: '2025',
          subtitle: '20,000 procedural GPU neurons & 440 synaptic fibers',
          summary:
            'Real-time cortical simulation engineered without external 3D models. Bilateral gyri hemispheres, geodesic axon pathways, multi-lobe camera choreography, and an exploded CAD capsule driven on a single Tempus frame loop.',
          specs: [
            { k: 'Stack', v: 'Three.js, React 19, TypeScript, GSAP, Lenis' },
            { k: 'Geometry', v: 'Procedural bilateral cortex + pulsing axons' },
            { k: 'Assets', v: 'Zero external .glb or static raster panels' },
            { k: 'Budget', v: 'Under 16 draw calls · single RAF ticker' },
          ],
          liveUrl: 'https://axon-3d-experience.vercel.app',
          repoUrl: 'https://github.com/Oguzhancnbaz/axon-3d-experience',
          scrollAnchor: 0.54,
        },
        {
          index: 1,
          code: 'II',
          title: 'CARBON ENGINE',
          category: 'GPU Simulation',
          year: '2026',
          subtitle: 'Self-shadowing GPGPU curl matter & planar studio optics',
          summary:
            'Custom WebGL2 GLSL3 studio architecture combining opaque self-shadowing micro-triangle particle simulation, Lengyel oblique planar mirror reflections with Kawase blur, procedural PMREM light strips, and orbital-focus spring camera physics.',
          specs: [
            { k: 'Simulation', v: 'Ping-pong Float FBO · 4D simplex curl' },
            { k: 'Floor', v: 'Oblique virtual mirror + 3-pass Kawase blur' },
            { k: 'Camera', v: 'Orbital-focus paraQuat + dwell plateaus' },
            { k: 'Modes', v: 'STUDIO / NOIR / WIRE + EN ↔ TR' },
          ],
          repoUrl: 'https://github.com/carbonibon/carbonibon.github.io',
          scrollAnchor: 0.64,
        },
        {
          index: 2,
          code: 'III',
          title: 'AI × PHYSICS',
          category: 'Dynamical Systems',
          year: '2026',
          subtitle: 'Applied AI, differential geometry & relativistic solvers',
          summary:
            'Bridging eight years of production JavaScript and strict TypeScript craft with autonomous AI tooling, Flamm paraboloid spacetime geometry, and real-time GPU numerical integration tuned for both desktop and mobile hardware.',
          specs: [
            { k: 'Focus', v: 'Applied AI systems & computational physics' },
            { k: 'Geometry', v: 'Flamm paraboloid manifold & orbital geodesics' },
            { k: 'Craft', v: '8 years JavaScript · strict TypeScript' },
            { k: 'Status', v: 'Active research & open engineering' },
          ],
          repoUrl: 'https://github.com/carbonibon',
          scrollAnchor: 0.74,
        },
      ],
    },
    horizon: {
      title: 'EVENT HORIZON',
      subtitle: 'Thirty-six thousand self-shadowing particles locked into a relativistic accretion ring.',
      hint: 'Hold to amplify gravitational spin',
    },
    finale: {
      footnote: 'Istanbul · Software, AI, Mathematics & Physics',
      title: 'CARBONIBON',
      github: 'GitHub',
      copy: 'Copy handle',
      copied: 'Copied @carbonibon',
      replay: 'Return to top',
    },
  },
  tr: {
    title: 'CARBONIBON — Etkileşimli WebGL2 Stüdyo Monografisi',
    skip: 'İçeriğe geç',
    a11y: {
      regionLabel: 'Etkileşimli 3B monografi sahnesi',
      controlsHint:
        'Dört mekânsal bölüm arasında kaydırın, 1–4 tuşlarıyla geçiş yapın veya canlı 3B geometriyi döndürmek için bir eseri inceleyin.',
    },
    preloader: {
      loading: 'Gölgelendiriciler hazırlanıyor',
      ready: 'Hazır',
    },
    chrome: {
      brand: 'CARBONIBON',
      modes: {
        studio: 'STÜDYO',
        noir: 'NOİR',
        wire: 'KAFES',
      },
      soundOn: 'Ses açık',
      soundOff: 'Ses kapalı',
      movements: ['I', 'II', 'III', 'IV'],
      movementTitles: ['Madde', 'Mimari', 'Eserler', 'Ufuk'],
    },
    cursor: {
      sculpt: 'ŞEKİLLENDİRMEK İÇİN GEZDİR',
      attract: 'YOĞUNLAŞTIRMAK İÇİN BASILI TUT',
      orbit: 'DÖNDÜRMEK İÇİN SÜRÜKLE',
      inspect: '3B İNCELE',
      horizon: 'BÜKMEK İÇİN BASILI TUT',
    },
    hero: {
      index: 'İSTANBUL — WEBGL2 · YAPAY ZEKÂ · FİZİK',
      title: 'CARBONIBON',
      lead: 'Sekiz yıllık JavaScript ustalığının uygulamalı yapay zekâ, diferansiyel geometri ve gerçek zamanlı GPU fiziğiyle birleşimi.',
      cue: 'Girmek için kaydır · Dalga için tıkla',
    },
    architecture: {
      heading: 'FİZİKSEL MADDE OLARAK KOD',
      manifesto:
        'Buradaki her yüzey statik görsel kaplamalar olmadan doğrudan GPU üzerinde hesaplanır. Öz-gölgeli otuz altı bin kıvrım parçacığı, altmış dört kinetik obsidyen kanat ve gerçek düzlemsel ayna zemin kaydırma ile dokunmaya anlık tepki verir.',
      metrics: [
        { k: 'GPGPU Alanı', v: '4B analitik simpleks kıvrım gürültüsü' },
        { k: 'Optik', v: 'Düzlemsel Kawase ayna + dönen PMREM' },
        { k: 'Çalışma Anı', v: 'Sıfır-GC Tempus döngüsü · Lenis akışı' },
      ],
      hint: 'Parçacık alanını bükmek için basılı tut',
    },
    artifacts: {
      heading: 'SEÇİLİ ESERLER',
      inspect: '3B İncele',
      live: 'Canlı',
      repo: 'Kaynak',
      close: 'Kapat [ESC]',
      dragHint: 'Canlı geometriyi döndürmek için sahneyi sürükle',
      stageCaption: 'CANLI PROSEDÜREL SAHNE · SIFIR STATİK GÖRSEL',
      items: [
        {
          index: 0,
          code: 'I',
          title: 'AXON-01',
          category: 'Nöral WebGL2',
          year: '2025',
          subtitle: '20.000 prosedürel GPU nöronu ve 440 sinaptik akson',
          summary:
            'Haricî 3B model dosyası kullanmadan kurgulanan gerçek zamanlı korteks simülasyonu. Çift yarı küreli girus kıvrımları, jeodezik akson ağları, çok loblu kamera koreografisi ve tek Tempus döngüsünde açılan CAD kapsülü.',
          specs: [
            { k: 'Yığın', v: 'Three.js, React 19, TypeScript, GSAP, Lenis' },
            { k: 'Geometri', v: 'Prosedürel çift korteks + sinaptik arklar' },
            { k: 'Varlık', v: 'Sıfır haricî .glb ve statik görsel panel' },
            { k: 'Bütçe', v: '16 çizim altında · tek RAF döngüsü' },
          ],
          liveUrl: 'https://axon-3d-experience.vercel.app',
          repoUrl: 'https://github.com/Oguzhancnbaz/axon-3d-experience',
          scrollAnchor: 0.54,
        },
        {
          index: 1,
          code: 'II',
          title: 'CARBON MOTORU',
          category: 'GPU Simülasyonu',
          year: '2026',
          subtitle: 'Öz-gölgeli GPGPU kıvrım maddesi ve düzlemsel ayna optiği',
          summary:
            'Opak öz-gölgeli mikro-üçgen parçacık simülasyonunu, Kawase bulanıklıklı Lengyel eğik düzlemsel ayna yansımalarını, prosedürel PMREM ışık şeritlerini ve odak çevresi yörüngeli yay kamerasını birleştiren WebGL2 GLSL3 mimarisi.',
          specs: [
            { k: 'Simülasyon', v: 'Ping-pong Float FBO · 4B simpleks kıvrım' },
            { k: 'Zemin', v: 'Eğik sanal ayna + 3 geçişli Kawase blur' },
            { k: 'Kamera', v: 'Odak yörüngeli paraQuat + durak platoları' },
            { k: 'Modlar', v: 'STÜDYO / NOİR / KAFES + EN ↔ TR' },
          ],
          repoUrl: 'https://github.com/carbonibon/carbonibon.github.io',
          scrollAnchor: 0.64,
        },
        {
          index: 2,
          code: 'III',
          title: 'YAPAY ZEKÂ × FİZİK',
          category: 'Dinamik Sistemler',
          year: '2026',
          subtitle: 'Uygulamalı yapay zekâ, diferansiyel geometri ve görelilik',
          summary:
            'Sekiz yıllık üretim JavaScript ve katı TypeScript deneyimini otonom yapay zekâ araçları, Flamm paraboloidi uzay-zaman geometrisi ve hem masaüstü hem mobil için optimize GPU sayısal çözücüleriyle birleştiriyor.',
          specs: [
            { k: 'Odak', v: 'Uygulamalı yapay zekâ ve hesaplamalı fizik' },
            { k: 'Geometri', v: 'Flamm paraboloidi ve yörünge jeodezikleri' },
            { k: 'Zanaat', v: '8 yıl JavaScript · katı TypeScript' },
            { k: 'Durum', v: 'Aktif araştırma ve açık mühendislik' },
          ],
          repoUrl: 'https://github.com/carbonibon',
          scrollAnchor: 0.74,
        },
      ],
    },
    horizon: {
      title: 'OLAY UFKU',
      subtitle: 'Göreli birikim diskine kilitlenmiş öz-gölgeli otuz altı bin parçacık.',
      hint: 'Kütleçekim dönüşünü artırmak için basılı tut',
    },
    finale: {
      footnote: 'İstanbul · Yazılım, Yapay Zekâ, Matematik ve Fizik',
      title: 'CARBONIBON',
      github: 'GitHub',
      copy: 'Kullanıcı adını kopyala',
      copied: '@carbonibon kopyalandı',
      replay: 'Başa dön',
    },
  },
}
