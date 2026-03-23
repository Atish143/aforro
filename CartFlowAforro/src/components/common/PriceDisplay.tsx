import React from 'react';
import { View, Text, StyleSheet, ViewStyle } from 'react-native';
import { COLORS, FONTS } from '../../constants/theme';
import { formatPrice } from '../../utils/priceUtils';

interface Props {
  price: number;
  originalPrice?: number;
  size?: 'sm' | 'md' | 'lg';
  style?: ViewStyle;
}

export const PriceDisplay: React.FC<Props> = ({
  price,
  originalPrice,
  size = 'md',
  style,
}) => {
  const isLg = size === 'lg';
  const isSm = size === 'sm';

  return (
    <View style={[styles.container, style]}>
      <Text
        style={[
          styles.price,
          isLg && styles.priceLg,
          isSm && styles.priceSm,
        ]}
      >
        {formatPrice(price)}
      </Text>
      {originalPrice && originalPrice > price && (
        <Text
          style={[
            styles.originalPrice,
            isLg && styles.originalPriceLg,
            isSm && styles.originalPriceSm,
          ]}
        >
          {formatPrice(originalPrice)}
        </Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  price: {
    fontSize: FONTS.sizes.base,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  priceLg: {
    fontSize: FONTS.sizes.xxl,
  },
  priceSm: {
    fontSize: FONTS.sizes.sm,
  },
  originalPrice: {
    fontSize: FONTS.sizes.sm,
    color: COLORS.strikethrough,
    textDecorationLine: 'line-through',
  },
  originalPriceLg: {
    fontSize: FONTS.sizes.base,
  },
  originalPriceSm: {
    fontSize: FONTS.sizes.xs,
  },
});
