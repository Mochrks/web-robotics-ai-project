import {
  defend,
  facebook,
  health,
  instagram,
  linkedin,
  recover,
  respond,
  robot4,
  robot5,
  robot6,
  service,
  twitter,
} from "../assets";
import type { FooterColumn, NavLink, ProductModule, RobotService, SocialLink } from "../types";

export const navLinks: NavLink[] = [
  { id: "product", title: "Product" },
  { id: "about", title: "About" },
  { id: "services", title: "Services" },
  { id: "team", title: "Team" },
];

export const PRODUCTS: ProductModule[] = [
  {
    id: "service",
    name: "Service",
    icon: service,
    tagline: "Autonomous Customer & Facility Robotics",
    description:
      "Deploy adaptive AI service units engineered for hospitality, enterprise reception, and smart warehouse coordination with zero-downtime orchestration.",
    capabilities: [
      "Natural multi-language voice & vision interaction",
      "Dynamic path planning in high-traffic environments",
      "Fleet-wide cloud telemetry & OTA skill updates",
      "Seamless ERP, CRM, and IoT building integration",
    ],
    metrics: [
      { label: "Uptime SLA", value: "99.95%" },
      { label: "Task Efficiency", value: "+64%" },
      { label: "Response Latency", value: "<18ms" },
    ],
  },
  {
    id: "defend",
    name: "Defend",
    icon: defend,
    tagline: "Zero-Trust Cyber-Physical AI Security",
    description:
      "End-to-end encrypted neural telemetry and autonomous perimeter patrol protecting industrial robotics networks from physical and digital intrusion.",
    capabilities: [
      "Post-quantum encrypted edge-to-cloud telemetry",
      "Real-time thermal & LiDAR anomaly detection",
      "Hardware root-of-trust firmware verification",
      "Automated threat isolation & compliance logging",
    ],
    metrics: [
      { label: "Threat Detection", value: "99.98%" },
      { label: "Encryption", value: "AES-256" },
      { label: "Audit Readiness", value: "ISO 27001" },
    ],
    highlight: true,
  },
  {
    id: "health",
    name: "Health",
    icon: health,
    tagline: "Precision Clinical & Biomedical Assistance",
    description:
      "Clinical-grade robotic assistants designed for sterile logistics, diagnostic sample routing, and continuous patient-care telemetry support.",
    capabilities: [
      "UV-C autonomous sanitization & cleanroom compliance",
      "Sub-millimeter micro-actuation for lab automation",
      "HIPAA-ready anonymized clinical data pipelines",
      "24/7 predictive vitals & supply chain routing",
    ],
    metrics: [
      { label: "Precision", value: "0.02mm" },
      { label: "Sterile Grade", value: "ISO-5" },
      { label: "Error Reduction", value: "-89%" },
    ],
  },
  {
    id: "respond",
    name: "Respond",
    icon: respond,
    tagline: "Rapid Incident & Emergency Triage AI",
    description:
      "High-speed autonomous response units capable of hazardous environment inspection, emergency telemetry relay, and instant operational intervention.",
    capabilities: [
      "Multi-spectral hazard & gas leak sensing",
      "Autonomous mesh networking in offline zones",
      "Instant command-center live 3D spatial mapping",
      "Automated fail-safe shutdown coordination",
    ],
    metrics: [
      { label: "Dispatch Speed", value: "1.4 sec" },
      { label: "Range", value: "12 km" },
      { label: "Thermal Rating", value: "IP68" },
    ],
  },
  {
    id: "recover",
    name: "Recover",
    icon: recover,
    tagline: "Self-Healing Fleet Continuity & Diagnostics",
    description:
      "Predictive maintenance and autonomous state-recovery engine ensuring mission-critical robotics lines bounce back immediately from faults.",
    capabilities: [
      "Predictive actuator & battery degradation alerts",
      "Zero-touch rollback of neural inference models",
      "Automated workload redistribution across active units",
      "Digital-twin root-cause replay & diagnostics",
    ],
    metrics: [
      { label: "MTTR", value: "<45 sec" },
      { label: "Downtime Cut", value: "-78%" },
      { label: "Fleet Sync", value: "Real-time" },
    ],
  },
];

