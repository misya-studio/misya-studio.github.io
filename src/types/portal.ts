import { Timestamp } from 'firebase/firestore';

export type PortalAppStatus = 'live' | 'beta' | 'coming_soon';

export type PortalTheme = 'sky' | 'indigo' | 'emerald' | 'amber' | 'teal' | 'rose';

export type PortalImageKey =
  | 'dasar'
  | 'english'
  | 'logic'
  | 'emotion'
  | 'reading'
  | 'iqro'
  | 'custom';

export interface PortalApp {
  id: string;
  order: number;
  slotLabel: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  ageLabel: string;
  status: PortalAppStatus;
  buttonLabel: string;
  targetUrl: string;
  openInNewTab: boolean;
  theme: PortalTheme;
  imageKey: PortalImageKey;
  customImageUrl?: string;
  isPublic: boolean;
  updatedAt?: Timestamp | null;
  updatedBy?: string;
}

export interface PortalConfig {
  heroCtaLabel: string;
  heroCtaUrl: string;
  whatsappUrl: string;
  contactEmail: string;
  instagramUrl: string;
  footerNote: string;
  updatedAt?: Timestamp | null;
  updatedBy?: string;
}
