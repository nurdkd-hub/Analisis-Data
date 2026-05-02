import { MarketBasketItem, SaleRecord } from './types';

export const PRODUCT_LINES = [
  'Fashion accessories',
  'Food and beverages',
  'Electronic accessories',
  'Home and lifestyle',
  'Sports and travel',
  'Health and beauty'
];

export const MONTHS = [
  'January', 'February', 'March'
];

export const DATA: SaleRecord[] = [
  {
    invoiceId: '796-12-2',
    branch: 'C',
    city: 'Naypyitaw',
    customer: 'Normal',
    gender: 'Female',
    productLine: 'Fashion accessories',
    unitPrice: 62.12,
    quantity: 10,
    tax: 31.06,
    total: 652.26,
    date: '11/02/2019',
    time: '16:19',
    payment: 'Cash',
    cogs: 621.2,
    grossMarginPercentage: 4.76,
    grossIncome: 31.06,
    rating: 5.9
  },
  {
    invoiceId: '510-95-5',
    branch: 'A',
    city: 'Yangon',
    customer: 'Normal',
    gender: 'Female',
    productLine: 'Food and beverages',
    unitPrice: 48.52,
    quantity: 3,
    tax: 7.278,
    total: 152.838,
    date: '05/03/2019',
    time: '18:17',
    payment: 'Ewallet',
    cogs: 145.56,
    grossMarginPercentage: 4.76,
    grossIncome: 7.278,
    rating: 4.0
  },
  {
    invoiceId: '841-35-6',
    branch: 'C',
    city: 'Naypyitaw',
    customer: 'Normal',
    gender: 'Male',
    productLine: 'Electronic accessories',
    unitPrice: 75.91,
    quantity: 6,
    tax: 22.773,
    total: 478.233,
    date: '09/01/2019',
    time: '18:21',
    payment: 'Cash',
    cogs: 455.46,
    grossMarginPercentage: 4.76,
    grossIncome: 22.773,
    rating: 8.7
  },
  {
    invoiceId: '287-21-9',
    branch: 'A',
    city: 'Yangon',
    customer: 'Member',
    gender: 'Male',
    productLine: 'Home and lifestyle',
    unitPrice: 74.67,
    quantity: 9,
    tax: 33.6015,
    total: 705.6315,
    date: '22/01/2019',
    time: '10:55',
    payment: 'Ewallet',
    cogs: 672.03,
    grossMarginPercentage: 4.76,
    grossIncome: 33.6015,
    rating: 9.4
  },
  {
    invoiceId: '732-94-0',
    branch: 'C',
    city: 'Naypyitaw',
    customer: 'Normal',
    gender: 'Male',
    productLine: 'Food and beverages',
    unitPrice: 41.65,
    quantity: 10,
    tax: 20.825,
    total: 437.325,
    date: '13/01/2019',
    time: '17:04',
    payment: 'Ewallet',
    cogs: 416.5,
    grossMarginPercentage: 4.76,
    grossIncome: 20.825,
    rating: 5.4
  },
  {
    invoiceId: '263-10-3',
    branch: 'C',
    city: 'Naypyitaw',
    customer: 'Member',
    gender: 'Male',
    productLine: 'Fashion accessories',
    unitPrice: 49.04,
    quantity: 9,
    tax: 22.068,
    total: 463.428,
    date: '09/01/2019',
    time: '14:20',
    payment: 'Credit card',
    cogs: 441.36,
    grossMarginPercentage: 4.76,
    grossIncome: 22.068,
    rating: 8.6
  },
  {
    invoiceId: '381-20-0',
    branch: 'A',
    city: 'Yangon',
    customer: 'Member',
    gender: 'Female',
    productLine: 'Fashion accessories',
    unitPrice: 20.01,
    quantity: 9,
    tax: 9.0045,
    total: 189.0945,
    date: '12/01/2019',
    time: '15:48',
    payment: 'Credit card',
    cogs: 180.09,
    grossMarginPercentage: 4.76,
    grossIncome: 9.0045,
    rating: 5.7
  },
  {
    invoiceId: '829-49-1',
    branch: 'C',
    city: 'Naypyitaw',
    customer: 'Normal',
    gender: 'Female',
    productLine: 'Food and beverages',
    unitPrice: 78.31,
    quantity: 10,
    tax: 39.155,
    total: 822.255,
    date: '05/03/2019',
    time: '16:24',
    payment: 'Credit card',
    cogs: 783.1,
    grossMarginPercentage: 4.76,
    grossIncome: 39.155,
    rating: 6.6
  },
  {
    invoiceId: '756-01-7',
    branch: 'C',
    city: 'Naypyitaw',
    customer: 'Member',
    gender: 'Female',
    productLine: 'Health and beauty',
    unitPrice: 20.38,
    quantity: 5,
    tax: 5.095,
    total: 106.995,
    date: '22/01/2019',
    time: '18:56',
    payment: 'Cash',
    cogs: 101.9,
    grossMarginPercentage: 4.76,
    grossIncome: 5.095,
    rating: 6.0
  },
  {
    invoiceId: '870-72-4',
    branch: 'C',
    city: 'Naypyitaw',
    customer: 'Normal',
    gender: 'Female',
    productLine: 'Food and beverages',
    unitPrice: 99.19,
    quantity: 6,
    tax: 29.757,
    total: 624.897,
    date: '21/01/2019',
    time: '14:42',
    payment: 'Ewallet',
    cogs: 595.14,
    grossMarginPercentage: 4.76,
    grossIncome: 29.757,
    rating: 5.5
  },
  {
    invoiceId: '847-38-7',
    branch: 'B',
    city: 'Mandalay',
    customer: 'Normal',
    gender: 'Male',
    productLine: 'Food and beverages',
    unitPrice: 96.68,
    quantity: 3,
    tax: 14.502,
    total: 304.542,
    date: '26/01/2019',
    time: '19:56',
    payment: 'Ewallet',
    cogs: 290.04,
    grossMarginPercentage: 4.76,
    grossIncome: 14.502,
    rating: 6.4
  }
];

