export enum ComplaintStatus {
  OPEN = 'Open',
  IN_PROGRESS = 'In-Progress',
  RESOLVED = 'Resolved'
}

export interface Complaint {
  ticketId: string;
  status: ComplaintStatus;
  lastUpdated: string; // ISO String
  note?: string;
  // Admin only fields
  timestamp?: string;
  name?: string;
  mobile?: string; // Original, only if needed
  mobileHash?: string;
  address?: string;
  category?: string;
  description?: string;
  email?: string;
  rowIndex?: number; // Helper for updates
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string; // Markdown or HTML
  coverImage?: string;
  publishedAt: string;
  author: string;
  tags: string[];
}

export interface SiteSettings {
  brandName: string;
  tagline: string;
  contactEmail: string;
  contactPhone: string;
  whatsappNumber: string;
  address: string;
  googleMapUrl: string;
  socialLinks: {
    facebook?: string;
    instagram?: string;
    linkedin?: string;
    youtube?: string;
  };
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  icon: string; // Lucide icon name or emoji
  category: 'Electrical' | 'Electronics' | 'AMC' | 'Installation';
}

export interface AppsScriptResponse {
  success: boolean;
  data?: any;
  error?: string;
}