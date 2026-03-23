import React, { useState } from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  Modal,
} from 'react-native';
import { COLORS, FONTS, BORDER_RADIUS, SPACING } from '../../constants/theme';
import { CartItem } from '../../types';
import { QuantitySelector } from '../common/QuantitySelector';
import { PriceDisplay } from '../common/PriceDisplay';
import { formatPrice } from '../../utils/priceUtils';

interface Props {
  item: CartItem;
  onIncrease: () => void;
  onDecrease: () => void;
  onOptionChange?: (optionId: string) => void;
  isOutOfStock?: boolean;
}

export const CartItemRow: React.FC<Props> = ({
  item,
  onIncrease,
  onDecrease,
  onOptionChange,
  isOutOfStock = false,
}) => {
  const [showOptions, setShowOptions] = useState(false);
  const { product, quantity } = item;
  const selectedOption = product.options?.find(
    o => o.id === item.selectedOptionId,
  );
  const hasOptions = product.options && product.options.length > 1;

  return (
    <View style={[styles.row, isOutOfStock && styles.rowOutOfStock]}>
      {/* Product image */}
      <View style={styles.imageWrapper}>
        <Image
          source={{ uri: product.imageUrl }}
          style={[styles.image, isOutOfStock && styles.imageGray]}
          resizeMode="contain"
        />
      </View>

      {/* Info */}
      <View style={styles.info}>
        <Text style={styles.brand}>{product.brand}</Text>
        <Text style={styles.name} numberOfLines={2}>
          {product.name}
        </Text>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: SPACING.sm }}>
 <Text style={styles.weight}>
          {selectedOption ? selectedOption.label : product.weight}
        </Text>

        {hasOptions && !isOutOfStock && (
          <TouchableOpacity
            style={styles.optionBtn}
            onPress={() => setShowOptions(true)}
            activeOpacity={0.7}
          >
            <Text style={styles.optionText}>
              {product.options!.length} options ▾
            </Text>
          </TouchableOpacity>
        )}
        </View>
       

     
      </View>

      {/* Quantity stepper */}
      {!isOutOfStock && (
        <View style={styles.qty}>
          <QuantitySelector
            quantity={quantity}
            onIncrease={onIncrease}
            onDecrease={onDecrease}
            size="sm"
          />
             <View style={styles.priceRow}>
          <PriceDisplay
            price={product.price * quantity}
            originalPrice={product.originalPrice * quantity}
            size="md"
          />
        </View>
        </View>
      )}

      {/* Options Modal */}
      {hasOptions && (
        <Modal
          visible={showOptions}
          transparent
          animationType="slide"
          onRequestClose={() => setShowOptions(false)}
        >
          <TouchableOpacity
            style={styles.modalOverlay}
            activeOpacity={1}
            onPress={() => setShowOptions(false)}
          >
            <View style={styles.modalSheet}>
              <Text style={styles.modalTitle}>Select option</Text>
              {product.options!.map(opt => (
                <TouchableOpacity
                  key={opt.id}
                  style={[
                    styles.optionItem,
                    opt.id === item.selectedOptionId && styles.optionSelected,
                  ]}
                  onPress={() => {
                    onOptionChange?.(opt.id);
                    setShowOptions(false);
                  }}
                >
                  <Text style={styles.optionLabel}>{opt.label}</Text>
                  <View style={styles.optionPriceRow}>
                    <Text style={styles.optionPrice}>
                      {formatPrice(opt.price)}
                    </Text>
                    <Text style={styles.optionOriginal}>
                      {formatPrice(opt.originalPrice)}
                    </Text>
                  </View>
                </TouchableOpacity>
              ))}
            </View>
          </TouchableOpacity>
        </Modal>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    gap: SPACING.sm,
    alignItems: 'flex-start',
  },
  rowOutOfStock: { opacity: 0.5 },
  imageWrapper: {
    width: 64,
    height: 64,
    backgroundColor: COLORS.surfaceGray,
    borderRadius: BORDER_RADIUS.md,
    justifyContent: 'center',
    alignItems: 'center',
    flexShrink: 0,
  },
  image: { width: 52, height: 52 },
  imageGray: { tintColor: COLORS.textHint },
  info: { flex: 1, gap: 2 , borderRadius: BORDER_RADIUS.sm, padding: SPACING.xs },
  brand: {
    fontSize: FONTS.sizes.xs,
    color: COLORS.textSecondary,
  },
  name: {
    fontSize: FONTS.sizes.sm,
    fontWeight: '500',
    color: COLORS.textPrimary,
    lineHeight: 17,
  },
  weight: {
    fontSize: FONTS.sizes.xs,
    color: COLORS.textHint,
  },
  optionBtn: {
    marginTop: SPACING.xs,
    borderWidth: 1,
    borderColor: COLORS.primary,
    borderRadius: BORDER_RADIUS.sm,
    paddingHorizontal: SPACING.sm,
    paddingVertical: 2,
    alignSelf: 'flex-start',
    backgroundColor: COLORS.primary,
  },
  optionText: {
    fontSize: FONTS.sizes.xs,
    color: COLORS.background,
    fontWeight: '500',
  },
  priceRow: { marginTop: SPACING.xs },
  qty: { paddingTop: SPACING.xs },
  // Options modal
  modalOverlay: {
    flex: 1,
    backgroundColor: COLORS.overlay,
    justifyContent: 'flex-end',
  },
  modalSheet: {
    backgroundColor: COLORS.background,
    borderTopLeftRadius: BORDER_RADIUS.xl,
    borderTopRightRadius: BORDER_RADIUS.xl,
    padding: SPACING.lg,
    gap: SPACING.sm,
  },
  modalTitle: {
    fontSize: FONTS.sizes.lg,
    fontWeight: '700',
    color: COLORS.textPrimary,
    marginBottom: SPACING.sm,
  },
  optionItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: SPACING.md,
    borderRadius: BORDER_RADIUS.md,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  optionSelected: {
    borderColor: COLORS.primary,
    backgroundColor: COLORS.primaryLight,
  },
  optionLabel: {
    fontSize: FONTS.sizes.base,
    fontWeight: '500',
    color: COLORS.textPrimary,
  },
  optionPriceRow: { flexDirection: 'row', gap: SPACING.xs, alignItems: 'center' },
  optionPrice: {
    fontSize: FONTS.sizes.base,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  optionOriginal: {
    fontSize: FONTS.sizes.sm,
    color: COLORS.strikethrough,
    textDecorationLine: 'line-through',
  },
});
