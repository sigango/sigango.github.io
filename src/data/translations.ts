export type Language = 'en' | 'de';

export interface Translations {
  // Navigation
  nav: {
    about: string;
    education: string;
    experience: string;
    projects: string;
    research: string;
    skills: string;
    aiLab: string;
    christmas: string;
    contact: string;
  };
  // Hero
  hero: {
    greeting: string;
    summary: string;
    viewProjects: string;
    viewResearch: string;
    contactMe: string;
    downloadCV: string;
  };
  // About
  about: {
    title: string;
    subtitle: string;
    focusLabel: string;
    missionLabel: string;
  };
  // Education
  education: {
    title: string;
    subtitle: string;
  };
  // Academic Engagement
  academicEngagement: {
    title: string;
    subtitle: string;
  };
  // Experience
  experience: {
    title: string;
    subtitle: string;
  };
  // Projects
  projects: {
    title: string;
    subtitle: string;
    all: string;
    details: string;
    problem: string;
    approach: string;
    outcome: string;
    techStack: string;
    categories: string;
    github: string;
    liveDemo: string;
  };
  // Research
  research: {
    title: string;
    subtitle: string;
    themesTitle: string;
    themesSubtitle: string;
    publicationTitle: string;
    readPaper: string;
    viewCode: string;
    googleScholar: string;
    underReview: string;
  };
  // Skills
  skills: {
    title: string;
    subtitle: string;
  };
  // Process
  process: {
    title: string;
    subtitle: string;
  };
  // AI Lab
  aiLab: {
    title: string;
    subtitle: string;
    tabs: {
      pipeline: string;
      research: string;
      insight: string;
    };
  };
  // Blog
  blog: {
    title: string;
    subtitle: string;
    comingSoon: string;
    comingSoonDescription: string;
    draft: string;
  };
  // Contact
  contact: {
    title: string;
    subtitle: string;
    name: string;
    email: string;
    message: string;
    namePlaceholder: string;
    emailPlaceholder: string;
    messagePlaceholder: string;
    send: string;
  };
  // Footer
  footer: {
    rights: string;
  };
  // Common
  common: {
    learnMore: string;
  };
  // CV Pipeline
  cvPipeline: {
    title: string;
    subtitle: string;
  };
  // Research Ideas
  researchIdeas: {
    title: string;
    subtitle: string;
    generate: string;
    generating: string;
  };
  // Model Insight
  modelInsight: {
    title: string;
    subtitle: string;
  };
  // HR / Executive View
  hrView: {
    badge: string;
    switchTitle: string;
    switchDesc: string;
    switchToInteractive: string;
    switchToHR: string;
    downloadCV: string;
    copyEmail: string;
    copied: string;
    print: string;
    executiveSummary: string;
    educationTitle: string;
    academicEngagementTitle: string;
    experienceTitle: string;
    researchProjectsTitle: string;
    publicationsTitle: string;
    skillsTitle: string;
    contactTitle: string;
    statusBadge: string;
    quickStats: {
      currentRole: string;
      degree: string;
      publications: string;
      focus: string;
    };
  };
}

