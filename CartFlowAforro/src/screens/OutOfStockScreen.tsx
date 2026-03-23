import React from 'react';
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
  OutOfStockScreenNavigationProp,
  OutOfStockScreenRouteProp,
} from '../navigation/types';
import { COLORS, FONTS, SPACING, SHADOWS } from '../constants/theme';
import { DUMMY_PRODUCTS, SIMILAR_PRODUCTS } from '../data/dummyData';
import { useCart } from '../hooks/useCart';
import { useAppSelector } from '../hooks/useAppSelector';
import SafeareWrapper from '../utils/SafeareaWrapper';  
import { CartItemRow } from '../components/cart/CartItemRow';
import { SavingsBanner } from '../components/common/SavingsBanner';
import { AlertBanner } from '../components/common/AlertBanner';
import { OutOfStockTag } from '../components/common/OutOfStockTag';
import { AddressRow } from '../components/common/AddressRow';
import { PrimaryButton } from '../components/common/PrimaryButton';
import { HorizontalProductList } from '../components/common/HorizontalProductList';
import { SectionHeader } from '../components/common/SectionHeader';

const OutOfStockScreen: React.FC = () => {
  const navigation = useNavigation<OutOfStockScreenNavigationProp>();
  const route = useRoute<OutOfStockScreenRouteProp>();
  const outOfStockProductId = route.params?.outOfStockProductId ?? 'p6';

  const { items, summary, handleUpdateQuantity, handleRemoveItem } = useCart();
  const { isLoggedIn } = useAppSelector(s => s.auth);
  const { currentAddress, deliveryType, isServiceable } = useAppSelector(
    s => s.location,
  );

  const outOfStockProduct =
    DUMMY_PRODUCTS.find(p => p.id === outOfStockProductId) ?? DUMMY_PRODUCTS[5];

  // Similar items to suggest for the out-of-stock product
  const similarItems = SIMILAR_PRODUCTS.slice(0, 3);

  return (
    <SafeareWrapper style={styles.safe}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.background} />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.backBtn}
          hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
        >
          <Text style={styles.backIcon}>‹</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Review Cart</Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Savings banner */}
        {summary.totalSavings > 0 && (
          <View style={styles.bannerWrap}>
            <SavingsBanner amount={summary.totalSavings} />
          </View>
        )}

        {/* Out of stock tag for the flagged product */}
        <View style={styles.outOfStockSection}>
          <AlertBanner
            type="error"
            message="This item is out of stock"
            style={styles.outOfStockBanner}
          />
          <View style={styles.outOfStockItemRow}>
            <CartItemRow
              item={{
                product: outOfStockProduct,
                quantity: 1,
              }}
              onIncrease={() => {}}
              onDecrease={() => {}}
              isOutOfStock
            />
            <TouchableOpacity
              style={styles.deleteBtn}
              onPress={() => {
                handleRemoveItem(outOfStockProduct.id);
                navigation.navigate('Cart');
              }}
              activeOpacity={0.7}
            >
              <Text style={styles.deleteText}>Delete</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Similar items */}
        <View style={styles.sectionDivider} />
        <SectionHeader title="Similar items" />
        <HorizontalProductList
          title=""
          products={similarItems}
          onProductPress={p =>
            navigation.navigate('Product', { productId: p.id })
          }
        />

        {/* In-stock cart items */}
        {items.length > 0 && (
          <>
            <View style={styles.sectionDivider} />
            <View style={styles.section}>
              {items.map(item => (
                <React.Fragment key={item.product.id}>
                  <CartItemRow
                    item={item}
                    onIncrease={() =>
                      handleUpdateQuantity(item.product.id, item.quantity + 1)
                    }
                    onDecrease={() =>
                      handleUpdateQuantity(item.product.id, item.quantity - 1)
                    }
                  />
                  <View style={styles.itemDivider} />
                </React.Fragment>
              ))}
            </View>
          </>
        )}

        {/* Did you forget? */}
        <View style={styles.sectionDivider} />
        <HorizontalProductList
          title="Did you forget?"
          products={SIMILAR_PRODUCTS}
          onProductPress={p =>
            navigation.navigate('Product', { productId: p.id })
          }
        />

        <View style={{ height: 120 }} />
      </ScrollView>

      {/* Bottom bar */}
      <View style={styles.bottomBar}>
        {currentAddress && (
          <AddressRow
            address={currentAddress}
            onChangePress={() => {}}
            showDeliveryTime={deliveryType === 'instant'}
          />
        )}
        <View style={styles.proceedRow}>
          <Text style={styles.totalLabel}>₹{summary.totalPayable}</Text>
          {isLoggedIn ? (
            <PrimaryButton
              label="Proceed"
              onPress={() => navigation.navigate('Checkout')}
              fullWidth={false}
              style={styles.proceedBtn}
              disabled={!isServiceable}
            />
          ) : (
            <PrimaryButton
              label="Login to continue"
              onPress={() => navigation.navigate('Login')}
              fullWidth={false}
              style={styles.proceedBtn}
            />
          )}
        </View>
      </View>
    </SafeareWrapper>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.background },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.divider,
    gap: SPACING.sm,
  },
  backBtn: { padding: SPACING.xs },
  backIcon: {
    fontSize: 28,
    color: COLORS.textPrimary,
    lineHeight: 30,
    fontWeight: '300',
  },
  headerTitle: {
    fontSize: FONTS.sizes.lg,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  bannerWrap: { marginHorizontal: SPACING.md, marginTop: SPACING.sm },
  outOfStockSection: {
    marginTop: SPACING.sm,
    borderWidth: 1,
    borderColor: COLORS.dangerLight,
    borderRadius: 8,
    marginHorizontal: SPACING.md,
    overflow: 'hidden',
  },
  outOfStockBanner: {
    borderRadius: 0,
    backgroundColor: COLORS.dangerLight,
  },
  outOfStockItemRow: {
    position: 'relative',
  },
  deleteBtn: {
    position: 'absolute',
    top: SPACING.sm,
    right: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.danger,
    borderRadius: 4,
    paddingHorizontal: SPACING.sm,
    paddingVertical: SPACING.xs,
  },
  deleteText: {
    fontSize: FONTS.sizes.sm,
    color: COLORS.danger,
    fontWeight: '600',
  },
  sectionDivider: {
    height: 6,
    backgroundColor: COLORS.surfaceGray,
    marginVertical: SPACING.xs,
  },
  section: { paddingTop: SPACING.sm },
  itemDivider: {
    height: 1,
    backgroundColor: COLORS.divider,
    marginHorizontal: SPACING.md,
  },
  bottomBar: {
    borderTopWidth: 1,
    borderTopColor: COLORS.divider,
    backgroundColor: COLORS.background,
    paddingHorizontal: SPACING.md,
    paddingTop: SPACING.sm,
    paddingBottom: SPACING.xl,
    gap: SPACING.xs,
    ...SHADOWS.md,
  },
  proceedRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  totalLabel: {
    fontSize: FONTS.sizes.xl,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  proceedBtn: { width: 160, height: 44 },
});

export default OutOfStockScreen;
