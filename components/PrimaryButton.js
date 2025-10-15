import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';

const COLORS = {
  primary: '#4285F4', // Utiliser la même couleur primaire que les écrans
  white: '#FFFFFF',
};

const PrimaryButton = ({ title, onPress, style, textStyle, disabled }) => {
  return (
    <TouchableOpacity
      accessibilityRole="button"
      activeOpacity={0.85}
      onPress={onPress}
      disabled={disabled}
      style={[styles.primaryButton, disabled && styles.disabled, style]}
    >
      <Text style={[styles.primaryButtonText, textStyle]}>{title}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  primaryButton: {
    backgroundColor: COLORS.primary,
    borderRadius: 15, // Coins arrondis pour correspondre aux écrans
    paddingVertical: 16,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: COLORS.primary, // Ombre colorée pour l'effet de profondeur
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.2, // Ombre plus douce
    shadowRadius: 12,
    elevation: 5,
  },
  primaryButtonText: {
    color: COLORS.white,
    fontSize: 16,
    fontWeight: '700',
  },
  disabled: {
    opacity: 0.6,
  },
});

export default PrimaryButton;
