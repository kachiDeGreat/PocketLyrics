// src/screens/Home/ScheduleDetailsScreen.tsx
import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { ChevronLeft, Plus } from "lucide-react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { COLORS, SPACING } from "../../constants/theme";

export default function ScheduleDetailsScreen() {
  const { id, title } = useLocalSearchParams();
  const insets = useSafeAreaInsets();
  const router = useRouter();

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => router.back()}
          style={styles.backButton}
        >
          <ChevronLeft size={28} color={COLORS.textMain} />
        </TouchableOpacity>
        <Text style={styles.headerTitle} numberOfLines={1}>
          {title || "Schedule Details"}
        </Text>
        <View style={{ width: 28 }} />
      </View>

      {/* Main Content (Placeholder for Songs/Bible) */}
      <View style={styles.content}>
        <View style={styles.emptyState}>
          <Text style={styles.emptyTitle}>Your schedule is empty</Text>
          <Text style={styles.emptySubtitle}>
            Tap the button below to start adding songs or scriptures.
          </Text>
        </View>
      </View>

      {/* Floating Action Button for Adding Items */}
      <TouchableOpacity
        style={[styles.fab, { bottom: insets.bottom + SPACING.lg }]}
        activeOpacity={0.8}
        onPress={() => router.push("/(tabs)/library")}
      >
        <Plus size={24} color={COLORS.background} />
        <Text style={styles.fabText}>Add Content</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.md,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.progressTrack,
  },
  backButton: { padding: 4 },
  headerTitle: {
    fontFamily: "Poppins-Bold",
    fontSize: 18,
    color: COLORS.textMain,
    flex: 1,
    textAlign: "center",
  },
  content: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: SPACING.xl,
  },
  emptyState: { alignItems: "center" },
  emptyTitle: {
    fontFamily: "Poppins-Bold",
    fontSize: 20,
    color: COLORS.textMain,
    marginBottom: 8,
  },
  emptySubtitle: {
    fontFamily: "Poppins-Medium",
    fontSize: 14,
    color: COLORS.textMuted,
    textAlign: "center",
  },
  fab: {
    position: "absolute",
    right: SPACING.lg,
    left: SPACING.lg,
    backgroundColor: COLORS.primary,
    flexDirection: "row",
    height: 56,
    borderRadius: 28,
    alignItems: "center",
    justifyContent: "center",
    elevation: 4,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  fabText: {
    fontFamily: "Poppins-Bold",
    color: COLORS.background,
    fontSize: 16,
    marginLeft: 8,
  },
});
