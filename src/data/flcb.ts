export interface FlcbMediaSlot {
  id: string
  figure: string
  tag: string
  titleFr: string
  titleEn: string
  captionFr: string
  captionEn: string
  /** Set to a public asset path (e.g. '/projects/flcb-pcb.gif') to replace the placeholder. */
  src: string | null
  altFr: string
  altEn: string
  aspect: 'wide' | 'square' | 'landscape'
}

export const flcbProject = {
  slug: 'flcb',
  index: '01',
  year: '2026',
  titleFr: 'FLCB',
  titleEn: 'Modular Wireless Lighting Controller',
  subtitleFr: 'Contrôleur d’éclairage décoratif sans fil',
  subtitleEn: 'Custom PCB & browser-based home lighting system',
  statusFr: 'PROTOTYPE ACTIF',
  statusEn: 'ACTIVE PROTOTYPE',
  roleFr: 'Conception matériel, firmware & interface web',
  roleEn: 'Hardware design, firmware & web interface',
  summaryFr:
    'Un contrôleur compact pensé pour transformer des guirlandes lumineuses ordinaires en un système d’éclairage domestique sans fil, simple à configurer et à piloter depuis un navigateur.',
  summaryEn:
    'A compact controller designed to turn ordinary decorative light chains into a cohesive wireless home lighting system, easy to set up and manage from a browser.',
  /**
   * Drop your rotating PCB GIF into `public/projects/flcb-pcb.gif` and update
   * `src` below to `${import.meta.env.BASE_URL}projects/flcb-pcb.gif`.
   */
  heroMedia: {
    id: 'pcb-splash',
    figure: 'FIG. 001',
    tag: 'ROTATING PCB GIF',
    titleFr: 'Carte PCB en rotation (GIF à venir)',
    titleEn: 'Rotating PCB (GIF placeholder)',
    captionFr: 'Emplacement réservé au GIF 3D rotatif du circuit imprimé.',
    captionEn: 'Reserved slot for the rotating 3D PCB GIF.',
    src: null as string | null,
    altFr: 'Animation rotative de la carte électronique FLCB',
    altEn: 'Rotating animation of the FLCB printed circuit board',
    aspect: 'wide' as const,
  },
  goalFr: [
    'Les éclairages décoratifs et saisonniers sont souvent isolés, limités à des télécommandes propriétaires ou difficiles à coordonner dans plusieurs pièces. L’objectif de FLCB est de réunir ces chaînes lumineuses dans une expérience unique, fiable et accessible au quotidien.',
    'Plutôt que de dépendre d’une plateforme fermée, le projet combine un matériel conçu sur mesure, un firmware autonome et une interface web légère. L’idée : rendre la gestion des ambiances, des horaires et des événements spéciaux intuitive pour toute la maison.',
  ],
  goalEn: [
    'Decorative and seasonal lights are often isolated, tied to proprietary remotes, or awkward to coordinate across rooms. FLCB brings those light chains together into one reliable, everyday experience.',
    'Rather than relying on a closed ecosystem, the project pairs custom hardware, self-contained firmware, and a lightweight web interface—making moods, schedules, and special-date overrides intuitive to control around the house.',
  ],
  pillars: [
    {
      number: '01',
      titleFr: 'Carte électronique sur mesure',
      titleEn: 'Custom controller board',
      descriptionFr:
        'Un circuit imprimé compact pensé pour piloter plusieurs chaînes d’éclairage depuis un seul module, tout en prévoyant des ports d’extension pour de futurs capteurs et éclairages adressables.',
      descriptionEn:
        'A compact PCB built to drive multiple lighting chains from a single module, with expansion space reserved for future sensors and addressable lighting.',
    },
    {
      number: '02',
      titleFr: 'Firmware autonome',
      titleEn: 'Self-contained firmware',
      descriptionFr:
        'Conçu pour se configurer simplement, conserver ses préférences localement et rester stable sur un réseau domestique sans manipulation complexe.',
      descriptionEn:
        'Built for straightforward setup, local state persistence, and dependable operation on a home network without complex maintenance.',
    },
    {
      number: '03',
      titleFr: 'Interface web centralisée',
      titleEn: 'Centralized web dashboard',
      descriptionFr:
        'Un tableau de bord accessible depuis un téléphone ou un ordinateur pour activer des ambiances, organiser des groupes de lumières et suivre l’état des contrôleurs à distance.',
      descriptionEn:
        'A browser-based dashboard accessible from phone or desktop to trigger moods, organize lighting groups, and monitor controllers remotely.',
    },
    {
      number: '04',
      titleFr: 'Architecture modulaire',
      titleEn: 'Modular architecture',
      descriptionFr:
        'Une base pensée pour évoluer : automatisations basées sur des capteurs, scènes synchronisées entre plusieurs modules et règles programmées selon le calendrier.',
      descriptionEn:
        'A foundation designed to grow—supporting sensor-driven automations, synchronized multi-module scenes, and calendar-based scheduling rules.',
    },
  ],
  highlights: [
    {
      labelFr: 'DISCIPLINE',
      labelEn: 'SCOPE',
      valueFr: 'Matériel · Embarqué · Web',
      valueEn: 'Hardware · Embedded · Web',
    },
    {
      labelFr: 'OBJECTIF',
      labelEn: 'FOCUS',
      valueFr: 'Contrôle lumineux domestique',
      valueEn: 'Home lighting control',
    },
    {
      labelFr: 'ARCHITECTURE',
      labelEn: 'APPROACH',
      valueFr: 'Modulaire & extensible',
      valueEn: 'Modular & extensible',
    },
    {
      labelFr: 'CONFIDENTIALITÉ',
      labelEn: 'IP NOTE',
      valueFr: 'Aperçu conceptuel public',
      valueEn: 'Public high-level overview',
    },
  ],
  gallery: [
    {
      id: 'hardware-proto',
      figure: 'FIG. 002',
      tag: 'PHOTO PLACEHOLDER',
      titleFr: 'Prototype matériel assemblé',
      titleEn: 'Assembled hardware prototype',
      captionFr: 'Emplacement pour une photo du module assemblé ou du boîtier.',
      captionEn: 'Slot for a photo of the assembled board or enclosure.',
      src: null,
      altFr: 'Photo du prototype matériel FLCB',
      altEn: 'Photo of the FLCB hardware prototype',
      aspect: 'landscape',
    },
    {
      id: 'web-dashboard',
      figure: 'FIG. 003',
      tag: 'UI PLACEHOLDER',
      titleFr: 'Interface de contrôle web',
      titleEn: 'Web control interface',
      captionFr: 'Emplacement pour une capture d’écran du tableau de bord.',
      captionEn: 'Slot for a screenshot of the web dashboard.',
      src: null,
      altFr: 'Capture d’écran de l’interface web FLCB',
      altEn: 'Screenshot of the FLCB web interface',
      aspect: 'landscape',
    },
    {
      id: 'in-situ',
      figure: 'FIG. 004',
      tag: 'PHOTO PLACEHOLDER',
      titleFr: 'Mise en situation',
      titleEn: 'Installed in context',
      captionFr: 'Emplacement pour une photo des lumières en action dans la maison.',
      captionEn: 'Slot for a photo of the lighting setup in context.',
      src: null,
      altFr: 'Installation lumineuse contrôlée par FLCB',
      altEn: 'Lighting installation controlled by FLCB',
      aspect: 'wide',
    },
  ] as FlcbMediaSlot[],
  nextStepsFr: [
    'Intégration de capteurs et d’accessoires externes pour déclencher des scénarios automatiquement.',
    'Synchronisation de séquences lumineuses entre plusieurs contrôleurs.',
    'Affinage de la documentation visuelle et des photos finales du prototype.',
  ],
  nextStepsEn: [
    'Integrating external sensors and accessories for automated lighting triggers.',
    'Synchronizing lighting sequences across multiple controllers.',
    'Adding final prototype photography and the rotating PCB GIF.',
  ],
}
