export interface Dictionary {
  meta?: {
    title: string;
    description: string;
  };
  nav: {
    home: string;
    about: string;
    skills: string;
    projects: string;
    experience: string;
    education: string;
    contact: string;
    openMenu: string;
    closeMenu: string;
    toggleTheme: string;
    switchLanguage: string;
    skipToContent: string;
  };
  footer: {
    rights: string;
    cta: string;
    credits: string;
    backToTop: string;
    copyEmail: string;
    emailCopied: string;
    copyError: string;
  };
  hero: {
    available: string;
    greeting: string;
    titlePre: string;
    titleAccent: string;
    titlePost: string;
    description: string;
    primaryButton: string;
    secondaryButton: string;
    experienceYears: string;
    location: string;
  };
  about: {
    title: string;
    content: string;
    currentlyLabel: string;
    currently: string;
  };
  skills: {
    title: string;
  };
  projects: {
    title: string;
    viewCode: string;
    viewLive: string;
    allCategory: string;
    categories: {
      fullStack: string;
      frontend: string;
      backend: string;
    };
    statuses: {
      inProduction: string;
      inDevelopment: string;
      archived: string;
    };
    searchPlaceholder: string;
    counter: string;
    emptyMessage: string;
  };
  experience: {
    title: string;
  };
  education: {
    title: string;
    label: string;
    hours: string;
    viewCertificate: string;
  };
  contact: {
    title: string;
    subtitle: string;
    name: string;
    email: string;
    message: string;
    website: string;
    send: string;
    sending: string;
    success: string;
    error: string;
    rateLimitError: string;
    copyEmail: string;
    emailCopied: string;
    copyError: string;
    sendEmail: string;
    sendMessage: string;
    whatsappAria: string;
    whatsappMessage: string;
    errors: {
      nameLength: string;
      emailInvalid: string;
      messageLength: string;
    };
  };
}
