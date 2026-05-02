export interface SaleRecord {
  invoiceId: string;
  branch: string;
  city: string;
  customer: string;
  gender: string;
  productLine: string;
  unitPrice: number;
  quantity: number;
  tax: number;
  total: number;
  date: string;
  time: string;
  payment: string;
  cogs: number;
  grossMarginPercentage: number;
  grossIncome: number;
  rating: number;
}

export type Theme = 'light' | 'dark' | 'emerald' | 'sunset' | 'natural';

export interface MarketBasketItem {
  id: string;
  productA: string;
  productB: string;
  support: number;
  confidence: number;
  lift: number;
}
