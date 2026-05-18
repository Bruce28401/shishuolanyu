
export interface Tutorial {
  id: string;
  title: string;
  category: string;
  duration: string;
  students: number;
  imageUrl: string;
  price: number | 'free';
  level: '入门' | '进阶' | '大师';
}

export interface Product {
  id: string;
  name: string;
  price: number;
  sales: string;
  imageUrl: string;
  tag?: string;
}

export enum AppTab {
  HOME = 'home',
  EXPLORE = 'explore',
  MARKET = 'market',
  PROFILE = 'profile'
}
