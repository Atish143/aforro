import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Modal,
  StyleSheet,
} from 'react-native';
import { COLORS, FONTS, BORDER_RADIUS, SPACING } from '../../constants/theme';
import { ProductOption } from '../../types';
import { formatPrice } from '../../utils/priceUtils';

interface Props {
  options: ProductOption[];
  selectedId?: string;
  onSelect: (optionId: string) => void;
}

export const ProductOptions: React.FC<Props> = ({
  options,
  selectedId,
  onSelect,
}) => {
  const [open, setOpen] = useState(false);
  const selected = options.find(o => o.id === selectedId) ?? options[0];

  return (
    <>
      {/* Trigger — outline pill matching Figma "2 options ▾" */}
      <TouchableOpacity
        style={styles.trigger}
        onPress={() => setOpen(true)}
        activeOpacity={0.7}
      >
        <Text style={styles.triggerText}>
          {options.length} options {'▾'}
        </Text>
      </TouchableOpacity>

      <Modal
        visible={open}
        transparent
        animationType="slide"
        onRequestClose={() => setOpen(false)}
      >
        <TouchableOpacity
          style={styles.overlay}
          activeOpacity={1}
          onPress={() => setOpen(false)}
        >
          <View style={styles.sheet}>
            <View style={styles.handle} />
            <Text style={styles.sheetTitle}>Select quantity</Text>
            {options.map(opt => (
              <TouchableOpacity
                key={opt.id}
                style={[
                  styles.optionRow,
                  opt.id === (selectedId ?? options[0].id) &&
                    styles.optionSelected,
                ]}
                onPress={() => {
                  onSelect(opt.id);
                  setOpen(false);
                }}
                activeOpacity={0.7}
              >
                <Text style={styles.optionLabel}>{opt.label}</Text>
                <View style={styles.priceGroup}>
                  <Text style={styles.price}>{formatPrice(opt.price)}</Text>
                  {opt.originalPrice > opt.price && (
                    <Text style={styles.original}>
                      {formatPrice(opt.originalPrice)}
                    </Text>
                  )}
                </View>
                <TouchableOpacity
                  style={[
                    styles.addBtn,
                    opt.id === (selectedId ?? options[0].id) &&
                      styles.addBtnSelected,
                  ]}
                  onPress={() => {
                    onSelect(opt.id);
                    setOpen(false);
                  }}
                >
                  <Text style={styles.addText}>Add</Text>
                </TouchableOpacity>
              </TouchableOpacity>
            ))}
          </View>
        </TouchableOpacity>
      </Modal>
    </>
  );
};

const styles = StyleSheet.create({
  // Outline pill — matches Figma exactly
  trigger: {
    borderWidth: 1,
    borderColor: COLORS.primary,
    borderRadius: BORDER_RADIUS.md,
    paddingHorizontal: SPACING.sm,
    paddingVertical: SPACING.sm,
    alignSelf: 'flex-start',
    backgroundColor: COLORS.primary,
  },
  triggerText: {
    fontSize: FONTS.sizes.sm,
    color: COLORS.background,
    fontWeight: '600',
  },
  overlay: {
    flex: 1,
    backgroundColor: COLORS.overlay,
    justifyContent: 'flex-end',
  },
  sheet: {
    backgroundColor: COLORS.background,
    borderTopLeftRadius: BORDER_RADIUS.xxl,
    borderTopRightRadius: BORDER_RADIUS.xxl,
    padding: SPACING.lg,
    gap: SPACING.sm,
    paddingBottom: 36,
  },
  handle: {
    width: 36,
    height: 4,
    backgroundColor: COLORS.border,
    borderRadius: 2,
    alignSelf: 'center',
    marginBottom: SPACING.sm,
  },
  sheetTitle: {
    fontSize: FONTS.sizes.lg,
    fontWeight: '700',
    color: COLORS.textPrimary,
    marginBottom: SPACING.xs,
  },
  optionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: SPACING.md,
    borderRadius: BORDER_RADIUS.md,
    borderWidth: 1,
    borderColor: COLORS.borderLight,
    gap: SPACING.sm,
  },
  optionSelected: {
    borderColor: COLORS.primary,
    backgroundColor: COLORS.primaryLight,
  },
  optionLabel: {
    flex: 1,
    fontSize: FONTS.sizes.base,
    fontWeight: '500',
    color: COLORS.textPrimary,
  },
  priceGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.xs,
  },
  price: {
    fontSize: FONTS.sizes.base,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  original: {
    fontSize: FONTS.sizes.sm,
    color: COLORS.strikethrough,
    textDecorationLine: 'line-through',
  },
  addBtn: {
    backgroundColor: COLORS.primary,
    borderRadius: BORDER_RADIUS.sm,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.xs,
  },
  addBtnSelected: {
    backgroundColor: COLORS.primaryDark,
  },
  addText: {
    color: COLORS.textWhite,
    fontSize: FONTS.sizes.sm,
    fontWeight: '600',
  },
});
