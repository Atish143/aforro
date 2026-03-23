import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
} from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import {
  ProductScreenNavigationProp,
  ProductScreenRouteProp,
} from '../navigation/types';
import { COLORS, FONTS, SPACING, BORDER_RADIUS, SHADOWS } from '../constants/theme';
import { DUMMY_PRODUCTS, SIMILAR_PRODUCTS } from '../data/dummyData';
import { ProductHeader } from '../components/product/ProductHeader';
import { ProductOptions } from '../components/product/ProductOptions';
import { SimilarProducts } from '../components/product/SimilarProducts';
import { PriceDisplay } from '../components/common/PriceDisplay';
import { QuantitySelector } from '../components/common/QuantitySelector';
import { PrimaryButton } from '../components/common/PrimaryButton';
import ScreenHeader from '../components/common/ScreenHeader';
import { useCart } from '../hooks/useCart';
import SafeAreaWrapper from '../utils/SafeareaWrapper';

// ── Reusable card wrapper (same as CheckoutScreen) ──
const Card: React.FC<{ children: React.ReactNode; noPadding?: boolean }> = ({
  children,
  noPadding = false,
}) => (
  <View style={[styles.card, noPadding && styles.cardNoPadding]}>
    {children}
  </View>
);

const ProductScreen: React.FC = () => {
  const navigation = useNavigation<ProductScreenNavigationProp>();
  const route = useRoute<ProductScreenRouteProp>();
  const productId = route.params?.productId ?? 'p1';
  const product = DUMMY_PRODUCTS.find(p => p.id === productId) ?? DUMMY_PRODUCTS[0];

  const {
    handleAddItem,
    handleUpdateQuantity,
    handleUpdateOption,
    getItemQuantity,
    isInCart,
  } = useCart();

  const qty = getItemQuantity(product.id);
  const inCart = isInCart(product.id);
  const [selectedOptionId, setSelectedOptionId] = useState(product.options?.[0]?.id);

  const handleOptionSelect = (optionId: string) => {
    setSelectedOptionId(optionId);
    if (inCart) handleUpdateOption(product.id, optionId);
  };

  return (
    <SafeAreaWrapper edges={['top']}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.surfaceGray} />

      {/* ── Header — rounded bottom, centered title, share icon right ── */}
      <ScreenHeader
        title={product.name}
        onBack={() => navigation.goBack()}
        rightIcon={
          <TouchableOpacity hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}>
            <Text style={styles.shareIcon}>⤴</Text>
          </TouchableOpacity>
        }
      />

      <ScrollView
        showsVerticalScrollIndicator={false}
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
      >
        {/* ── Product image card ── */}
        <Card noPadding>
          <ProductHeader product={product} />
        </Card>

        {/* ── Price + options card ── */}
        <Card>
          <View style={styles.priceRow}>
            <PriceDisplay
              price={product.price}
              originalPrice={product.originalPrice}
              size="lg"
            />
            <View style={styles.actions}>
              {product.options && product.options.length > 1 && (
                <ProductOptions
                  options={product.options}
                  selectedId={selectedOptionId}
                  onSelect={handleOptionSelect}
                />
              )}
              {inCart ? (
                <QuantitySelector
                  quantity={qty}
                  onIncrease={() => handleUpdateQuantity(product.id, qty + 1)}
                  onDecrease={() => handleUpdateQuantity(product.id, qty - 1)}
                  size="md"
                />
              ) : (
                <PrimaryButton
                  label="Add"
                  onPress={() => handleAddItem(product, selectedOptionId)}
                  fullWidth={false}
                  style={styles.addToCart}
                  textStyle={styles.addToCartText}
                />
              )}
            </View>
          </View>
        </Card>

        {/* ── Similar products card ── */}
        <Card noPadding>
          <SimilarProducts
            products={SIMILAR_PRODUCTS}
            title="Similar product"
            onProductPress={p =>
              navigation.navigate('Product', { productId: p.id })
            }
          />
        </Card>

        {/* ── Description card ── */}
        <Card>
          <Text style={styles.descTitle}>Description</Text>
          <Text style={styles.descText}>
            {product.description ?? 'No description available.'}
          </Text>
        </Card>

        {/* ── Customers also bought card ── */}
        <Card noPadding>
          <SimilarProducts
            products={SIMILAR_PRODUCTS.slice(0, 3)}
            title="Customers also bought"
            onProductPress={p =>
              navigation.navigate('Product', { productId: p.id })
            }
          />
        </Card>

        <View style={{ height: 100 }} />
      </ScrollView>

      {/* ── Bottom CTA — shown when item is in cart ── */}
      {inCart && (
        <View style={styles.bottomBar}>
          <TouchableOpacity
            style={styles.cartBadge}
            onPress={() => navigation.navigate('Cart')}
          >
            <Text style={styles.cartBadgeText}>{qty} item</Text>
          </TouchableOpacity>
          <PrimaryButton
            label="View Cart"
            onPress={() => navigation.navigate('Cart')}
            style={styles.viewCartBtn}
          />
        </View>
      )}
    </SafeAreaWrapper>
  );
};

const styles = StyleSheet.create({
  // ── Gray page background ──
  scroll: { backgroundColor: COLORS.surfaceGray },
  scrollContent: { paddingTop: SPACING.sm },

  // ── Reusable card ──
  card: {
    backgroundColor: COLORS.background,
    borderRadius: BORDER_RADIUS.xl,
    marginHorizontal: SPACING.md,
    marginVertical: SPACING.xs,
    padding: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.borderLight,
    ...SHADOWS.sm,
  },
  cardNoPadding: {
    padding: 0,
    overflow: 'hidden',
  },

  shareIcon: { fontSize: 18, color: COLORS.textPrimary },

  // ── Price row inside card ──
  priceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
  },
  addToCart: {
    height: 38,
    paddingHorizontal: SPACING.xl,
    borderRadius: BORDER_RADIUS.sm,
  },
  addToCartText: { fontSize: FONTS.sizes.base },

  // ── Description inside card ──
  descTitle: {
    fontSize: FONTS.sizes.base,
    fontWeight: '700',
    color: COLORS.textPrimary,
    marginBottom: SPACING.xs,
  },
  descText: {
    fontSize: FONTS.sizes.sm,
    color: COLORS.textSecondary,
    lineHeight: 20,
  },

  // ── Bottom CTA bar ──
  bottomBar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.md,
    borderTopWidth: 1,
    borderTopColor: COLORS.divider,
    backgroundColor: COLORS.background,
    ...SHADOWS.md,
    height: 98,
  },
  cartBadge: {
    backgroundColor: COLORS.surfaceGray,
    borderRadius: BORDER_RADIUS.sm,
    paddingHorizontal: SPACING.md,
    height: 48,
    justifyContent: 'center',
  },
  cartBadgeText: {
    fontSize: FONTS.sizes.sm,
    fontWeight: '600',
    color: COLORS.textPrimary,
  },
  viewCartBtn: { flex: 1, height: 48 },
});

export default ProductScreen;