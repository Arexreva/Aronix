
export interface MenuItem {
  name: string;
  description: string;
  price?: string;
  exclusiveTo?: 'Alpharetta' | 'Johns Creek';
  isVegetarian?: boolean;
}

export interface MenuCategory {
  title: string;
  items: MenuItem[];
}

export interface LocationInfo {
  name: string;
  address: string;
  phone: string;
  hours: {
    mon: string;
    tueFri: string;
    satSun: string;
  };
  description: string;
}

export interface Testimonial {
  author: string;
  content: string;
  source: string;
}
