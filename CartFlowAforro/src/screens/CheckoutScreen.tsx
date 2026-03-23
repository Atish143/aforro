import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  StatusBar,
  Alert,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { CheckoutScreenNavigationProp } from '../navigation/types';
import { COLORS, FONTS, SPACING, BORDER_RADIUS, SHADOWS } from '../constants/theme';
import { useCart } from '../hooks/useCart';
import { useAppSelector } from '../hooks/useAppSelector';
import SafeAreaWrapper from '../utils/SafeareaWrapper';
import { FORGET_PRODUCTS } from '../data/dummyData';

import { CartItemRow } from '../components/cart/CartItemRow';
import { OrderSummary } from '../components/cart/OrderSummary';
import { CouponSection } from '../components/cart/CouponSection';
import { DeliveryInstructions } from '../components/cart/DeliveryInstructions';
import { CancellationPolicy } from '../components/cart/CancellationPolicy';
import { CashbackBanner } from '../components/cart/CashbackBanner';
import { SavingsBanner } from '../components/common/SavingsBanner';
import { AlertBanner } from '../components/common/AlertBanner';
import { AddressRow } from '../components/common/AddressRow';
import { PrimaryButton } from '../components/common/PrimaryButton';
import { HorizontalProductList } from '../components/common/HorizontalProductList';
import ScreenHeader from '../components/common/ScreenHeader';

const Card: React.FC<{ children: React.ReactNode; noPadding?: boolean }> = ({
  children,
  noPadding = false,
}) => (
  <View style={[styles.card, noPadding && styles.cardNoPadding]}>
    {children}
  </View>
);

const CheckoutScreen: React.FC = () => {
  const navigation = useNavigation<CheckoutScreenNavigationProp>();
  const { items, summary, handleUpdateQuantity, handleUpdateOption, getItemQuantity, handleAddItem } = useCart();
  const { currentAddress, deliveryType } = useAppSelector(s => s.location);
  const [placingOrder, setPlacingOrder] = useState(false);

  const HIGH_DEMAND = true;
  const CASHBACK_AMOUNT = 200;
  const amountNeededForFreeDelivery = summary.deliveryFee > 0 ? 500 - summary.itemTotal : 0;

  const handlePlaceOrder = async () => {
    setPlacingOrder(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    setPlacingOrder(false);
    Alert.alert('Order Placed! 🎉', `Your order of ₹${summary.totalPayable} has been placed successfully.`, [
      { text: 'OK', onPress: () => navigation.navigate('Product', { productId: 'p1' }) },
    ]);
  };

  return (
    <SafeAreaWrapper edges={['top']}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.background} />

      {/* ── Centered title header matching Figma ── */}
      <ScreenHeader title="Review Cart" onBack={() => navigation.goBack()} />

      <ScrollView
        showsVerticalScrollIndicator={false}
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
      >
        {summary.totalSavings > 0 && (
          <SavingsBanner amount={summary.totalSavings} style={styles.bannerCard} />
        )}

        {HIGH_DEMAND && (
          <Card>
            <AlertBanner
              type="warning"
              message="Your order might be delayed due to high demand"
              subMessage="Your order might be delayed due to high demand"
            />
          </Card>
        )}

        <Card noPadding>
          {items.map((item, index) => (
            <React.Fragment key={item.product.id}>
              <CartItemRow
                item={item}
                onIncrease={() => handleUpdateQuantity(item.product.id, item.quantity + 1)}
                onDecrease={() => handleUpdateQuantity(item.product.id, item.quantity - 1)}
                onOptionChange={optId => handleUpdateOption(item.product.id, optId)}
              />
              {index < items.length - 1 && <View style={styles.itemDivider} />}
            </React.Fragment>
          ))}
        </Card>

        <Card noPadding>
          <HorizontalProductList
            title="Did you forget?"
            products={FORGET_PRODUCTS}
            getQuantity={getItemQuantity}
            onAdd={product => handleAddItem(product)}
            onIncrease={(productId, qty) => handleUpdateQuantity(productId, qty)}
            onDecrease={(productId, qty) => handleUpdateQuantity(productId, qty)}
            onProductPress={p => navigation.navigate('Product', { productId: p.id })}
          />
        </Card>

        <Card noPadding>
          <CouponSection />
        </Card>

        {amountNeededForFreeDelivery > 0 && (
          <Card>
            <View style={styles.nudgeRow}>
              <View style={styles.nudgeIcon}>
                <Text style={styles.nudgeEmoji}>🪙</Text>
              </View>
              <View style={styles.nudgeTextWrap}>
                <Text style={styles.nudgeTitle}>
                  Add items worth ₹{amountNeededForFreeDelivery} more to get 1% cashback
                </Text>
                <Text style={styles.nudgeSub}>No coupon needed</Text>
              </View>
            </View>
          </Card>
        )}

        <Card noPadding>
          <DeliveryInstructions />
        </Card>

        <Text style={styles.sectionTitle}>Bill details</Text>
        <OrderSummary
          summary={{ ...summary, cashbackAmount: CASHBACK_AMOUNT }}
          amountNeededForFreeDelivery={amountNeededForFreeDelivery}
        />

        {CASHBACK_AMOUNT > 0 && (
          <Card>
            <CashbackBanner amount={CASHBACK_AMOUNT} />
          </Card>
        )}

        <CancellationPolicy />
        <View style={{ height: 120 }} />
      </ScrollView>

      {/* ── Bottom bar ── */}
      <View style={styles.bottomBar}>
        {currentAddress && (
          <AddressRow
            address={currentAddress}
            onChangePress={() => {}}
            showDeliveryTime={deliveryType === 'instant'}
          />
        )}
        <View style={styles.proceedRow}>
          <View>
            <Text style={styles.totalLabel}>₹{summary.totalPayable}</Text>
            <Text style={styles.totalSub}>Total payable</Text>
          </View>
          <PrimaryButton
            label="Place Order"
            onPress={handlePlaceOrder}
            loading={placingOrder}
            fullWidth={false}
            style={styles.placeOrderBtn}
          />
        </View>
      </View>
    </SafeAreaWrapper>
  );
};

