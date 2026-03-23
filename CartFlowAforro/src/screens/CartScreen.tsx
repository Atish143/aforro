import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  StatusBar,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { CartScreenNavigationProp } from '../navigation/types';
import { COLORS, FONTS, SPACING, BORDER_RADIUS, SHADOWS } from '../constants/theme';
import { useCart } from '../hooks/useCart';
import { useAppSelector } from '../hooks/useAppSelector';
import { FORGET_PRODUCTS } from '../data/dummyData';

import { CartItemRow } from '../components/cart/CartItemRow';
import { OrderSummary } from '../components/cart/OrderSummary';
import { CouponSection } from '../components/cart/CouponSection';
import { DeliveryInstructions } from '../components/cart/DeliveryInstructions';
import { CancellationPolicy } from '../components/cart/CancellationPolicy';
import SafeAreaWrapper from '../utils/SafeareaWrapper';
import { SavingsBanner } from '../components/common/SavingsBanner';
import { AlertBanner } from '../components/common/AlertBanner';
import { AddressRow } from '../components/common/AddressRow';
import { PrimaryButton } from '../components/common/PrimaryButton';
import { HorizontalProductList } from '../components/common/HorizontalProductList';
import ScreenHeader from '../components/common/ScreenHeader';

// ── Local card wrapper ──────────────────────────────────
const Card: React.FC<{ children: React.ReactNode; noPadding?: boolean }> = ({
  children,
  noPadding = false,
}) => (
  <View style={[styles.card, noPadding && styles.cardNoPadding]}>
    {children}
  </View>
);

const CartScreen: React.FC = () => {
  const navigation = useNavigation<CartScreenNavigationProp>();
  const {
    items,
    summary,
    handleUpdateQuantity,
    handleRemoveItem,
    handleUpdateOption,
    getItemQuantity,
    handleAddItem,
  } = useCart();

  const { hasPermission, isServiceable, currentAddress, deliveryType } =
    useAppSelector(s => s.location);
  const { isLoggedIn } = useAppSelector(s => s.auth);

  const HIGH_DEMAND = true;
  const CASHBACK_AMOUNT = 200;

  // ── Bottom bar — conditional on auth/location state ──
  const renderBottomBar = () => {
    if (!hasPermission || !currentAddress) {
      return (
        <View style={styles.bottomBar}>
          <PrimaryButton
            label="Add address"
            onPress={() => navigation.navigate('AddAddress')}
          />
        </View>
      );
    }
    if (!isServiceable) {
      return (
        <View style={styles.bottomBar}>
          <Text style={styles.totalLabel}>₹{summary.totalPayable}</Text>
          <PrimaryButton label="Proceed" onPress={() => {}} disabled />
        </View>
      );
    }
    if (!isLoggedIn) {
      return (
        <View style={styles.bottomBar}>
          <AddressRow
            address={currentAddress}
            onChangePress={() => {}}
            showDeliveryTime={deliveryType === 'instant'}
          />
          <View style={styles.proceedRow}>
            <Text style={styles.totalLabel}>₹{summary.totalPayable}</Text>
            <PrimaryButton
              label="Login to continue"
              onPress={() => navigation.navigate('Login')}
              fullWidth={false}
              style={styles.proceedBtn}
            />
          </View>
        </View>
      );
    }
    return (
      <View style={styles.bottomBar}>
        <AddressRow
          address={currentAddress}
          onChangePress={() => {}}
          showDeliveryTime={deliveryType === 'instant'}
        />
        <View style={styles.proceedRow}>
          <Text style={styles.totalLabel}>₹{summary.totalPayable}</Text>
          <PrimaryButton
            label="Proceed"
            onPress={() => navigation.navigate('Checkout')}
            fullWidth={false}
            style={styles.proceedBtn}
          />
        </View>
      </View>
    );
  };

  // ── Empty cart ──
  if (items.length === 0) {
    return (
      <SafeAreaWrapper edges={['top']}>
        <ScreenHeader title="Review Cart" onBack={() => navigation.goBack()} />
        <View style={styles.emptyState}>
          <Text style={styles.emptyIcon}>🛒</Text>
          <Text style={styles.emptyTitle}>Your cart is empty</Text>
          <Text style={styles.emptySubtitle}>Add items to start shopping</Text>
          <PrimaryButton
            label="Continue shopping"
            onPress={() => navigation.goBack()}
            fullWidth={false}
            style={styles.shopBtn}
          />
        </View>
      </SafeAreaWrapper>
    );
  }

  return (
    // ✅ TOP only — bottom handled by bottomBar's own paddingBottom
    <SafeAreaWrapper edges={['top']}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.background} />

      <ScreenHeader title="Review Cart" onBack={() => navigation.goBack()} />

      <ScrollView
        showsVerticalScrollIndicator={false}
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
      >
        {/* ── Savings banner ── */}
        {summary.totalSavings > 0 && (
          <SavingsBanner amount={summary.totalSavings} style={styles.bannerCard} />
        )}

        {/* ── High demand warning card ── */}
        {HIGH_DEMAND && (
          <Card>
            <AlertBanner
              type="warning"
              message="Your order might be delayed due to high demand"
              subMessage="Your order might be delayed due to high demand"
            />
          </Card>
        )}

        {/* ── Not serviceable card ── */}
        {!isServiceable && currentAddress && (
          <Card>
            <AlertBanner type="error" message="Location is not serviceable" />
          </Card>
        )}

        {/* ── Cart items card ── */}
        <Card noPadding>
          {items.map((item, index) => (
            <React.Fragment key={item.product.id}>
              <CartItemRow
                item={item}
                onIncrease={() =>
                  handleUpdateQuantity(item.product.id, item.quantity + 1)
                }
                onDecrease={() =>
                  handleUpdateQuantity(item.product.id, item.quantity - 1)
                }
                onOptionChange={optId =>
                  handleUpdateOption(item.product.id, optId)
                }
              />
              {index < items.length - 1 && (
                <View style={styles.itemDivider} />
              )}
            </React.Fragment>
          ))}
        </Card>

        {/* ── No address state card ── */}
        {!hasPermission && (
          <Card>
            <Text style={styles.addAddressText}>
              📍 Where would you like us to deliver?
            </Text>
            <PrimaryButton
              label="Add address"
              onPress={() => navigation.navigate('AddAddress')}
              style={{ marginTop: SPACING.sm }}
            />
          </Card>
        )}

        {/* ── Did you forget? card ── */}
        <Card noPadding>
          <HorizontalProductList
            title="Did you forget?"
            products={FORGET_PRODUCTS}
            getQuantity={getItemQuantity}
            onAdd={product => handleAddItem(product)}
            onIncrease={(productId, qty) => handleUpdateQuantity(productId, qty)}
            onDecrease={(productId, qty) => handleUpdateQuantity(productId, qty)}
            onProductPress={p =>
              navigation.navigate('Product', { productId: p.id })
            }
          />
        </Card>

        {/* ── Coupons card ── */}
        <Card noPadding>
          <CouponSection />
        </Card>

        {/* ── Cashback nudge card ── */}
        {CASHBACK_AMOUNT > 0 && (
          <Card>
            <View style={styles.nudgeRow}>
              <View style={styles.nudgeIcon}>
                <Text>🪙</Text>
              </View>
              <View style={styles.nudgeTextWrap}>
                <Text style={styles.nudgeTitle}>
                  Add items worth ₹45 more to get 1% cashback
                </Text>
                <Text style={styles.nudgeSub}>No coupon needed</Text>
              </View>
            </View>
          </Card>
        )}

        {/* ── Delivery instructions card ── */}
        <Card noPadding>
          <DeliveryInstructions />
        </Card>

        {/* ── Bill details ── */}
        <Text style={styles.sectionTitle}>Bill details</Text>
        <OrderSummary
          summary={summary}
          amountNeededForFreeDelivery={
            summary.deliveryFee > 0 ? 500 - summary.itemTotal : 0
          }
        />

        {/* ── Cancellation policy card ── */}
        <CancellationPolicy />

        {/* Spacer to clear the bottom bar */}
        <View style={{ height: 90 }} />
      </ScrollView>

      {/* ── Bottom bar — glued to bottom ── */}
      {renderBottomBar()}
    </SafeAreaWrapper>
  );
};

