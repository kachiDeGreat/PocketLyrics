import React from "react";
import { View, ActivityIndicator, StyleSheet, Text } from "react-native";
import { COLORS, SPACING } from "../../constants/theme";

interface PreloaderProps {
  message?: string;
}

export default function Preloader({ message = "Loading..." }: PreloaderProps) {
  return (
    <View style={styles.container}>
      <ActivityIndicator size="large" color={COLORS.primary} />
      <Text style={styles.text}>{message}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: COLORS.background,
  },
  text: {
    marginTop: SPACING.md,
    fontFamily: "Poppins-Medium",
    fontSize: 14,
    color: COLORS.textMuted,
  },
});
