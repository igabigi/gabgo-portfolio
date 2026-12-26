export type Locale = 'fr' | 'en'
export type Theme = 'light' | 'dark'

export interface SiteCopy {
  metaDescription: string
  nav: {
    work: string
    about: string
    contact: string
    ariaLabel: string
  }
  header: {
    themeToLight: string
    themeToDark: string
    themeLabelLight: string
    themeLabelDark: string
    homeAria: string
  }
  hero: {
    eyebrow: string
    role: string
    intro: string
    cta: string
    scrollHint: string
    directoryLabel: string
    directoryMeta: string
    directoryItems: {
      num: string
      label: string
      meta: string
      href: string
    }[]
  }
  work: {
    eyebrow: string
    title: string
    note: string
    featuredSummary: string
    upcomingBadge: string
    upcomingTitle: string
    upcomingDesc: string
  }
  about: {
    eyebrow: string
    title: string
    lead: string
    body: string
    disciplinesAria: string
    disciplines: string[]
  }
  contact: {
    eyebrow: string
    badge: string
    title: string
    body: string
    placeholder: string
  }
  footer: {
    note: string
    backToTop: string
  }
}

export const siteCopy: Record<Locale, SiteCopy> = {
  fr: {
    metaDescription: 'Portfolio de Gabriel G. — Électronique, logiciel et web.',
    nav: {
      work: 'Projets',
      about: 'À propos',
      contact: 'Contact',
      ariaLabel: 'Navigation principale',
    },
    header: {
      themeToLight: 'Passer au thème clair',
      themeToDark: 'Passer au thème sombre',
      themeLabelLight: 'CLAIR',
      themeLabelDark: 'SOMBRE',
      homeAria: 'Gabriel G., accueil',
    },
    hero: {
      eyebrow: 'PORTFOLIO / 2026',
      role: 'Électronique, logiciel & web',
      intro: 'Projets techniques et prototypes, du circuit imprimé à l’interface web.',
      cta: 'Voir les projets',
      scrollHint: 'DÉFILER',
      directoryLabel: 'SOMMAIRE',
      directoryMeta: 'DISPONIBLE',
      directoryItems: [
        { num: '01', label: 'FLCB', meta: 'PROJET VEDETTE', href: '#project/flcb' },
        { num: '02', label: 'Projets', meta: 'SÉLECTION', href: '#work' },
        { num: '03', label: 'À propos', meta: 'PROFIL', href: '#about' },
        { num: '04', label: 'Contact', meta: 'OUVERT', href: '#contact' },
      ],
    },
    work: {
      eyebrow: '02 / PROJETS',
      title: 'Projets sélectionnés',
      note: 'Une sélection de projets personnels et techniques.',
      featuredSummary:
        'Contrôleur d’éclairage décoratif sans fil — carte PCB sur mesure et interface web.',
      upcomingBadge: 'À VENIR',
      upcomingTitle: 'Nom du projet',
      upcomingDesc: 'Courte description à ajouter.',
    },
    about: {
      eyebrow: '03 / PROFIL',
      title: 'À propos',
      lead: 'Une approche transversale, entre idée, image et objet.',
      body: 'Ajoutez ici quelques lignes sur votre parcours, votre approche et ce qui vous anime.',
      disciplinesAria: 'Disciplines à compléter',
      disciplines: [
        'Discipline à ajouter',
        'Discipline à ajouter',
        'Discipline à ajouter',
        'Discipline à ajouter',
      ],
    },
    contact: {
      eyebrow: '04 / CONTACT',
      badge: 'OUVERT',
      title: 'On imagine la suite ?',
      body: 'Ajoutez votre adresse e-mail ou vos liens de contact pour finaliser cette section.',
      placeholder: 'COORDONNÉES À AJOUTER',
    },
    footer: {
      note: 'CONÇU AVEC INTENTION',
      backToTop: 'HAUT ↑',
    },
  },
  en: {
    metaDescription: 'Portfolio of Gabriel G. — Hardware, software, and web.',
    nav: {
      work: 'Work',
      about: 'About',
      contact: 'Contact',
      ariaLabel: 'Main navigation',
    },
    header: {
      themeToLight: 'Switch to light theme',
      themeToDark: 'Switch to dark theme',
      themeLabelLight: 'LIGHT',
      themeLabelDark: 'DARK',
      homeAria: 'Gabriel G., home',
    },
    hero: {
      eyebrow: 'PORTFOLIO / 2026',
      role: 'Hardware, software & web',
      intro: 'Technical projects and prototypes, from circuit board to web interface.',
      cta: 'Explore work',
      scrollHint: 'SCROLL',
      directoryLabel: 'DIRECTORY',
      directoryMeta: 'AVAILABLE',
      directoryItems: [
        { num: '01', label: 'FLCB', meta: 'FEATURED', href: '#project/flcb' },
        { num: '02', label: 'Work', meta: 'SELECTED', href: '#work' },
        { num: '03', label: 'About', meta: 'PROFILE', href: '#about' },
        { num: '04', label: 'Contact', meta: 'OPEN', href: '#contact' },
      ],
    },
    work: {
      eyebrow: '02 / WORK',
      title: 'Selected work',
      note: 'A selection of personal and technical projects.',
      featuredSummary:
        'Wireless decorative lighting controller — custom PCB and web interface.',
      upcomingBadge: 'TO COME',
      upcomingTitle: 'Project title',
      upcomingDesc: 'Short description to add.',
    },
    about: {
      eyebrow: '03 / PROFILE',
      title: 'About',
      lead: 'A cross-disciplinary approach connecting idea, image, and object.',
      body: 'Add a few lines about your background, your approach, and what drives your work.',
      disciplinesAria: 'Disciplines to add',
      disciplines: [
        'Add a discipline',
        'Add a discipline',
        'Add a discipline',
        'Add a discipline',
      ],
    },
    contact: {
      eyebrow: '04 / CONTACT',
      badge: 'OPEN',
      title: 'What’s next?',
      body: 'Add your email address or contact links to complete this section.',
      placeholder: 'CONTACT DETAILS TO ADD',
    },
    footer: {
      note: 'MADE WITH INTENTION',
      backToTop: 'TOP ↑',
    },
  },
}