const styles = StyleSheet.create({
  scroll: { backgroundColor: COLORS.surfaceGray },
  scrollContent: { paddingTop: SPACING.sm },

  // ── Card ──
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
  cardNoPadding: { padding: 0, overflow: 'hidden' },

  // ── Savings banner as card ──
  bannerCard: {
    marginHorizontal: SPACING.md,
    marginVertical: SPACING.xs,
    borderRadius: BORDER_RADIUS.xl,
  },

  // ── Item divider inside cart card ──
  itemDivider: {
    height: 1,
    backgroundColor: COLORS.divider,
    marginHorizontal: SPACING.md,
  },

  // ── Section title ──
  sectionTitle: {
    fontSize: FONTS.sizes.base,
    fontWeight: '700',
    color: COLORS.textPrimary,
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.sm,
    paddingBottom: SPACING.xs,
  },

  // ── Add address ──
  addAddressText: {
    fontSize: FONTS.sizes.base,
    color: COLORS.textPrimary,
    fontWeight: '500',
    textAlign: 'center',
  },

  // ── Cashback nudge ──
  nudgeRow: { flexDirection: 'row', alignItems: 'center', gap: SPACING.sm },
  nudgeIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: COLORS.tealLight,
    justifyContent: 'center',
    alignItems: 'center',
  },
  nudgeTextWrap: { flex: 1 },
  nudgeTitle: { fontSize: FONTS.sizes.sm, fontWeight: '500', color: COLORS.textPrimary },
  nudgeSub: { fontSize: FONTS.sizes.xs, color: COLORS.textSecondary },

  // ── Bottom bar ──
  bottomBar: {
    borderTopWidth: 1,
    borderTopColor: COLORS.divider,
    backgroundColor: COLORS.background,
    paddingHorizontal: SPACING.md,
    paddingTop: SPACING.sm,
    paddingBottom: SPACING.xl, // handles home indicator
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

  // ── Empty state ──
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: SPACING.md,
    paddingHorizontal: SPACING.xxl,
    marginTop: 120,
  },
  emptyIcon: { fontSize: 64 },
  emptyTitle: {
    fontSize: FONTS.sizes.xxl,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  emptySubtitle: {
    fontSize: FONTS.sizes.base,
    color: COLORS.textSecondary,
    textAlign: 'center',
  },
  shopBtn: { width: 200, marginTop: SPACING.sm },
});

export default CartScreen;