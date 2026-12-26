import type { Locale } from './content'

export interface FlcbMediaSlot {
  id: string
  figure: string
  tag: Record<Locale, string>
  title: Record<Locale, string>
  caption: Record<Locale, string>
  /** Set to a public asset path (e.g. `${import.meta.env.BASE_URL}projects/flcb-pcb.gif`) to replace the placeholder. */
  src: string | null
  alt: Record<Locale, string>
  aspect: 'wide' | 'landscape'
}

export const flcbProject = {
  slug: 'flcb',
  index: '01',
  year: '2026',
  title: 'FLCB',
  status: {
    fr: 'PROTOTYPE ACTIF',
    en: 'ACTIVE PROTOTYPE',
  },
  subtitle: {
    fr: 'Contrôleur d’éclairage décoratif sans fil',
    en: 'Wireless decorative lighting controller',
  },
  summary: {
    fr: 'Un contrôleur compact pensé pour transformer des guirlandes lumineuses ordinaires en un système d’éclairage domestique sans fil, simple à configurer et à piloter depuis un navigateur.',
    en: 'A compact controller designed to turn ordinary decorative light chains into a cohesive wireless home lighting system, easy to set up and manage from a browser.',
  },
  /**
   * Drop your rotating PCB GIF into `public/projects/flcb-pcb.gif` and update
   * `src` below to `${import.meta.env.BASE_URL}projects/flcb-pcb.gif`.
   */
  heroMedia: {
    id: 'pcb-splash',
    figure: 'FIG. 001',
    tag: {
      fr: 'GIF PCB 360°',
      en: 'ROTATING PCB GIF',
    },
    caption: {
      fr: 'Emplacement réservé au GIF rotatif du circuit imprimé.',
      en: 'Reserved slot for the rotating 3D PCB GIF.',
    },
    src: null as string | null,
    alt: {
      fr: 'Animation rotative de la carte électronique FLCB',
      en: 'Rotating animation of the FLCB printed circuit board',
    },
  },
  ui: {
    back: {
      fr: 'Retour aux projets',
      en: 'Back to work',
    },
    projectLabel: {
      fr: 'PROJET',
      en: 'PROJECT',
    },
    goalEyebrow: {
      fr: '01 / OBJECTIF',
      en: '01 / GOAL',
    },
    goalTitle: {
      fr: 'Le projet',
      en: 'The goal',
    },
    ipTag: {
      fr: 'CONFIDENTIALITÉ',
      en: 'IP & PRIVACY',
    },
    ipBody: {
      fr: 'Par souci de confidentialité, cette page présente uniquement la vision et l’architecture générale du projet. Les schémas, plans de circuit et détails techniques internes ne sont pas publiés ici.',
      en: 'For confidentiality, this page covers only the vision and high-level architecture. Schematics, board layouts, and internal technical details are intentionally omitted.',
    },
    pillarsEyebrow: {
      fr: '02 / APPROCHE',
      en: '02 / APPROACH',
    },
    pillarsTitle: {
      fr: 'Piliers du système',
      en: 'System pillars',
    },
    pillarsNote: {
      fr: 'Une vue d’ensemble des couches clés du projet et de son évolution modulaire.',
      en: 'A high-level view of the core layers behind the project and its modular direction.',
    },
    galleryEyebrow: {
      fr: '03 / GALERIE',
      en: '03 / GALLERY',
    },
    galleryTitle: {
      fr: 'Aperçus visuels',
      en: 'Visual placeholders',
    },
    galleryNote: {
      fr: 'Emplacements temporaires prêts à être remplacés par vos propres photos et le GIF de la carte.',
      en: 'Temporary placeholder slots ready to be replaced with your own photos and rotating PCB GIF.',
    },
    nextEyebrow: {
      fr: '04 / SUITE',
      en: '04 / NEXT',
    },
    nextTitle: {
      fr: 'Prochaines étapes',
      en: 'What’s next',
    },
  },
  goal: {
    fr: [
      'Les éclairages décoratifs et saisonniers sont souvent isolés, limités à des télécommandes propriétaires ou difficiles à coordonner dans plusieurs pièces. L’objectif de FLCB est de réunir ces chaînes lumineuses dans une expérience unique, fiable et accessible au quotidien.',
      'Plutôt que de dépendre d’une plateforme fermée, le projet combine un matériel conçu sur mesure, un firmware autonome et une interface web légère. L’idée : rendre la gestion des ambiances, des horaires et des événements spéciaux intuitive pour toute la maison.',
    ],
    en: [
      'Decorative and seasonal lights are often isolated, tied to proprietary remotes, or awkward to coordinate across rooms. FLCB brings those light chains together into one reliable, everyday experience.',
      'Rather than relying on a closed ecosystem, the project pairs custom hardware, self-contained firmware, and a lightweight web interface—making moods, schedules, and special-date overrides intuitive to control around the house.',
    ],
  },
  pillars: [
    {
      number: '01',
      title: {
        fr: 'Carte électronique sur mesure',
        en: 'Custom controller board',
      },
      description: {
        fr: 'Un circuit imprimé compact pensé pour piloter plusieurs chaînes d’éclairage depuis un seul module, avec des ports d’extension prévus pour de futurs capteurs et éclairages adressables.',
        en: 'A compact PCB built to drive multiple lighting chains from a single module, with expansion space reserved for future sensors and addressable lighting.',
      },
    },
    {
      number: '02',
      title: {
        fr: 'Firmware autonome',
        en: 'Self-contained firmware',
      },
      description: {
        fr: 'Conçu pour se configurer simplement, conserver ses préférences localement et rester stable sur un réseau domestique sans manipulation complexe.',
        en: 'Built for straightforward setup, local state persistence, and dependable operation on a home network without complex maintenance.',
      },
    },
    {
      number: '03',
      title: {
        fr: 'Interface web centralisée',
        en: 'Centralized web dashboard',
      },
      description: {
        fr: 'Un tableau de bord accessible depuis un téléphone ou un ordinateur pour activer des ambiances, organiser des groupes de lumières et suivre l’état des contrôleurs à distance.',
        en: 'A browser-based dashboard accessible from phone or desktop to trigger moods, organize lighting groups, and monitor controllers remotely.',
      },
    },
    {
      number: '04',
      title: {
        fr: 'Architecture modulaire',
        en: 'Modular architecture',
      },
      description: {
        fr: 'Une base pensée pour évoluer : automatisations basées sur des capteurs, scènes synchronisées entre plusieurs modules et règles programmées selon le calendrier.',
        en: 'A foundation designed to grow—supporting sensor-driven automations, synchronized multi-module scenes, and calendar-based scheduling rules.',
      },
    },
  ],
  highlights: [
    {
      label: { fr: 'DISCIPLINE', en: 'SCOPE' },
      value: { fr: 'Matériel · Embarqué · Web', en: 'Hardware · Embedded · Web' },
    },
    {
      label: { fr: 'OBJECTIF', en: 'FOCUS' },
      value: { fr: 'Contrôle lumineux domestique', en: 'Home lighting control' },
    },
    {
      label: { fr: 'ARCHITECTURE', en: 'APPROACH' },
      value: { fr: 'Modulaire & extensible', en: 'Modular & extensible' },
    },
    {
      label: { fr: 'CONFIDENTIALITÉ', en: 'IP NOTE' },
      value: { fr: 'Aperçu conceptuel public', en: 'Public high-level overview' },
    },
  ],
  gallery: [
    {
      id: 'hardware-proto',
      figure: 'FIG. 002',
      tag: { fr: 'PHOTO À VENIR', en: 'PHOTO PLACEHOLDER' },
      title: { fr: 'Prototype matériel assemblé', en: 'Assembled hardware prototype' },
      caption: {
        fr: 'Emplacement pour une photo du module assemblé ou du boîtier.',
        en: 'Slot for a photo of the assembled board or enclosure.',
      },
      src: null,
      alt: {
        fr: 'Photo du prototype matériel FLCB',
        en: 'Photo of the FLCB hardware prototype',
      },
      aspect: 'landscape',
    },
    {
      id: 'web-dashboard',
      figure: 'FIG. 003',
      tag: { fr: 'CAPTURE À VENIR', en: 'UI PLACEHOLDER' },
      title: { fr: 'Interface de contrôle web', en: 'Web control interface' },
      caption: {
        fr: 'Emplacement pour une capture d’écran du tableau de bord.',
        en: 'Slot for a screenshot of the web dashboard.',
      },
      src: null,
      alt: {
        fr: 'Capture d’écran de l’interface web FLCB',
        en: 'Screenshot of the FLCB web interface',
      },
      aspect: 'landscape',
    },
    {
      id: 'in-situ',
      figure: 'FIG. 004',
      tag: { fr: 'PHOTO À VENIR', en: 'PHOTO PLACEHOLDER' },
      title: { fr: 'Mise en situation', en: 'Installed in context' },
      caption: {
        fr: 'Emplacement pour une photo des lumières en action dans la maison.',
        en: 'Slot for a photo of the lighting setup in context.',
      },
      src: null,
      alt: {
        fr: 'Installation lumineuse contrôlée par FLCB',
        en: 'Lighting installation controlled by FLCB',
      },
      aspect: 'wide',
    },
  ] as FlcbMediaSlot[],
  nextSteps: {
    fr: [
      'Intégration de capteurs et d’accessoires externes pour déclencher des scénarios automatiquement.',
      'Synchronisation de séquences lumineuses entre plusieurs contrôleurs.',
      'Ajout des photos finales du prototype et du GIF rotatif de la carte.',
    ],
    en: [
      'Integrating external sensors and accessories for automated lighting triggers.',
      'Synchronizing lighting sequences across multiple controllers.',
      'Adding final prototype photography and the rotating PCB GIF.',
    ],
  },
}
