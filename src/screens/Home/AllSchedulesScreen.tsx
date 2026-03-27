// src/screens/Home/AllSchedulesScreen.tsx
import React, { useState, useEffect, useRef } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  FlatList,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { ChevronLeft, ChevronRight, Trash } from "lucide-react-native";
import {
  GestureHandlerRootView,
  Swipeable,
} from "react-native-gesture-handler";

import { COLORS, SPACING } from "../../constants/theme";
import Preloader from "../../components/UI/Preloader";
import { useScheduleStore } from "../../data/store";
import { getIconDetails } from "./HomeScreen";

let hasShownSwipeHint = false;

export default function AllSchedulesScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();

  const schedules = useScheduleStore((state) => state.schedules);
  const deleteSchedule = useScheduleStore((state) => state.deleteSchedule);

  const [isLoading, setIsLoading] = useState(true);
  const firstItemRef = useRef<Swipeable | null>(null);

  useEffect(() => {
    const loadTimer = setTimeout(() => {
      setIsLoading(false);

      if (!hasShownSwipeHint && schedules.length > 0) {
        setTimeout(() => {
          if (firstItemRef.current) {
            firstItemRef.current.openRight();

            setTimeout(() => {
              firstItemRef.current?.close();
              hasShownSwipeHint = true;
            }, 1200);
          }
        }, 500);
      }
    }, 1000);

    return () => clearTimeout(loadTimer);
  }, [schedules.length]);

  const handleDelete = (id: string) => {
    deleteSchedule(id);
  };

  const renderRightActions = (id: string) => {
    return (
      <TouchableOpacity
        style={styles.deleteButtonContainer}
        onPress={() => handleDelete(id)}
        activeOpacity={0.8}
      >
        <Trash size={24} color={COLORS.background} />
        <Text style={styles.deleteText}>DELETE</Text>
      </TouchableOpacity>
    );
  };


const renderItem = ({ item, index }: { item: any; index: number }) => {
  const { Icon, color, bg } = getIconDetails(item.iconId);

  return (
    <Swipeable
      ref={(ref) => {
        if (index === 0) firstItemRef.current = ref;
      }}
      renderRightActions={() => renderRightActions(item.id)}
      overshootRight={false}
    >
      <TouchableOpacity 
        style={styles.scheduleCard} 
        activeOpacity={0.7}
        // ADDED THIS ONPRESS:
        onPress={() => router.push({
          pathname: "/schedule-details",
          params: { id: item.id, title: item.title }
        })}
      >
        <View style={styles.scheduleInfo}>
          <View style={[styles.iconBox, { backgroundColor: bg }]}>
            <Icon size={20} color={color} />
          </View>
          <View>
            <Text style={styles.scheduleTitle}>{item.title}</Text>
            <Text style={styles.scheduleDateTime}>
              {item.date} • {item.time}
            </Text>
          </View>
        </View>
        <ChevronRight size={20} color="#D1D5DB" />
      </TouchableOpacity>
    </Swipeable>
  );
};

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <View style={[styles.container, { paddingTop: insets.top }]}>
        <View style={styles.header}>
          <TouchableOpacity
            onPress={() => router.back()}
            style={styles.backButton}
          >
            <ChevronLeft size={24} color={COLORS.textMain} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>All Schedules</Text>
          <View style={{ width: 24 }} />
        </View>

        {isLoading ? (
          <Preloader message="Fetching schedules..." />
        ) : (
          <FlatList
            data={schedules}
            keyExtractor={(item) => item.id}
            renderItem={renderItem}
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}
            ListEmptyComponent={
              <Text style={styles.emptyText}>No schedules remaining.</Text>
            }
          />
        )}
      </View>
    </GestureHandlerRootView>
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
  },
  scrollContent: { paddingHorizontal: SPACING.lg, paddingVertical: SPACING.lg },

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

  deleteButtonContainer: {
    backgroundColor: "#EF4444",
    justifyContent: "center",
    alignItems: "center",
    width: 80,
    borderRadius: 12,
    marginBottom: 12,
    marginLeft: 8,
  },
  deleteText: {
    fontFamily: "Poppins-Bold",
    color: COLORS.background,
    fontSize: 10,
    marginTop: 4,
  },
  emptyText: {
    fontFamily: "Poppins-Medium",
    textAlign: "center",
    color: COLORS.textMuted,
    marginTop: 40,
  },
});
