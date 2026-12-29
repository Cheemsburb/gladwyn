export interface MonographLink {
  label: string;
  href: string;
}

export interface MonographStat {
  label: string;
  value: string;
  percent: number;
  detail: string;
}

export interface ChallengeItem {
  title: string;
  detail: string;
}

export interface ChallengeGroup {
  group: string;
  items: ChallengeItem[];
}

export type MonographDepth = "feature" | "standard" | "compact";

export type MonographStatus = "in-development" | "shipped";

export interface Monograph {
  figure: string;
  title: string;
  period: string;
  domain: string;
  role: string;
  depth: MonographDepth;
  status?: MonographStatus;
  statusNote?: string;
  summary: string;
  points: string[];
  stack: string[];
  links?: MonographLink[];
  stat?: MonographStat;
  challenges?: ChallengeGroup[];
}

export interface ProjectImage {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
}

export interface ProjectCard {
  title: string;
  tags: string[];
  summary: string;
  stack: string[];
  href?: string;
  liveUrl?: string;
  images?: ProjectImage[];
  links?: MonographLink[];
}

export interface ProjectYear {
  label: string;
  projects: ProjectCard[];
}

export interface PipelineStage {
  label: string;
  detail: string;
}

export interface Experience {
  role: string;
  organization: string;
  program: string;
  period: string;
  duration: string;
  description: string[];
  stack: string[];
  months: string[];
  image: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
}

export interface ContourMeta {
  label: string;
  detail: string;
}

export interface CredentialEntry {
  title: string;
  institution?: string;
  details: string[];
  meta: string;
}

export interface CredentialGroup {
  heading: string;
  entries: CredentialEntry[];
}

export interface Certificate {
  title: string;
  issuer: string;
  file: string;
}

export interface CertificateIssuer {
  issuer: string;
  certificates: Certificate[];
}