// Add more random data to flesh it out
for (let i = 0; i < 50; i++) {
  const pl = PRODUCT_LINES[Math.floor(Math.random() * PRODUCT_LINES.length)];
  const up = 10 + Math.random() * 90;
  const q = 1 + Math.floor(Math.random() * 10);
  const tax = (up * q) * 0.05;
  const month = 1 + Math.floor(Math.random() * 3);
  const day = 1 + Math.floor(Math.random() * 28);
  
  DATA.push({
    invoiceId: `RAND-${i}`,
    branch: ['A', 'B', 'C'][Math.floor(Math.random() * 3)],
    city: ['Yangon', 'Mandalay', 'Naypyitaw'][Math.floor(Math.random() * 3)],
    customer: ['Normal', 'Member'][Math.floor(Math.random() * 2)],
    gender: ['Male', 'Female'][Math.floor(Math.random() * 2)],
    productLine: pl,
    unitPrice: Number(up.toFixed(2)),
    quantity: q,
    tax: Number(tax.toFixed(2)),
    total: Number((up * q + tax).toFixed(2)),
    date: `0${month}/${day < 10 ? '0' + day : day}/2019`,
    time: '12:00',
    payment: ['Cash', 'Ewallet', 'Credit card'][Math.floor(Math.random() * 3)],
    cogs: Number((up * q).toFixed(2)),
    grossMarginPercentage: 4.76,
    grossIncome: Number(tax.toFixed(2)),
    rating: Number((4 + Math.random() * 6).toFixed(1))
  });
}

export const MARKET_BASKET_DATA: MarketBasketItem[] = [
  { id: '1', productA: 'Fashion accessories', productB: 'Food and beverages', support: 0.15, confidence: 0.65, lift: 1.2 },
  { id: '2', productA: 'Electronic accessories', productB: 'Health and beauty', support: 0.12, confidence: 0.58, lift: 1.4 },
  { id: '3', productA: 'Home and lifestyle', productB: 'Sports and travel', support: 0.10, confidence: 0.52, lift: 1.1 },
  { id: '4', productA: 'Food and beverages', productB: 'Electronic accessories', support: 0.18, confidence: 0.72, lift: 1.5 },
];
