import React, { useState } from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  Dimensions,
  TouchableOpacity,
} from 'react-native';
import { COLORS, FONTS, SPACING } from '../../constants/theme';
import { Product } from '../../types';
import { BadgeTag } from '../common/BadgeTag';

interface Props {
  product: Product;
}

const { width } = Dimensions.get('window');

export const ProductHeader: React.FC<Props> = ({ product }) => {
  const [activeSlide, setActiveSlide] = useState(0);

  return (
    <View style={styles.container}>
      <View style={styles.imageContainer}>
        <BadgeTag percent={product.discountPercent} style={styles.badge} size="md" />
        <Image
          source={{ uri: product.imageUrl }}
          style={styles.image}
          resizeMode="contain"
        />
        <View style={styles.dots}>
          {[0, 1, 2].map(i => (
            <TouchableOpacity
              key={i}
              onPress={() => setActiveSlide(i)}
              style={[styles.dot, activeSlide === i && styles.dotActive]}
            />
          ))}
        </View>
      </View>

      {/* Product info — only shown here, NOT in screen header */}
      <View style={styles.infoSection}>
        <Text style={styles.brand}>{product.brand}</Text>
        <Text style={styles.name}>{product.name}</Text>
        <Text style={styles.weight}>{product.weight}</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { backgroundColor: COLORS.background },
  imageContainer: {
    width: width,
    height: 260,
    backgroundColor: COLORS.surfaceGray,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  badge: { position: 'absolute', top: SPACING.md, left: SPACING.md, zIndex: 1 },
  image: { width: 200, height: 200 },
  dots: {
    position: 'absolute',
    bottom: SPACING.sm,
    flexDirection: 'row',
    gap: SPACING.xs,
  },
  dot: { width: 6, height: 6, borderRadius: 3, backgroundColor: COLORS.border },
  dotActive: { backgroundColor: COLORS.accent, width: 10 },
  infoSection: {
    paddingHorizontal: SPACING.md,
    paddingTop: SPACING.md,
    paddingBottom: SPACING.xs,
    gap: 4,
  },
  brand: {
    fontSize: FONTS.sizes.sm,
    color: COLORS.textSecondary,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  name: {
    fontSize: FONTS.sizes.xl,
    fontWeight: '700',
    color: COLORS.textPrimary,
    lineHeight: 24,
  },
  weight: { fontSize: FONTS.sizes.sm, color: COLORS.textSecondary },
});
