import { StackNavigationProp } from '@react-navigation/stack';
import { RouteProp } from '@react-navigation/native';

export type RootStackParamList = {
  Product: { productId: string };
  Cart: undefined;
  OutOfStock: { outOfStockProductId: string };
  Checkout: undefined;
  Login: undefined;
  AddAddress: undefined;
};

export type ProductScreenNavigationProp = StackNavigationProp<RootStackParamList, 'Product'>;
export type CartScreenNavigationProp = StackNavigationProp<RootStackParamList, 'Cart'>;
export type CheckoutScreenNavigationProp = StackNavigationProp<RootStackParamList, 'Checkout'>;
export type OutOfStockScreenNavigationProp = StackNavigationProp<RootStackParamList, 'OutOfStock'>;

export type ProductScreenRouteProp = RouteProp<RootStackParamList, 'Product'>;
export type OutOfStockScreenRouteProp = RouteProp<RootStackParamList, 'OutOfStock'>;
