import { ServiceItem, SiteSettings } from './types';

// Replace this with your deployed Google Apps Script Web App URL
export const APPS_SCRIPT_URL = 'https://script.google.com/macros/s/YOUR_DEPLOYMENT_ID/exec';

// Google Form URL (Embedded)
export const GOOGLE_FORM_EMBED_URL = 'https://docs.google.com/forms/d/e/YOUR_FORM_ID/viewform?embedded=true';

export const DEFAULT_SETTINGS: SiteSettings = {
  brandName: 'BS POWER-TECH SOLUTIONS',
  tagline: 'Complete Electrical & Electronics Solutions – Sales • Service • AMC',
  contactEmail: 'bspowertechsolutions@gmail.com',
  contactPhone: '9853402588, 9438573719',
  whatsappNumber: '919853402588',
  address: 'Main Road, Sankarbhoji, Balangir, Po/Dist.: Balangir, Pin-767001, State: Odisha',
  googleMapUrl: 'https://maps.google.com',
  socialLinks: {
    facebook: 'https://facebook.com',
    instagram: 'https://instagram.com',
    linkedin: 'https://linkedin.com'
  }
};

export const SERVICES: ServiceItem[] = [
  {
    id: '1',
    title: 'House Wiring & Installation',
    description: 'Complete residential wiring, switchgear installation, and safety checks.',
    category: 'Electrical',
    icon: '⚡'
  },
  {
    id: '2',
    title: 'Inverter & Battery AMC',
    description: 'Regular maintenance visits to ensure your backup power never fails.',
    category: 'AMC',
    icon: '🔋'
  },
  {
    id: '3',
    title: 'CCTV Security Systems',
    description: 'Installation and repair of surveillance cameras for home and office.',
    category: 'Electronics',
    icon: '📹'
  },
  {
    id: '4',
    title: 'Industrial Panel Board',
    description: 'Design, assembly, and servicing of industrial control panels.',
    category: 'Electrical',
    icon: '🏭'
  },
  {
    id: '5',
    title: 'AC Installation & Service',
    description: 'Split and window AC mounting, gas filling, and deep cleaning.',
    category: 'Installation',
    icon: '❄️'
  },
  {
    id: '6',
    title: 'Home Automation',
    description: 'Smart switches, sensors, and voice-controlled lighting solutions.',
    category: 'Electronics',
    icon: '📱'
  }
];