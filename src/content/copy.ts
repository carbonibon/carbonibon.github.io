export type Lang = 'en' | 'tr'
export type AttractorId = 'lorenz' | 'thomas' | 'aizawa' | 'gravity'
export type InkMode = 'cinema' | 'manga' | 'wire'

export interface WorkItem {
  readonly id: string
  readonly index: string
  readonly year: string
  readonly title: string
  readonly tag: string
  readonly summary: string
  readonly metrics: ReadonlyArray<string>
  readonly stack: ReadonlyArray<string>
  readonly liveUrl?: string
  readonly repoUrl?: string
  readonly statusLabel: string
  readonly attractorFocus: AttractorId
}

export interface AttractorSpec {
  readonly id: AttractorId
  readonly code: string
  readonly name: string
  readonly equation: string
  readonly params: string
  readonly note: string
}

export interface CopyBundle {
  readonly meta: {
    readonly title: string
    readonly skipToContent: string
  }
  readonly nav: {
    readonly works: string
    readonly lab: string
    readonly contact: string
    readonly acts: ReadonlyArray<{ readonly id: string; readonly code: string; readonly label: string }>
  }
  readonly preloader: {
    readonly compiling: string
    readonly ready: string
  }
  readonly hero: {
    readonly indexTag: string
    readonly subhead: string
    readonly lead: string
    readonly scrollCue: string
    readonly coordLeft: string
    readonly coordRight: string
  }
  readonly thesis: {
    readonly eyebrow: string
    readonly headlineStart: string
    readonly headlineItalic: string
    readonly headlineEnd: string
    readonly bodyPrimary: string
    readonly bodySecondary: string
    readonly pillars: ReadonlyArray<{
      readonly num: string
      readonly title: string
      readonly detail: string
    }>
  }
  readonly works: {
    readonly eyebrow: string
    readonly heading: string
    readonly headingItalic: string
    readonly intro: string
    readonly liveCta: string
    readonly repoCta: string
    readonly previewCue: string
    readonly items: ReadonlyArray<WorkItem>
  }
  readonly lab: {
    readonly eyebrow: string
    readonly heading: string
    readonly headingItalic: string
    readonly hint: string
    readonly attractorLabel: string
    readonly shaderLabel: string
    readonly turbulenceLabel: string
    readonly pulseAction: string
    readonly modes: ReadonlyArray<{ readonly id: InkMode; readonly label: string }>
    readonly attractors: ReadonlyArray<AttractorSpec>
  }
  readonly signal: {
    readonly eyebrow: string
    readonly heading: string
    readonly headingItalic: string
    readonly subcopy: string
    readonly copyHandle: string
    readonly copiedHandle: string
    readonly githubCta: string
    readonly colophonLeft: string
    readonly colophonRight: string
  }
}

