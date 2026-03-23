export interface ProductOption {
  id: string;
  label: string;
  price: number;
  originalPrice: number;
}

export interface Product {
  id: string;
  name: string;
  brand: string;
  imageUrl: string;
  price: number;
  originalPrice: number;
  discountPercent: number;
  weight: string;
  inStock: boolean;
  options?: ProductOption[];
  description?: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedOptionId?: string;
}

export interface Coupon {
  id: string;
  code: string;
  discountAmount: number;
  minOrderAmount: number;
  description: string;
  isApplied: boolean;
}

export interface Address {
  id: string;
  label: string;
  plotNo: string;
  locality: string;
  city: string;
  isServiceable: boolean;
  deliveryType: 'instant' | 'slot';
  estimatedMinutes?: string;
}

export interface OrderSummaryData {
  itemTotal: number;
  originalItemTotal: number;
  deliveryFee: number;
  discount: number;
  couponDiscount: number;
  platformFee: number;
  totalPayable: number;
  totalSavings: number;
  cashbackAmount?: number;
}

export type DeliveryInstructionType = 'dont_ring' | 'dont_call' | 'leave_with_guard';

export interface DeliveryInstruction {
  id: DeliveryInstructionType;
  label: string;
  icon: string;
}
