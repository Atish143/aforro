import {
  DUMMY_PRODUCTS,
  DUMMY_COUPONS,
  DUMMY_ADDRESS,
  SIMILAR_PRODUCTS,
  FORGET_PRODUCTS,
} from '../data/dummyData';
import { Product, Coupon, Address } from '../types';

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const api = {
  getProducts: async (): Promise<Product[]> => {
    await delay(300);
    return DUMMY_PRODUCTS;
  },

  getProductById: async (id: string): Promise<Product | undefined> => {
    await delay(200);
    return DUMMY_PRODUCTS.find(p => p.id === id);
  },

  getSimilarProducts: async (_productId: string): Promise<Product[]> => {
    await delay(200);
    return SIMILAR_PRODUCTS;
  },

  getForgetProducts: async (): Promise<Product[]> => {
    await delay(200);
    return FORGET_PRODUCTS;
  },

  getCoupons: async (): Promise<Coupon[]> => {
    await delay(200);
    return DUMMY_COUPONS;
  },

  getAddress: async (): Promise<Address> => {
    await delay(150);
    return DUMMY_ADDRESS;
  },

  checkServiceability: async (_addressId: string): Promise<boolean> => {
    await delay(300);
    return true;
  },
};
