export interface Student {
  id: string;
  name: string;
  age: number;
  municipio: string;
  dream: string;
  quote: string;
  avatar: string; // we will use elegant cosmic avatars or high-quality descriptive icons
  stemInterest: string;
}

export interface Phase {
  number: number;
  title: string;
  subtitle: string;
  description: string;
  keyActivity: string;
}

export interface SponsorTier {
  id: 'plata' | 'oro' | 'principal';
  name: string;
  priceCOP: number;
  priceNumeric: string;
  badge?: string;
  benefits: string[];
  ctaText: string;
  colorClass: string;
  btnStyle: string;
}

export interface BudgetItem {
  id: string;
  concept: string;
  costCOP: number;
  costString: string;
  tooltip: string;
}

export interface SponsorshipSubmission {
  id: string;
  companyName: string;
  contactEmail: string;
  tierId: 'plata' | 'oro' | 'principal';
  timestamp: string;
  authorized: boolean;
  notes?: string;
}
