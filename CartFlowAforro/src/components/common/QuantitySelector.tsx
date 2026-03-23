import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ViewStyle,
} from 'react-native';
import { COLORS, FONTS, BORDER_RADIUS } from '../../constants/theme';

interface Props {
  quantity: number;
  onIncrease: () => void;
  onDecrease: () => void;
  minQuantity?: number;
  size?: 'sm' | 'md';
  style?: ViewStyle;
}

export const QuantitySelector: React.FC<Props> = ({
  quantity,
  onIncrease,
  onDecrease,
  minQuantity = 1,
  size = 'md',
  style,
}) => {
  const isSmall = size === 'sm';

  return (
    <View style={[styles.container, isSmall && styles.containerSm, style]}>
      <TouchableOpacity
        onPress={onDecrease}
        style={[styles.btn, isSmall && styles.btnSm]}
        disabled={quantity <= minQuantity}
        activeOpacity={0.7}
      >
        <Text
          style={[
            styles.btnText,
            isSmall && styles.btnTextSm,
            quantity <= minQuantity && styles.btnTextDisabled,
          ]}
        >
          −
        </Text>
      </TouchableOpacity>

      <Text style={[styles.qty, isSmall && styles.qtySm]}>{quantity}</Text>

      <TouchableOpacity
        onPress={onIncrease}
        style={[styles.btn, isSmall && styles.btnSm]}
        activeOpacity={0.7}
      >
        <Text style={[styles.btnText, isSmall && styles.btnTextSm]}>+</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.primary,
    borderRadius: BORDER_RADIUS.sm,
    overflow: 'hidden',
  },
  containerSm: {
    borderRadius: BORDER_RADIUS.xs,
  },
  btn: {
    width: 30,
    height: 30,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.background,
  },
  btnSm: {
    width: 24,
    height: 24,
  },
  btnText: {
    fontSize: FONTS.sizes.xl,
    color: COLORS.primary,
    fontWeight: '600',
    lineHeight: 20,
    marginTop: -1,
  },
  btnTextSm: {
    fontSize: FONTS.sizes.md,
  },
  btnTextDisabled: {
    color: COLORS.textHint,
  },
  qty: {
    minWidth: 26,
    textAlign: 'center',
    fontSize: FONTS.sizes.base,
    fontFamily: FONTS.medium,
    color: COLORS.textPrimary,
    fontWeight: '600',
  },
  qtySm: {
    minWidth: 22,
    fontSize: FONTS.sizes.sm,
  },
});