const styles = StyleSheet.create({
  scroll: { backgroundColor: COLORS.surfaceGray },
  scrollContent: { paddingTop: SPACING.sm },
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
  bannerCard: {
    marginHorizontal: SPACING.md,
    marginVertical: SPACING.xs,
    borderRadius: BORDER_RADIUS.xl,
  },
  sectionTitle: {
    fontSize: FONTS.sizes.base,
    fontWeight: '700',
    color: COLORS.textPrimary,
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.sm,
    paddingBottom: SPACING.xs,
  },
  itemDivider: {
    height: 1,
    backgroundColor: COLORS.divider,
    marginHorizontal: SPACING.md,
  },
  nudgeRow: { flexDirection: 'row', alignItems: 'center', gap: SPACING.sm },
  nudgeIcon: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: COLORS.tealLight,
    justifyContent: 'center',
    alignItems: 'center',
  },
  nudgeEmoji: { fontSize: 16 },
  nudgeTextWrap: { flex: 1 },
  nudgeTitle: { fontSize: FONTS.sizes.sm, fontWeight: '600', color: COLORS.textPrimary },
  nudgeSub: { fontSize: FONTS.sizes.xs, color: COLORS.textSecondary, marginTop: 2 },
  bottomBar: {
    borderTopWidth: 1,
    borderTopColor: COLORS.divider,
    backgroundColor: COLORS.background,
    paddingHorizontal: SPACING.md,
    paddingTop: SPACING.sm,
    paddingBottom: SPACING.xl,
    gap: SPACING.xs,
    ...SHADOWS.md,
    height: 130,
  },
  proceedRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  totalLabel: { fontSize: FONTS.sizes.xl, fontWeight: '700', color: COLORS.textPrimary },
  totalSub: { fontSize: FONTS.sizes.xs, color: COLORS.textSecondary },
  placeOrderBtn: { width: 160, height: 44 },
});

export default CheckoutScreen;
