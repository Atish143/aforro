import React from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  ViewStyle,
} from 'react-native';
import { COLORS, FONTS, BORDER_RADIUS, SPACING, SHADOWS } from '../../constants/theme';
import { Product } from '../../types';
import { BadgeTag } from './BadgeTag';
import { PriceDisplay } from './PriceDisplay';
import { QuantitySelector } from './QuantitySelector';
import { PrimaryButton } from './PrimaryButton';

interface Props {
  product: Product;
  quantity: number;
  onAdd: () => void;
  onIncrease: () => void;
  onDecrease: () => void;
  onPress?: () => void;
  style?: ViewStyle;
}

export const ProductCard: React.FC<Props> = ({
  product,
  quantity,
  onAdd,
  onIncrease,
  onDecrease,
  onPress,
  style,
}) => (
  <TouchableOpacity
    style={[styles.card, style]}
    onPress={onPress}
    activeOpacity={0.95}
  >
    <View style={styles.imageWrapper}>
      <BadgeTag percent={product.discountPercent} size="sm" style={styles.badge} />
      <Image
        source={{ uri: product.imageUrl }}
        style={styles.image}
        resizeMode="contain"
      />
    </View>

    <View style={styles.body}>
      <Text style={styles.brand} numberOfLines={1}>
        {product.brand}
      </Text>
      <Text style={styles.name} numberOfLines={2}>
        {product.name}
      </Text>
      <Text style={styles.weight}>{product.weight}</Text>

      <View style={styles.footer}>
        <PriceDisplay
          price={product.price}
          originalPrice={product.originalPrice}
          size="sm"
        />
        <View style={styles.action}>
          {quantity > 0 ? (
            <QuantitySelector
              quantity={quantity}
              onIncrease={onIncrease}
              onDecrease={onDecrease}
              size="sm"
            />
          ) : (
            <PrimaryButton
              label="Add"
              onPress={onAdd}
              fullWidth={false}
              style={styles.addBtn}
              textStyle={styles.addBtnText}
            />
          )}
        </View>
      </View>

      {product.options && product.options.length > 1 && (
        <TouchableOpacity style={styles.optionPill}>
          <Text style={styles.optionText}>
            {product.options.length} options ▾
          </Text>
        </TouchableOpacity>
      )}
    </View>
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  card: {
    width: 148,
    backgroundColor: COLORS.background,
    borderRadius: BORDER_RADIUS.lg,
    borderWidth: 1,
    borderColor: COLORS.borderLight,
    overflow: 'hidden',
    ...SHADOWS.sm,
  },
  imageWrapper: {
    height: 110,
    backgroundColor: COLORS.surfaceGray,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  badge: {
    position: 'absolute',
    top: SPACING.xs,
    left: SPACING.xs,
    zIndex: 1,
  },
  image: {
    width: 80,
    height: 80,
  },
  body: {
    padding: SPACING.sm,
    gap: 2,
  },
  brand: {
    fontSize: FONTS.sizes.xs,
    color: COLORS.textSecondary,
    textTransform: 'uppercase',
    letterSpacing: 0.3,
  },
  name: {
    fontSize: FONTS.sizes.sm,
    fontWeight: '500',
    color: COLORS.textPrimary,
    lineHeight: 16,
  },
  weight: {
    fontSize: FONTS.sizes.xs,
    color: COLORS.textHint,
    marginBottom: 2,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: SPACING.xs,
  },
  action: {},
  addBtn: {
    height: 30,
    paddingHorizontal: SPACING.md,
    borderRadius: BORDER_RADIUS.sm,
  },
  addBtnText: {
    fontSize: FONTS.sizes.sm,
  },
  optionPill: {
    marginTop: SPACING.xs,
    borderWidth: 1,
    borderColor: COLORS.primary,
    borderRadius: BORDER_RADIUS.sm,
    paddingHorizontal: SPACING.sm,
    paddingVertical: 6,
    alignSelf: 'center',
    backgroundColor: COLORS.primary,
    width: '100%',
  },
  optionText: {
    fontSize: FONTS.sizes.sm,
    color: COLORS.background,
    fontWeight: '500',
    textAlign: 'center',
  },
});
