// src/screens/Home/HomeScreen.tsx
import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import {
  Bell,
  ChevronRight,
  Coffee,
  Plus,
  CalendarX,
  Play,
  Church,
  Moon,
  Sparkles,
  Flame,
  Calendar as CalendarIcon,
} from "lucide-react-native";
import { COLORS, SPACING } from "../../constants/theme";
import { useScheduleStore } from "../../data/store";

export const getIconDetails = (iconId: string) => {
  switch (iconId) {
    case "church":
      return { Icon: Church, color: "#6366F1", bg: "#EEF2FF" };
    case "moon":
      return { Icon: Moon, color: "#4F46E5", bg: "#E0E7FF" };
    case "sparkles":
      return { Icon: Sparkles, color: "#10B981", bg: "#D1FAE5" };
    case "flame":
      return { Icon: Flame, color: "#F59E0B", bg: "#FEF3C7" };
    default:
      return { Icon: CalendarIcon, color: "#6B7280", bg: "#F3F4F6" };
  }
};

const getGreeting = () => {
  const hour = new Date().getHours();
  if (hour < 12) return "Good Morning";
  if (hour < 18) return "Good Afternoon";
  return "Good Evening";
};

export default function HomeScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();

  const schedules = useScheduleStore((state) => state.schedules);

  const isEmpty = schedules.length === 0;
  const displaySchedules = schedules.slice(0, 2); // Max 2 on dashboard

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <View style={styles.profileSection}>
            <View style={styles.avatarPlaceholder}>
              <Text style={styles.avatarText}>🎵</Text>
            </View>
            <View>
              <Text style={styles.welcomeText}>WELCOME</Text>
              <Text style={styles.nameText}>{getGreeting()}</Text>
            </View>
          </View>
          <TouchableOpacity style={styles.bellButton}>
            <Bell size={20} color={COLORS.textMain} />
          </TouchableOpacity>
        </View>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>RECENT SCHEDULES</Text>
          {!isEmpty && (
            <TouchableOpacity onPress={() => router.push("/all-schedules")}>
              <Text style={styles.viewAllText}>View All</Text>
            </TouchableOpacity>
          )}
        </View>

        <View style={styles.schedulesList}>
          {isEmpty ? (
            <View style={styles.emptyStateContainer}>
              <View style={styles.emptyIconBox}>
                <CalendarX size={32} color={COLORS.textMuted} />
              </View>
              <Text style={styles.emptyStateTitle}>No Recent Schedules</Text>
              <Text style={styles.emptyStateDesc}>
                You haven't prepared any services yet.
              </Text>
              <TouchableOpacity
                style={styles.emptyBroadcastButton}
                onPress={() => router.push("/(tabs)/broadcast")}
                activeOpacity={0.8}
              >
                <Play
                  size={16}
                  color={COLORS.primary}
                  fill={COLORS.primary}
                  style={{ marginRight: 8 }}
                />
                <Text style={styles.emptyBroadcastText}>
                  Jump to Broadcast Mode
                </Text>
              </TouchableOpacity>
            </View>
          ) : (
            displaySchedules.map((schedule) => {
              const { Icon, color, bg } = getIconDetails(schedule.iconId);

              return (
                <TouchableOpacity
                  key={schedule.id}
                  style={styles.scheduleCard}
                  activeOpacity={0.7}
                  onPress={() =>
                    router.push({
                      pathname: "/schedule-details",
                      params: { id: schedule.id, title: schedule.title },
                    })
                  }
                >
                  <View style={styles.scheduleInfo}>
                    <View style={[styles.iconBox, { backgroundColor: bg }]}>
                      <Icon size={20} color={color} />
                    </View>
                    <View>
                      <Text style={styles.scheduleTitle}>{schedule.title}</Text>
                      <Text style={styles.scheduleDateTime}>
                        {schedule.date} • {schedule.time}
                      </Text>
                    </View>
                  </View>
                  <ChevronRight size={20} color="#D1D5DB" />
                </TouchableOpacity>
              );
            })
          )}
        </View>

        <View style={styles.supportBanner}>
          <View style={styles.supportIconWrapper}>
            <Coffee size={24} color={COLORS.primary} fill={COLORS.primary} />
          </View>
          <Text style={styles.supportTitle}>Support PocketLyrics</Text>
          <Text style={styles.supportDesc}>
            Help us keep the lyrics flowing and the app ad-free.
          </Text>
          <TouchableOpacity style={styles.coffeeButton} activeOpacity={0.8}>
            <Coffee
              size={18}
              color={COLORS.background}
              style={{ marginRight: 8 }}
            />
            <Text style={styles.coffeeButtonText}>Buy Me a Coffee</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      <View style={styles.bottomActionContainer}>
        <TouchableOpacity
          style={styles.createButton}
          activeOpacity={0.8}
          onPress={() => router.push("/create-schedule")}
        >
          <Plus
            size={20}
            color={COLORS.background}
            style={{ marginRight: 8 }}
          />
          <Text style={styles.createButtonText}>Create New Schedule</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  scrollContent: { paddingHorizontal: SPACING.lg, paddingBottom: 100 },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: SPACING.md,
    marginBottom: SPACING.xl,
  },
  profileSection: { flexDirection: "row", alignItems: "center" },
  avatarPlaceholder: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "#FFEDD5",
    justifyContent: "center",
    alignItems: "center",
    marginRight: SPACING.md,
  },
  avatarText: { fontSize: 20 },
  welcomeText: {
    fontFamily: "Poppins-Bold",
    fontSize: 10,
    color: COLORS.primary,
    letterSpacing: 1,
    marginBottom: 2,
    textTransform: "uppercase",
  },
  nameText: {
    fontFamily: "Poppins-Bold",
    fontSize: 18,
    color: COLORS.textMain,
  },
  bellButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: COLORS.progressTrack,
    justifyContent: "center",
    alignItems: "center",
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: SPACING.md,
  },
  sectionTitle: {
    fontFamily: "Poppins-Bold",
    fontSize: 12,
    color: COLORS.textMuted,
    letterSpacing: 1,
  },
  viewAllText: {
    fontFamily: "Poppins-Bold",
    fontSize: 12,
    color: COLORS.primary,
  },
  schedulesList: { marginBottom: SPACING.xl },
  scheduleCard: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: COLORS.background,
    padding: SPACING.md,
    borderRadius: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#F3F4F6",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 1,
  },
  scheduleInfo: { flexDirection: "row", alignItems: "center" },
  iconBox: {
    width: 48,
    height: 48,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    marginRight: SPACING.md,
  },
  scheduleTitle: {
    fontFamily: "Poppins-Bold",
    fontSize: 15,
    color: COLORS.textMain,
    marginBottom: 2,
  },
  scheduleDateTime: {
    fontFamily: "Poppins-Medium",
    fontSize: 12,
    color: COLORS.textMuted,
  },
  emptyStateContainer: {
    backgroundColor: "#F9FAFB",
    borderRadius: 16,
    padding: SPACING.xl,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderStyle: "dashed",
  },
  emptyIconBox: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: "#F3F4F6",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: SPACING.md,
  },
  emptyStateTitle: {
    fontFamily: "Poppins-Bold",
    fontSize: 16,
    color: COLORS.textMain,
    marginBottom: 4,
  },
  emptyStateDesc: {
    fontFamily: "Poppins-Regular",
    fontSize: 13,
    color: COLORS.textMuted,
    textAlign: "center",
    marginBottom: SPACING.lg,
  },
  emptyBroadcastButton: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#EEF2FF",
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 12,
  },
  emptyBroadcastText: {
    fontFamily: "Poppins-Bold",
    color: COLORS.primary,
    fontSize: 14,
  },
  supportBanner: {
    backgroundColor: "#EEF2FF",
    borderRadius: 20,
    padding: SPACING.xl,
    alignItems: "center",
    marginBottom: SPACING.lg,
  },
  supportIconWrapper: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: COLORS.background,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: SPACING.md,
  },
  supportTitle: {
    fontFamily: "Poppins-Bold",
    fontSize: 16,
    color: COLORS.textMain,
    marginBottom: 6,
  },
  supportDesc: {
    fontFamily: "Poppins-Regular",
    fontSize: 12,
    color: COLORS.textMuted,
    textAlign: "center",
    marginBottom: SPACING.lg,
    paddingHorizontal: SPACING.md,
  },
  coffeeButton: {
    flexDirection: "row",
    backgroundColor: COLORS.primary,
    paddingVertical: 12,
    paddingHorizontal: SPACING.xl,
    borderRadius: 12,
    alignItems: "center",
    width: "100%",
    justifyContent: "center",
  },
  coffeeButtonText: {
    fontFamily: "Poppins-Bold",
    color: COLORS.background,
    fontSize: 14,
  },
  bottomActionContainer: {
    position: "absolute",
    bottom: SPACING.lg,
    left: SPACING.lg,
    right: SPACING.lg,
  },
  createButton: {
    flexDirection: "row",
    backgroundColor: COLORS.primary,
    paddingVertical: 16,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  createButtonText: {
    fontFamily: "Poppins-Bold",
    color: COLORS.background,
    fontSize: 16,
  },
});
