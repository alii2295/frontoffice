export interface Operator {
    idOperateur: number;
    operateurName: string;
    logoOperator: string;
    forfaitInternetIds: number[];
    forfaitMobileIds: number[];
    urlDuSite: string;
  }

  export interface Offer {
    id: string;
    operator: string;
    category: 'mobile' | 'internet' | 'energy';
    title: string;
    price: number;
    features: {
        name: string;
        value: string;
        highlight?: boolean;
    }[];
    promotion?: {
        text: string;
        endDate: string;
    };
    rating: number;
    link: string;
}

export interface ComparisonCategory {
    id: 'mobile' | 'internet' | 'energy';
    title: string;
    description: string;
    filters: {
        id: string;
        label: string;
        type: 'checkbox' | 'range' | 'select';
        options?: { value: string; label: string }[];
        min?: number;
        max?: number;
    }[];
}

export interface BlogPost {
    title: string;
    date: string;
    excerpt: string;
    category: 'mobile' | 'internet' | 'energy' | 'conseil';
    readTime: string;
    link: string;
}