// ——————————————————————————————————————————————————————————
// ENGLISH TEXT
// ——————————————————————————————————————————————————————————
const en: Translations = {
  nav: {
    about: 'About',
    education: 'Education',
    experience: 'Experience',
    projects: 'Projects',
    research: 'Research',
    skills: 'Skills',
    aiLab: 'AI Lab',
    christmas: 'Christmas',
    contact: 'Contact',
  },
  hero: {
    greeting: "Hello, I'm",
    summary:
      'I work on trustworthy computer vision and ask when the evidence a model shows is the evidence it used. I test explanation methods on object detectors and chest X-rays, and study how label noise shapes predicted uncertainty.',
    viewProjects: 'View Research & Projects',
    viewResearch: 'Research Focus',
    contactMe: 'Contact Me',
    downloadCV: 'Download Resume',
  },
  about: {
    title: 'Research Profile',
    subtitle: 'Trustworthy computer vision: explanations, evidence, and uncertainty',
    focusLabel: 'Core Research Areas',
    missionLabel: 'Guiding Idea',
  },
  education: {
    title: 'Education',
    subtitle: 'Studies in Germany and Vietnam',
  },
  academicEngagement: {
    title: 'Academic Engagement & Selected Programs',
    subtitle: 'Research networks, university representation, and research schools',
  },
  experience: {
    title: 'Experience',
    subtitle: 'Research positions and professional experience',
  },
  projects: {
    title: 'Research Projects',
    subtitle: 'Ongoing research and earlier projects',
    all: 'All',
    details: 'Details',
    problem: 'Problem Statement',
    approach: 'Methodology & Architecture',
    outcome: 'Results & Status',
    techStack: 'Tech Stack',
    categories: 'Categories',
    github: 'GitHub',
    liveDemo: 'Paper / Project Link',
  },
  research: {
    title: 'Research Themes & Publications',
    subtitle: 'Explainability, uncertainty, and physics-informed models',
    themesTitle: 'Research Themes',
    themesSubtitle: 'Current directions',
    publicationTitle: 'Peer-Reviewed Publications',
    readPaper: 'Read on Springer',
    viewCode: 'Code on GitHub',
    googleScholar: 'Google Scholar Profile',
    underReview: 'Manuscripts under Review',
  },
  skills: {
    title: 'Technical Skills & Toolkit',
    subtitle: 'Research areas, frameworks, and tools',
  },
  process: {
    title: 'Research & Engineering Pipeline',
    subtitle: 'Rigorous methodology from theoretical formulation to verifiable deployment',
  },
  aiLab: {
    title: 'Interactive 3D AI & Vision Lab',
    subtitle: 'Interactive 3D convolutional neural network, inference pipeline, and explainability exploration',
    tabs: {
      pipeline: 'CV Pipeline & 3D CNN',
      research: 'Research Directions',
      insight: 'Model Insight (XAI)',
    },
  },
  blog: {
    title: 'Research Notes & Writing',
    subtitle: 'Drafts, technical explorations, and thoughts on AI systems',
    comingSoon: 'Coming Soon',
    comingSoonDescription: 'Currently drafting technical deep-dives into explainable AI, robust vision models, and engineering infrastructure. Check back shortly.',
    draft: 'Draft in Progress',
  },
  contact: {
    title: 'Get in Touch',
    subtitle: "Let's discuss AI research, computer vision collaborations, or opportunities",
    name: 'Name',
    email: 'Email',
    message: 'Message',
    namePlaceholder: 'Your name',
    emailPlaceholder: 'your.email@example.com',
    messagePlaceholder: 'Tell me about your team, research idea, or opportunity...',
    send: 'Send Message',
  },
  footer: {
    rights: 'All rights reserved.',
  },
  common: {
    learnMore: 'Learn More',
  },
  cvPipeline: {
    title: 'Computer Vision Inference Pipeline',
    subtitle: 'Explore the internal layers, activations, and XAI verification of modern visual recognition',
  },
  researchIdeas: {
    title: 'AI Research Direction Explorer',
    subtitle: 'Explore curated forward-looking problems in explainability, robustness, and multimodal perception',
    generate: 'Generate Directions',
    generating: 'Synthesizing...',
  },
  modelInsight: {
    title: 'Model Insight & XAI Verification',
    subtitle: 'Compare Saliency Maps, Grad-CAM, and feature activations with live neural scanning',
  },
  hrView: {
    badge: 'HR / Recruiter Executive Mode',
    switchTitle: 'Streamlined Executive View',
    switchDesc: 'Fast, clean, high-density view tailored for hiring managers and recruiters without 3D animation overhead.',
    switchToInteractive: 'Switch to 3D Interactive Lab',
    switchToHR: 'HR / Executive View',
    downloadCV: 'Download Resume (PDF)',
    copyEmail: 'Copy Email',
    copied: 'Email Copied!',
    print: 'Print / Save PDF',
    executiveSummary: 'Research Profile',
    educationTitle: 'Education',
    academicEngagementTitle: 'Academic Engagement & Selected Programs',
    experienceTitle: 'Professional & Research Experience',
    researchProjectsTitle: 'Ongoing Research Projects',
    publicationsTitle: 'Peer-Reviewed Publications',
    skillsTitle: 'Technical Toolkit & Competencies',
    contactTitle: 'Direct Contact Information',
    statusBadge: 'Open for research & engineering collaborations',
    quickStats: {
      currentRole: 'M.Sc. AI/ML @ TU Darmstadt & RA @ Fraunhofer SIT',
      degree: 'M.Sc. Artificial Intelligence & Machine Learning',
      publications: 'Discover AI (2025), Findings of AAMAS 2027',
      focus: 'Explainable AI, Computer Vision, Object Detection',
    },
  },
};

