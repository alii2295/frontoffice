export interface Offer {
  id: string;
  operator: string;
  provider: string;
  title: string;
  description: string;
  price: number;
  discount?: number;
  features: string[];
  internetSpeed?: number;
  mobileData?: number;
  energyType?: 'electricity' | 'gas' | 'dual';
  contractLength: number;
  logoUrl: string;
  category: 'internet' | 'mobile' | 'energy';
}