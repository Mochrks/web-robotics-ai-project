export interface NavLink {
  id: string;
  title: string;
}

export interface MetricItem {
  label: string;
  value: string;
}

export interface ProductModule {
  id: string;
  name: string;
  icon: string;
  tagline: string;
  description: string;
  capabilities: string[];
  metrics: MetricItem[];
  highlight?: boolean;
}

export interface RobotService {
  id: string;
  name: string;
  code: string;
  role: string;
  image: string;
  alt: string;
  description: string;
  specs: MetricItem[];
  capabilities: string[];
}

export type ContactModalMode = "contact" | "community" | "demo";

export interface ContactSubmission {
  id: string;
  mode: ContactModalMode;
  fullName: string;
  email: string;
  organization: string;
  topic: string;
  message: string;
  createdAt: string;
}

export interface FooterLinkItem {
  name: string;
  href?: string;
  action?: "scroll" | "contact" | "community" | "demo" | "video";
  topic?: string;
}

export interface FooterColumn {
  title: string;
  links: FooterLinkItem[];
}

export interface SocialLink {
  id: string;
  name: string;
  icon: string;
  link: string;
}

export interface ToastState {
  visible: boolean;
  message: string;
  type: "success" | "info" | "error";
}