export const ROBOT_SERVICES: RobotService[] = [
  {
    id: "sentinel-x4",
    name: "Sentinel X4",
    code: "UNIT-04",
    role: "Autonomous Inspection & Precision Unit",
    image: robot4,
    alt: "Sentinel X4 autonomous AI inspection robot",
    description:
      "Engineered for continuous industrial inspection, spatial LiDAR mapping, and high-accuracy quality control across complex production floors.",
    specs: [
      { label: "Accuracy", value: "99.94%" },
      { label: "Uptime", value: "99.9%" },
      { label: "Battery Cycle", value: "18 hrs" },
    ],
    capabilities: [
      "360° solid-state LiDAR & stereo computer vision",
      "Sub-millimeter defect detection at 120 FPS",
      "Autonomous docking & rapid inductive recharge",
    ],
  },
  {
    id: "aegis-r5",
    name: "Aegis R5",
    code: "UNIT-05",
    role: "Cognitive Logistics & Security Coordinator",
    image: robot5,
    alt: "Aegis R5 cognitive logistics and AI security robot",
    description:
      "Compact, agile neural platform built for smart warehouse orchestration, encrypted data verification, and multi-agent fleet synchronization.",
    specs: [
      { label: "Latency", value: "12 ms" },
      { label: "Uptime", value: "99.95%" },
      { label: "Fleet Links", value: "256 nodes" },
    ],
    capabilities: [
      "Swarm intelligence routing & collision avoidance",
      "Encrypted edge inference with zero cloud lag",
      "Modular payload bay for rapid mission swaps",
    ],
  },
  {
    id: "nexus-v6",
    name: "Nexus V6",
    code: "UNIT-06",
    role: "Collaborative Human-AI Operations Unit",
    image: robot6,
    alt: "Nexus V6 collaborative human-AI robotic unit",
    description:
      "Our flagship collaborative AI robot featuring force-feedback dexterity, natural human-intent recognition, and enterprise-grade safety compliance.",
    specs: [
      { label: "Precision", value: "0.01 mm" },
      { label: "Uptime", value: "99.97%" },
      { label: "Compute", value: "240 TOPS" },
    ],
    capabilities: [
      "ISO/TS 15066 human-safe tactile force control",
      "Adaptive reinforcement learning from demonstrations",
      "Real-time analytics integration with Mochrks Cloud",
    ],
  },
];

export const footerLinks: FooterColumn[] = [
  {
    title: "Useful Links",
    links: [
      { name: "Overview", href: "#home", action: "scroll" },
      { name: "Secure Data AI", href: "#about", action: "scroll" },
      { name: "AI Services", href: "#services", action: "scroll" },
      { name: "Data Analysis", href: "#analytics", action: "scroll" },
      { name: "Our Products", href: "#product", action: "scroll" },
    ],
  },
  {
    title: "Community",
    links: [
      { name: "Join Community", action: "community", topic: "Robotics AI Community" },
      { name: "Watch Live Showcase", action: "video" },
      { name: "Request Custom Demo", action: "demo", topic: "Enterprise Robotics Demo" },
      { name: "Technical Support", action: "contact", topic: "Technical Support" },
      { name: "Developer Updates", href: "#team", action: "scroll" },
    ],
  },
  {
    title: "Partner",
    links: [
      { name: "Enterprise Partnerships", action: "contact", topic: "Enterprise Partnership" },
      { name: "Become a Partner", action: "demo", topic: "Partner Program" },
      { name: "Contact Sales", action: "contact", topic: "Sales Inquiry" },
    ],
  },
];

export const socialMedia: SocialLink[] = [
  {
    id: "social-media-1",
    name: "Instagram",
    icon: instagram,
    link: "https://www.instagram.com/",
  },
  {
    id: "social-media-2",
    name: "Facebook",
    icon: facebook,
    link: "https://www.facebook.com/",
  },
  {
    id: "social-media-3",
    name: "Twitter",
    icon: twitter,
    link: "https://twitter.com/",
  },
  {
    id: "social-media-4",
    name: "LinkedIn",
    icon: linkedin,
    link: "https://www.linkedin.com/",
  },
];