// ——————————————————————————————————————————————————————————
// GERMAN TEXT
// ——————————————————————————————————————————————————————————
const de: Translations = {
  nav: {
    about: 'Über mich',
    education: 'Ausbildung',
    experience: 'Erfahrung',
    projects: 'Projekte',
    research: 'Forschung',
    skills: 'Kompetenzen',
    aiLab: 'KI-Labor',
    christmas: 'Weihnachten',
    contact: 'Kontakt',
  },
  hero: {
    greeting: 'Hallo, ich bin',
    summary:
      'Ich arbeite an vertrauenswürdiger Computer Vision und frage, wann die Evidenz, die ein Modell zeigt, auch die ist, die es genutzt hat. Ich prüfe Erklärungsmethoden an Objektdetektoren und Röntgenaufnahmen des Thorax und untersuche, wie Label-Rauschen die vorhergesagte Unsicherheit beeinflusst.',
    viewProjects: 'Forschung & Projekte ansehen',
    viewResearch: 'Forschungsschwerpunkte',
    contactMe: 'Kontakt',
    downloadCV: 'Lebenslauf herunterladen',
  },
  about: {
    title: 'Forschungsprofil',
    subtitle: 'Vertrauenswürdige Computer Vision: Erklärungen, Evidenz und Unsicherheit',
    focusLabel: 'Zentrale Forschungsgebiete',
    missionLabel: 'Leitgedanke',
  },
  education: {
    title: 'Akademische Ausbildung',
    subtitle: 'Studium in Deutschland und Vietnam',
  },
  academicEngagement: {
    title: 'Akademisches Engagement & ausgewählte Programme',
    subtitle: 'Forschungsnetzwerke, Hochschulvertretung und Research Schools',
  },
  experience: {
    title: 'Erfahrung',
    subtitle: 'Forschungstätigkeiten und Berufserfahrung',
  },
  projects: {
    title: 'Forschungsprojekte',
    subtitle: 'Laufende Forschung und frühere Projekte',
    all: 'Alle',
    details: 'Details',
    problem: 'Problemstellung',
    approach: 'Methodik & Architektur',
    outcome: 'Ergebnisse & Stand',
    techStack: 'Technologien',
    categories: 'Kategorien',
    github: 'GitHub',
    liveDemo: 'Publikation / Projektlink',
  },
  research: {
    title: 'Forschungsschwerpunkte & Publikationen',
    subtitle: 'Erklärbarkeit, Unsicherheit und physik-informierte Modelle',
    themesTitle: 'Forschungsthemen',
    themesSubtitle: 'Aktuelle Richtungen',
    publicationTitle: 'Peer-Reviewed Publikationen',
    readPaper: 'Bei Springer lesen',
    viewCode: 'Code auf GitHub',
    googleScholar: 'Google Scholar Profil',
    underReview: 'Manuskripte im Begutachtungsverfahren',
  },
  skills: {
    title: 'Kompetenzen & Technologien',
    subtitle: 'Forschungsgebiete, Frameworks und Werkzeuge',
  },
  process: {
    title: 'Forschungs- & Entwicklungsprozess',
    subtitle: 'Rigorose Methodik von der theoretischen Modellierung bis zum produktiven Einsatz',
  },
  aiLab: {
    title: 'Interaktives 3D-KI-Labor',
    subtitle: 'Interaktives 3D-CNN, Inferenz-Pipeline und Erklärbarkeits-Visualisierungen',
    tabs: {
      pipeline: 'CV-Pipeline & 3D-CNN',
      research: 'Forschungsrichtungen',
      insight: 'Modellanalyse (XAI)',
    },
  },
  blog: {
    title: 'Forschungsnotizen',
    subtitle: 'Entwürfe, technische Untersuchungen und Gedanken zu KI-Systemen',
    comingSoon: 'Demnächst verfügbar',
    comingSoonDescription: 'Derzeit entwerfe ich technische Deep-Dives zu erklärbarer KI, robusten Vision-Modellen und Software-Infrastruktur. Schauen Sie bald wieder vorbei.',
    draft: 'Entwurf in Bearbeitung',
  },
  contact: {
    title: 'Kontakt aufnehmen',
    subtitle: 'Lassen Sie uns über KI-Forschung, Computer-Vision-Projekte oder Möglichkeiten sprechen',
    name: 'Name',
    email: 'E-Mail',
    message: 'Nachricht',
    namePlaceholder: 'Ihr Name',
    emailPlaceholder: 'ihre.email@beispiel.de',
    messagePlaceholder: 'Erzählen Sie mir von Ihrem Team, Ihrer Forschungsidee oder Gelegenheit...',
    send: 'Nachricht senden',
  },
  footer: {
    rights: 'Alle Rechte vorbehalten.',
  },
  common: {
    learnMore: 'Mehr erfahren',
  },
  cvPipeline: {
    title: 'Computer-Vision-Inferenz-Pipeline',
    subtitle: 'Erkunden Sie Schichten, Aktivierungen und XAI-Verifikation moderner Bildverarbeitung',
  },
  researchIdeas: {
    title: 'KI-Forschungsrichtungen-Explorer',
    subtitle: 'Zukunftsweisende Fragestellungen in Erklärbarkeit, Robustheit und multimodaler Wahrnehmung',
    generate: 'Richtungen generieren',
    generating: 'Wird synthetisiert...',
  },
  modelInsight: {
    title: 'Modellanalyse & XAI-Verifikation',
    subtitle: 'Vergleichen Sie Saliency Maps, Grad-CAM und Aktivierungen mit Live-Neuronalem Scan',
  },
  hrView: {
    badge: 'HR / Recruiter Kompaktmodus',
    switchTitle: 'Optimierte Kompaktansicht',
    switchDesc: 'Schnelle, übersichtliche Darstellung speziell für Recruiter und Hiring Manager ohne 3D-Grafiken.',
    switchToInteractive: 'Zum interaktiven 3D-Labor wechseln',
    switchToHR: 'HR / Kompaktansicht',
    downloadCV: 'Lebenslauf (PDF) herunterladen',
    copyEmail: 'E-Mail kopieren',
    copied: 'E-Mail kopiert!',
    print: 'Drucken / PDF speichern',
    executiveSummary: 'Forschungsprofil',
    educationTitle: 'Akademische Ausbildung',
    academicEngagementTitle: 'Akademisches Engagement & ausgewählte Programme',
    experienceTitle: 'Berufs- & Forschungserfahrung',
    researchProjectsTitle: 'Laufende Forschungsprojekte',
    publicationsTitle: 'Peer-Reviewed Publikationen',
    skillsTitle: 'Technisches Profil & Kernkompetenzen',
    contactTitle: 'Direkter Kontakt',
    statusBadge: 'Offen für Forschungs- und Industrie-Kollaborationen',
    quickStats: {
      currentRole: 'M.Sc. AI/ML @ TU Darmstadt & HiWi @ Fraunhofer SIT',
      degree: 'M.Sc. Artificial Intelligence & Machine Learning',
      publications: 'Discover AI (2025), Findings of AAMAS 2027',
      focus: 'Erklärbare KI, Computer Vision, Objekterkennung',
    },
  },
};

export const translations: Record<Language, Translations> = { en, de };
