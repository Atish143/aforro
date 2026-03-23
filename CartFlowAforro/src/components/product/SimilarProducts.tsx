import React from 'react';
import { View, StyleSheet } from 'react-native';
import { SPACING } from '../../constants/theme';
import { Product } from '../../types';
import { HorizontalProductList } from '../common/HorizontalProductList';

interface Props {
  products: Product[];
  title?: string;
  onProductPress?: (product: Product) => void;
  getQuantity?: (productId: string) => number;
  onAdd?: (product: Product) => void;
  onIncrease?: (productId: string, qty: number) => void;
  onDecrease?: (productId: string, qty: number) => void;
}

export const SimilarProducts: React.FC<Props> = ({
  products,
  title = 'Similar products',
  onProductPress,
  getQuantity = () => 0,
  onAdd = () => {},
  onIncrease = () => {},
  onDecrease = () => {},
}) => {
  if (!products.length) return null;

  return (
    // No card wrapper — flat section matching Figma
    <View style={styles.section}>
      <HorizontalProductList
        title={title}
        products={products}
        onProductPress={onProductPress}
        getQuantity={getQuantity}
        onAdd={onAdd}
        onIncrease={onIncrease}
        onDecrease={onDecrease}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  section: {
    marginVertical: SPACING.xs,
  },
});
