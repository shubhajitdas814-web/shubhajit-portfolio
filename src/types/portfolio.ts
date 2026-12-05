export interface NavItem {
  label: string;
  href: string;
  id: string;
}

export interface ProfileData {
  fullName: string;
  logoText: string;
  title: string;
  course: string;
  currentYear: string;
  university: string;
  expectedGraduation: string;
  location: string;
  tagline: string;
  heroGreeting: string;
  heroIntro: string;
  avatarPath: string;
  avatarAlt: string;
  aboutHeading: string;
  aboutParagraphs: string[];
  aboutHighlights: {
    label: string;
    value: string;
    icon: string;
  }[];
}

export interface EducationItem {
  id: string;
  institution: string;
  degree: string;
  currentYear: string;
  expectedGraduation: string;
  location: string;
  status: string;
}

export interface SkillItem {
  name: string;
  iconKey: 'c' | 'python' | 'html' | 'css' | 'sql' | string;
  note: string;
}

export interface SkillCategory {
  category: string;
  description: string;
  items: SkillItem[];
}

export interface ProjectPreviewStep {
  step: number;
  label: string;
  output: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle?: string;
  role: string;
  collaborationNote: string;
  description: string;
  techStack: string[];
  features: string[];
  githubUrl: string;
  liveDemoUrl?: string | null;
  previewSample?: {
    rawInput: string;
    generatedSku: string;
    steps: ProjectPreviewStep[];
  };
}

export interface AchievementItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  description?: string;
  credentialUrl?: string;
}

export interface SocialLinks {
  github: string;
  linkedin: string;
  email: string;
}

export interface ContactData {
  heading: string;
  intro: string;
  formServiceConfigured: boolean;
  formEndpoint: string;
  setupNote: string;
}

export interface PortfolioData {
  navigation: NavItem[];
  footerNavigation: NavItem[];
  profile: ProfileData;
  education: {
    heading: string;
    items: EducationItem[];
  };
  skills: {
    heading: string;
    subtitle: string;
    categories: SkillCategory[];
  };
  projects: {
    heading: string;
    subtitle: string;
    items: ProjectItem[];
  };
  achievements: {
    heading: string;
    emptyMessage: string;
    items: AchievementItem[];
  };
  social: SocialLinks;
  contact: ContactData;
  footer: {
    copyright: string;
  };
}
