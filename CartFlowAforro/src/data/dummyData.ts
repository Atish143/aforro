import { Product, Coupon, Address } from '../types';

export const DUMMY_PRODUCTS: Product[] = [
  {
    id: 'p1',
    name: 'Dairy Milk Silk Chocolate Bar',
    brand: 'Cadbury',
    imageUrl: 'https://placehold.co/120x120/6B3FA0/FFFFFF/png?text=Silk',
    price: 444,
    originalPrice: 560,
    discountPercent: 52,
    weight: '54 g',
    inStock: true,
    description:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
    options: [
      { id: 'o1', label: '1 x 54g', price: 444, originalPrice: 560 },
      { id: 'o2', label: '3 x 54g', price: 1200, originalPrice: 1680 },
    ],
  },
  {
    id: 'p2',
    name: 'Gold Premium Assam Tea Rich Taste & Irresistible',
    brand: 'Tata Tea',
    imageUrl: 'https://placehold.co/120x120/E65100/FFFFFF/png?text=Tea',
    price: 444,
    originalPrice: 500,
    discountPercent: 52,
    weight: '3 x 1kg',
    inStock: true,
    options: [
      { id: 'o1', label: '1 x 1kg', price: 199, originalPrice: 240 },
      { id: 'o2', label: '3 x 1kg', price: 444, originalPrice: 500 },
    ],
  },
  {
    id: 'p3',
    name: 'SKYR Icelandic Style Protein Yogurt',
    brand: 'Tata Tea',
    imageUrl: 'https://placehold.co/120x120/1565C0/FFFFFF/png?text=SKYR',
    price: 444,
    originalPrice: 560,
    discountPercent: 52,
    weight: '400 g',
    inStock: true,
    options: [
      { id: 'o1', label: '400g', price: 444, originalPrice: 560 },
      { id: 'o2', label: '800g', price: 799, originalPrice: 1000 },
    ],
  },
  {
    id: 'p4',
    name: 'Organic Himalayan Apple',
    brand: 'Fresho',
    imageUrl: 'https://placehold.co/120x120/C62828/FFFFFF/png?text=Apple',
    price: 199,
    originalPrice: 280,
    discountPercent: 29,
    weight: '1 kg',
    inStock: true,
  },
  {
    id: 'p5',
    name: 'Amul Butter Unsalted',
    brand: 'Amul',
    imageUrl: 'https://placehold.co/120x120/FFC107/000000/png?text=Amul',
    price: 58,
    originalPrice: 75,
    discountPercent: 23,
    weight: '100 g',
    inStock: true,
  },
  {
    id: 'p6',
    name: 'Fortune Sunflower Oil',
    brand: 'Fortune',
    imageUrl: 'https://placehold.co/120x120/43A047/FFFFFF/png?text=Oil',
    price: 135,
    originalPrice: 175,
    discountPercent: 23,
    weight: '1 L',
    inStock: false,
  },
];

export const DUMMY_COUPONS: Coupon[] = [
  {
    id: 'c1',
    code: 'ABCDEFGHI',
    discountAmount: 250,
    minOrderAmount: 200,
    description: 'Upto ₹250 on orders above ₹200',
    isApplied: false,
  },
  {
    id: 'c2',
    code: 'ABCDEFGHI',
    discountAmount: 100,
    minOrderAmount: 500,
    description: 'Upto ₹100 on orders above ₹500',
    isApplied: false,
  },
  {
    id: 'c3',
    code: 'ABCDEFGHI',
    discountAmount: 75,
    minOrderAmount: 1000,
    description: 'Upto ₹75 on orders above ₹1000',
    isApplied: false,
  },
];

export const DUMMY_ADDRESS: Address = {
  id: 'a1',
  label: 'Home',
  plotNo: 'Plot no. 10, Khasra no. 873',
  locality: 'Rawli Mehd...',
  city: 'Delhi',
  isServiceable: true,
  deliveryType: 'instant',
  estimatedMinutes: '30-60',
};

export const SIMILAR_PRODUCTS: Product[] = [
  DUMMY_PRODUCTS[1],
  DUMMY_PRODUCTS[2],
  DUMMY_PRODUCTS[3],
];

export const FORGET_PRODUCTS: Product[] = [
  DUMMY_PRODUCTS[1],
  DUMMY_PRODUCTS[2],
  DUMMY_PRODUCTS[3],
];

export const INITIAL_CART_ITEMS = [
  { product: DUMMY_PRODUCTS[1], quantity: 1, selectedOptionId: 'o2' },
  { product: DUMMY_PRODUCTS[2], quantity: 1, selectedOptionId: 'o1' },
  { product: DUMMY_PRODUCTS[3], quantity: 1 },
];