import React from 'react';
import { FlatList, StyleSheet, View } from 'react-native';
import { Product } from '../../types';
import { ProductCard } from './ProductCard';
import { SectionHeader } from './SectionHeader';
import { SPACING } from '../../constants/theme';
import { useCart } from '../../hooks/useCart';

interface Props {
  title: string;
  products: Product[];
  onProductPress?: (product: Product) => void;
  showInfo?: boolean;
}

export const HorizontalProductList: React.FC<Props> = ({
  title,
  products,
  onProductPress,
  showInfo = false,
}) => {
  const { getItemQuantity, handleAddItem, handleUpdateQuantity } = useCart();

  return (
    <View>
      <SectionHeader title={title} showInfo={showInfo} />
      <FlatList
        data={products}
        horizontal
        keyExtractor={item => item.id}
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => {
          const qty = getItemQuantity(item.id);
          return (
            <ProductCard
              product={item}
              quantity={qty}
              onAdd={() => handleAddItem(item)}
              onIncrease={() => handleUpdateQuantity(item.id, qty + 1)}
              onDecrease={() => handleUpdateQuantity(item.id, qty - 1)}
              onPress={() => onProductPress?.(item)}
            />
          );
        }}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  list: {
    paddingHorizontal: SPACING.md,
    paddingBottom: SPACING.sm,
  },
  separator: { width: SPACING.sm },
});
