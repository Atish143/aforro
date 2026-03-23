import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  TextInput,
  StyleSheet,
} from 'react-native';
import { COLORS, FONTS, BORDER_RADIUS, SPACING } from '../../constants/theme';
import { DeliveryInstructionType } from '../../types';
import { SectionHeader } from '../common/SectionHeader';

const INSTRUCTIONS: {
  id: DeliveryInstructionType;
  label: string;
  icon: string;
}[] = [
  { id: 'dont_ring', label: "Don't ring the bell", icon: '🔔' },
  { id: 'dont_call', label: "Don't call", icon: '📵' },
  { id: 'leave_with_guard', label: 'Leave order with guard', icon: '💼' },
];

export const DeliveryInstructions: React.FC = () => {
  const [selected, setSelected] = useState<DeliveryInstructionType[]>([]);
  const [note, setNote] = useState('');

  const toggle = (id: DeliveryInstructionType) => {
    setSelected(prev =>
      prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id],
    );
  };

  return (
    <View>
      <SectionHeader title="Delivery instructions" />
      <View style={styles.chips}>
        {INSTRUCTIONS.map(inst => {
          const active = selected.includes(inst.id);
          return (
            <TouchableOpacity
              key={inst.id}
              onPress={() => toggle(inst.id)}
              activeOpacity={0.7}
              style={[styles.chip, active && styles.chipActive]}
            >
              <Text style={styles.chipIcon}>{inst.icon}</Text>
              <Text style={[styles.chipLabel, active && styles.chipLabelActive]}>
                {inst.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
      <TextInput
        style={styles.input}
        placeholder="Type in any other instructions..."
        placeholderTextColor={COLORS.textHint}
        value={note}
        onChangeText={setNote}
        multiline
      />
    </View>
  );
};

const styles = StyleSheet.create({
  chips: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.sm,
    paddingHorizontal: SPACING.md,
    paddingBottom: SPACING.sm,
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.xs,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: BORDER_RADIUS.round,
    paddingHorizontal: SPACING.sm,
    paddingVertical: SPACING.xs,
    backgroundColor: COLORS.background,
  },
  chipActive: {
    borderColor: COLORS.primary,
    backgroundColor: COLORS.primaryLight,
  },
  chipIcon: { fontSize: 11 },
  chipLabel: {
    fontSize: FONTS.sizes.xs,
    color: COLORS.textSecondary,
    fontWeight: '500',
  },
  chipLabelActive: { color: COLORS.primary },
  input: {
    marginHorizontal: SPACING.md,
    marginBottom: SPACING.sm,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
    paddingVertical: SPACING.sm,
    fontSize: FONTS.sizes.sm,
    color: COLORS.textPrimary,
    minHeight: 40,
  },
});