export const COPY: Record<Lang, CopyBundle> = {
  en: {
    meta: {
      title: 'CARBONIBON — Software, AI, Mathematics & Physics',
      skipToContent: 'Skip to content',
    },
    nav: {
      works: 'Works',
      lab: 'Field Lab',
      contact: 'Signal',
      acts: [
        { id: 'act-singularity', code: '01', label: 'SINGULARITY' },
        { id: 'act-thesis', code: '02', label: 'THESIS' },
        { id: 'act-works', code: '03', label: 'SYSTEMS' },
        { id: 'act-lab', code: '04', label: 'FIELD LAB' },
        { id: 'act-signal', code: '05', label: 'SIGNAL' },
      ],
    },
    preloader: {
      compiling: 'COMPILING GLSL KERNELS',
      ready: 'FIELD LOCKED',
    },
    hero: {
      indexTag: 'C-06 // MONOCHROME SYSTEMS MONOGRAPH',
      subhead: 'SOFTWARE · AI · MATHEMATICS · PHYSICS',
      lead: 'Eight years of JavaScript precision — now fused with AI, differential geometry, and GPU physics to build systems that compute in real time.',
      scrollCue: 'SCROLL TO ENTER THE FIELD',
      coordLeft: '08Y JS RUNTIME',
      coordRight: 'PURE CODE // 0 GLB',
    },
    thesis: {
      eyebrow: '02 // MANIFESTO',
      headlineStart: 'Math is not decoration — it is ',
      headlineItalic: 'structure under motion.',
      headlineEnd: '',
      bodyPrimary:
        'Most 3D websites ship megabytes of borrowed assets and call it immersion. My approach strips everything down to raw computation: custom GLSL, ping-pong GPU state, signed distance fields, and zero-allocation JavaScript loops.',
      bodySecondary:
        'After 8 years mastering the JavaScript runtime, I pair artificial intelligence with classical physics and monochrome cinema — turning browser tabs into deterministic, frame-locked instruments.',
      pillars: [
        {
          num: '01',
          title: 'JavaScript Mastery (8Y)',
          detail: 'Zero-GC frame architecture, unified RAF scheduling, strict TypeScript, and bare-metal browser profiling.',
        },
        {
          num: '02',
          title: 'Applied AI Engineering',
          detail: 'Agentic workflows, deterministic tool guardrails, and intelligent interfaces that amplify human craft rather than dilute it.',
        },
        {
          num: '03',
          title: 'Mathematics & Physics',
          detail: 'Strange attractors, divergence-free curl noise, analytical SDF raymarching, and real-time dynamical systems on the GPU.',
        },
      ],
    },
    works: {
      eyebrow: '03 // SELECTED SYSTEMS',
      heading: 'Built from ',
      headingItalic: 'first principles.',
      intro: 'Every system below runs without pre-baked illusions — inspect the architecture, draw-call footprint, or launch directly on your device.',
      liveCta: 'Launch Live',
      repoCta: 'Inspect Code',
      previewCue: 'Hover or tap a card to lock its mathematical field.',
      items: [
        {
          id: 'axon-01',
          index: 'SYS—01',
          year: '2026',
          title: 'AXON-01',
          tag: 'PROCEDURAL NEURO-ARCHITECTURE',
          summary:
            'Hackathon flagship built with zero external 3D models and zero static imagery: 20,000 GPU cortical neurons, 440 surface-wrapping axon fibers, interactive 5-lobe camera locks, and an exploded CNC optical bio-capsule.',
          metrics: ['20,000 GPU Neurons', '0 .glb Assets', '~16 Draw Calls', 'Single Tempus RAF'],
          stack: ['Three.js r187', 'React 19', 'TypeScript', 'GSAP', 'Lenis', 'Tempus'],
          liveUrl: 'https://axon-3d-experience.vercel.app',
          repoUrl: 'https://github.com/Oguzhancnbaz/axon-3d-experience',
          statusLabel: 'SHIPPED',
          attractorFocus: 'lorenz',
        },
        {
          id: 'carbonibon-field',
          index: 'SYS—02',
          year: '2026',
          title: 'CARBON // SINGULARITY',
          tag: 'GPGPU & SDF MONOGRAPH',
          summary:
            'The site you are navigating now. Upgrades procedural point clouds into offscreen HalfFloat GPGPU ping-pong strange attractors, hardware-instanced carbon blades, 1-draw-call SDF obsidian raymarching, and Bayer dark-edit post-processing.',
          metrics: ['GPGPU Ping-Pong FBO', '1-Call SDF Core', 'Zero-GC Loop', 'Bayer + Ink Post'],
          stack: ['WebGL2 / GLSL', 'Instanced VTF', 'SDF Raymarching', 'Lenis', 'GSAP'],
          repoUrl: 'https://github.com/carbonibon',
          statusLabel: 'ACTIVE BUILD',
          attractorFocus: 'thomas',
        },
        {
          id: 'ai-physics-engine',
          index: 'SYS—03',
          year: '2026—27',
          title: 'AUTONOMOUS FIELD LAB',
          tag: 'AI × COMPUTATIONAL PHYSICS',
          summary:
            'Ongoing research combining AI-orchestrated shader synthesis, real-time differential equation solvers, and deterministic browser simulations engineered to hold 60 FPS on mobile GPUs.',
          metrics: ['WebGPU / GLSL2', 'Mobile-First GPU', 'Agentic QA Pipeline'],
          stack: ['TypeScript', 'AI Agents', 'GLSL / TSL', 'Dynamical Systems'],
          repoUrl: 'https://github.com/carbonibon',
          statusLabel: 'IN RESEARCH',
          attractorFocus: 'aizawa',
        },
      ],
    },
    lab: {
      eyebrow: '04 // INTERACTIVE FIELD LAB',
      heading: 'Touch the ',
      headingItalic: 'equations.',
      hint: 'Drag across the canvas — on phone or desktop — to inject a real-time gravitational well into the GPU particle manifold.',
      attractorLabel: 'DYNAMICAL SYSTEM',
      shaderLabel: 'POST-SHADER INK',
      turbulenceLabel: 'CURL TURBULENCE',
      pulseAction: 'TRIGGER IMPACT CUT',
      modes: [
        { id: 'cinema', label: '01 CINEMA' },
        { id: 'manga', label: '02 MANGA INK' },
        { id: 'wire', label: '03 X-RAY' },
      ],
      attractors: [
        {
          id: 'lorenz',
          code: 'ODE—01',
          name: 'Lorenz',
          equation: 'dx/dt = σ(y − x),  dy/dt = x(ρ − z) − y,  dz/dt = xy − βz',
          params: 'σ = 10.0 · ρ = 28.0 · β = 8/3',
          note: 'Atmospheric convection chaos — twin butterfly lobes emerging from three coupled equations.',
        },
        {
          id: 'thomas',
          code: 'ODE—02',
          name: 'Thomas',
          equation: 'dx/dt = sin(y) − bx,  dy/dt = sin(z) − by,  dz/dt = sin(x) − bz',
          params: 'b = 0.208186 (cyclically symmetric)',
          note: 'Cyclically symmetric labyrinthine flow — liquid monochrome ribbons folding in 3-space.',
        },
        {
          id: 'aizawa',
          code: 'ODE—03',
          name: 'Aizawa',
          equation: 'dx/dt = (z − b)x − dy,  dz/dt = c + az − z³/3 − (x² + y²)(1 + ez)',
          params: 'a = 0.95 · b = 0.7 · c = 0.6 · d = 3.5',
          note: 'Toroidal vortex shell with polar jet recirculation — orbiting the obsidian singularity.',
        },
        {
          id: 'gravity',
          code: 'ODE—04',
          name: 'Orbital Well',
          equation: 'a(r) = −GM · r / (|r|² + ε²)^(3/2) + ω × r',
          params: 'Softened Newtonian + Kerr frame-drag',
          note: 'Relativistic accretion spiral — drag anywhere to deform the gravitational potential.',
        },
      ],
    },
    signal: {
      eyebrow: '05 // SIGNAL',
      heading: 'Let us engineer ',
      headingItalic: 'something rare.',
      subcopy:
        'Open to ambitious AI systems, creative WebGL / 3D web experiences, and hard JavaScript architecture problems.',
      copyHandle: 'COPY @CARBONIBON',
      copiedHandle: 'COPIED: CARBONIBON',
      githubCta: 'GITHUB / CARBONIBON',
      colophonLeft: 'CARBONIBON // PURE-CODE WEBGL2 MONOGRAPH — ZERO EXTERNAL MODELS',
      colophonRight: 'MONOCHROME EDITION 2026',
    },
  },
  tr: {
    meta: {
      title: 'CARBONIBON — Yazılım, Yapay Zekâ, Matematik ve Fizik',
      skipToContent: 'İçeriğe geç',
    },
    nav: {
      works: 'Çalışmalar',
      lab: 'Fizik Lab',
      contact: 'Sinyal',
      acts: [
        { id: 'act-singularity', code: '01', label: 'TEKİLLİK' },
        { id: 'act-thesis', code: '02', label: 'MANİFESTO' },
        { id: 'act-works', code: '03', label: 'SİSTEMLER' },
        { id: 'act-lab', code: '04', label: 'FİZİK LAB' },
        { id: 'act-signal', code: '05', label: 'SİNYAL' },
      ],
    },
    preloader: {
      compiling: 'GLSL ÇEKİRDEKLERİ DERLENİYOR',
      ready: 'ALAN KİLİTLENDİ',
    },
    hero: {
      indexTag: 'C-06 // MONOKROM SİSTEM MONOGRAFİSİ',
      subhead: 'YAZILIM · YAPAY ZEKÂ · MATEMATİK · FİZİK',
      lead: 'Sekiz yıllık JavaScript ustalığı — yapay zekâ, diferansiyel geometri ve gerçek zamanlı GPU fiziğiyle birleşerek yaşayan sistemlere dönüşüyor.',
      scrollCue: 'ALANA GİRMEK İÇİN KAYDIR',
      coordLeft: '08Y JS USTALIĞI',
      coordRight: 'SAF KOD // 0 GLB',
    },
    thesis: {
      eyebrow: '02 // MANİFESTO',
      headlineStart: 'Matematik süs değildir — ',
      headlineItalic: 'hareket hâlindeki yapıdır.',
      headlineEnd: '',
      bodyPrimary:
        'Çoğu 3D site megabaytlarca hazır model yükleyip buna deneyim diyor. Benim yaklaşımım her şeyi saf hesaplamaya indirger: özel GLSL shader’lar, ping-pong GPU durumu, işaretli uzaklık alanları (SDF) ve sıfır çöp toplama (Zero-GC) JavaScript döngüleri.',
      bodySecondary:
        '8 yıl boyunca JavaScript çalışma zamanında ustalaştıktan sonra yapay zekâyı klasik fizik ve monokrom sinema diliyle birleştiriyorum — tarayıcı sekmelerini kare-kilitli hassas enstrümanlara dönüştürüyorum.',
      pillars: [
        {
          num: '01',
          title: 'JavaScript Ustalığı (8 Yıl)',
          detail: 'Zero-GC kare mimarisi, tek RAF zamanlayıcı, katı TypeScript ve donanım seviyesinde tarayıcı profilleme.',
        },
        {
          num: '02',
          title: 'Uygulamalı Yapay Zekâ',
          detail: 'Ajan iş akışları, deterministik araç kuralları ve mühendislik işçiliğini seyreltmek yerine katlayan akıllı arayüzler.',
        },
        {
          num: '03',
          title: 'Matematik ve Fizik',
          detail: 'Garip çekiciler (strange attractors), curl gürültüsü, analitik SDF raymarching ve GPU üzerinde gerçek zamanlı dinamik sistemler.',
        },
      ],
    },
    works: {
      eyebrow: '03 // SEÇİLMİŞ SİSTEMLER',
      heading: 'Sıfırdan, ',
      headingItalic: 'ilk ilkelerle.',
      intro: 'Aşağıdaki her sistem hazır illüzyonlar olmadan saf kodla çalışır — mimariyi ve draw-call bütçesini incele ya da doğrudan cihazında aç.',
      liveCta: 'Canlı Aç',
      repoCta: 'Kodu İncele',
      previewCue: 'Matematiksel alanını kilitlemek için bir karta dokun veya üzerine gel.',
      items: [
        {
          id: 'axon-01',
          index: 'SYS—01',
          year: '2026',
          title: 'AXON-01',
          tag: 'PROSEDÜREL NÖRO-MİMARİ',
          summary:
            'Sıfır harici 3D model ve sıfır statik görselle geliştirilen hackathon projesi: 20.000 GPU kortikal nöronu, 440 akson fiberi, 5 loblu kamera kilidi ve patlatılmış CNC optik biyo-kapsül.',
          metrics: ['20.000 GPU Nöron', '0 .glb Varlık', '~16 Draw Call', 'Tek Tempus RAF'],
          stack: ['Three.js r187', 'React 19', 'TypeScript', 'GSAP', 'Lenis', 'Tempus'],
          liveUrl: 'https://axon-3d-experience.vercel.app',
          repoUrl: 'https://github.com/Oguzhancnbaz/axon-3d-experience',
          statusLabel: 'YAYINDA',
          attractorFocus: 'lorenz',
        },
        {
          id: 'carbonibon-field',
          index: 'SYS—02',
          year: '2026',
          title: 'CARBON // SINGULARITY',
          tag: 'GPGPU & SDF MONOGRAFİSİ',
          summary:
            'Şu an gezindiğin site. Prosedürel nokta bulutlarını HalfFloat GPGPU ping-pong garip çekicilere, donanım-instanced karbon bıçaklarına, tek draw-call SDF obsidyen raymarching’e ve Bayer dark-edit post-shader’a taşır.',
          metrics: ['GPGPU Ping-Pong FBO', '1-Call SDF Çekirdek', 'Zero-GC Döngü', 'Bayer + Mürekkep Post'],
          stack: ['WebGL2 / GLSL', 'Instanced VTF', 'SDF Raymarching', 'Lenis', 'GSAP'],
          repoUrl: 'https://github.com/carbonibon',
          statusLabel: 'AKTİF İNŞA',
          attractorFocus: 'thomas',
        },
        {
          id: 'ai-physics-engine',
          index: 'SYS—03',
          year: '2026—27',
          title: 'OTONOM FİZİK LAB',
          tag: 'YAPAY ZEKÂ × HESAPLAMALI FİZİK',
          summary:
            'Yapay zekâ destekli shader sentezi, gerçek zamanlı diferansiyel denklem çözücüleri ve mobil GPU’larda 60 FPS tutan deterministik tarayıcı simülasyonları üzerine süren araştırma.',
          metrics: ['WebGPU / GLSL2', 'Mobil-Öncelikli GPU', 'Ajan QA Hattı'],
          stack: ['TypeScript', 'AI Ajanları', 'GLSL / TSL', 'Dinamik Sistemler'],
          repoUrl: 'https://github.com/carbonibon',
          statusLabel: 'ARAŞTIRMADA',
          attractorFocus: 'aizawa',
        },
      ],
    },
    lab: {
      eyebrow: '04 // İNTERAKTİF FİZİK LABORATUVARI',
      heading: 'Denklemlere ',
      headingItalic: 'dokun.',
      hint: 'Telefonda parmağını ya da masaüstünde imleci sürükleyerek GPU parçacık manifolduna gerçek zamanlı yerçekimi kuyusu uygula.',
      attractorLabel: 'DİNAMİK SİSTEM',
      shaderLabel: 'MÜREKKEP POST-SHADER',
      turbulenceLabel: 'CURL TÜRBÜLANSI',
      pulseAction: 'IMPACT CUT TETİKLE',
      modes: [
        { id: 'cinema', label: '01 SİNEMA' },
        { id: 'manga', label: '02 MANGA' },
        { id: 'wire', label: '03 X-RAY' },
      ],
      attractors: [
        {
          id: 'lorenz',
          code: 'ODE—01',
          name: 'Lorenz',
          equation: 'dx/dt = σ(y − x),  dy/dt = x(ρ − z) − y,  dz/dt = xy − βz',
          params: 'σ = 10.0 · ρ = 28.0 · β = 8/3',
          note: 'Atmosferik konveksiyon kaosu — üç bağlı denklemden doğan ikiz kelebek lobları.',
        },
        {
          id: 'thomas',
          code: 'ODE—02',
          name: 'Thomas',
          equation: 'dx/dt = sin(y) − bx,  dy/dt = sin(z) − by,  dz/dt = sin(x) − bz',
          params: 'b = 0.208186 (döngüsel simetrik)',
          note: 'Döngüsel simetrik labirent akışı — 3B uzayda katlanan akışkan monokrom şeritler.',
        },
        {
          id: 'aizawa',
          code: 'ODE—03',
          name: 'Aizawa',
          equation: 'dx/dt = (z − b)x − dy,  dz/dt = c + az − z³/3 − (x² + y²)(1 + ez)',
          params: 'a = 0.95 · b = 0.7 · c = 0.6 · d = 3.5',
          note: 'Kutup jetli toroidal girdap kabuğu — obsidyen tekilliğin etrafında döner.',
        },
        {
          id: 'gravity',
          code: 'ODE—04',
          name: 'Yörünge Kuyusu',
          equation: 'a(r) = −GM · r / (|r|² + ε²)^(3/2) + ω × r',
          params: 'Yumuşatılmış Newton + Kerr sürüklenmesi',
          note: 'Göreli yığılma spirali — sürüklediğin her noktada kütleçekim potansiyelini büker.',
        },
      ],
    },
    signal: {
      eyebrow: '05 // SİNYAL',
      heading: 'Nadir bir şey ',
      headingItalic: 'inşa edelim.',
      subcopy:
        'İddialı yapay zekâ sistemleri, yaratıcı WebGL / 3D web deneyimleri ve zorlu JavaScript mimarisi projelerine açığım.',
      copyHandle: '@CARBONIBON KOPYALA',
      copiedHandle: 'KOPYALANDI: CARBONIBON',
      githubCta: 'GITHUB / CARBONIBON',
      colophonLeft: 'CARBONIBON // SAF KOD WEBGL2 MONOGRAFİSİ — SIFIR HARİCİ MODEL',
      colophonRight: 'MONOKROM EDİSYON 2026',
    },
  },
}
