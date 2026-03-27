// src/screens/Home/CreateScheduleScreen.tsx
import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import DateTimePicker from "@react-native-community/datetimepicker";
import {
  X,
  Calendar as CalendarIcon,
  Clock,
  Church,
  Moon,
  Sparkles,
  Flame,
  Check,
} from "lucide-react-native";
import { COLORS, SPACING } from "../../constants/theme";
import { useScheduleStore } from "../../data/store";
import Preloader from "../../components/UI/Preloader";

const ICON_OPTIONS = [
  {
    id: "church",
    name: "Service",
    Icon: Church,
    color: "#6366F1",
    bg: "#EEF2FF",
  },
  { id: "moon", name: "Night", Icon: Moon, color: "#4F46E5", bg: "#E0E7FF" },
  {
    id: "sparkles",
    name: "Prayer",
    Icon: Sparkles,
    color: "#10B981",
    bg: "#D1FAE5",
  },
  {
    id: "flame",
    name: "Revival",
    Icon: Flame,
    color: "#F59E0B",
    bg: "#FEF3C7",
  },
];

export default function CreateScheduleScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const addSchedule = useScheduleStore((state) => state.addSchedule);

  // Form State
  const [title, setTitle] = useState("");
  const [date, setDate] = useState(new Date());
  const [time, setTime] = useState(new Date());
  const [selectedIcon, setSelectedIcon] = useState(ICON_OPTIONS[0].id);

  // UI State
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [showTimePicker, setShowTimePicker] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const onDateChange = (event: any, selectedDate?: Date) => {
    setShowDatePicker(Platform.OS === "ios");
    if (selectedDate) setDate(selectedDate);
  };

  const onTimeChange = (event: any, selectedTime?: Date) => {
    setShowTimePicker(Platform.OS === "ios");
    if (selectedTime) setTime(selectedTime);
  };

  const handleSave = () => {
    setIsSaving(true);

    const formattedDate = date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
    const formattedTime = time.toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });

    // Unique ID for navigation
    const newId = Date.now().toString();

    setTimeout(() => {
      addSchedule({
        title,
        date: formattedDate,
        time: formattedTime,
        iconId: selectedIcon,
      });

      setIsSaving(false);

      // Redirect to the newly created schedule details
      router.replace({
        pathname: "/schedule-details",
        params: { id: newId, title: title },
      });
    }, 1000);
  };

  if (isSaving) {
    return <Preloader message="Creating your schedule..." />;
  }

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <View style={[styles.container, { paddingTop: insets.top }]}>
        <View style={styles.header}>
          <TouchableOpacity
            onPress={() => router.back()}
            style={styles.closeButton}
          >
            <X size={24} color={COLORS.textMain} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>New Schedule</Text>
          <View style={{ width: 24 }} />
        </View>

        <ScrollView
          contentContainerStyle={styles.formContainer}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.inputGroup}>
            <Text style={styles.label}>SCHEDULE TITLE</Text>
            <TextInput
              style={styles.textInput}
              placeholder="e.g. Sunday Celebration"
              placeholderTextColor={COLORS.textMuted}
              value={title}
              onChangeText={setTitle}
              autoFocus
            />
          </View>

          <View style={styles.row}>
            {/* Date Picker Trigger */}
            <View
              style={[styles.inputGroup, { flex: 1, marginRight: SPACING.md }]}
            >
              <Text style={styles.label}>DATE</Text>
              <TouchableOpacity
                style={styles.iconInputWrapper}
                onPress={() => setShowDatePicker(true)}
              >
                <CalendarIcon
                  size={20}
                  color={COLORS.textMuted}
                  style={styles.inputIcon}
                />
                <Text style={styles.pickerText}>
                  {date.toLocaleDateString()}
                </Text>
              </TouchableOpacity>
              {showDatePicker && (
                <DateTimePicker
                  value={date}
                  mode="date"
                  display="default"
                  onChange={onDateChange}
                />
              )}
            </View>

            {/* Time Picker Trigger */}
            <View style={[styles.inputGroup, { flex: 1 }]}>
              <Text style={styles.label}>TIME</Text>
              <TouchableOpacity
                style={styles.iconInputWrapper}
                onPress={() => setShowTimePicker(true)}
              >
                <Clock
                  size={20}
                  color={COLORS.textMuted}
                  style={styles.inputIcon}
                />
                <Text style={styles.pickerText}>
                  {time.toLocaleTimeString([], {
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </Text>
              </TouchableOpacity>
              {showTimePicker && (
                <DateTimePicker
                  value={time}
                  mode="time"
                  is24Hour={false}
                  display="default"
                  onChange={onTimeChange}
                />
              )}
            </View>
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>THEME / VIBE</Text>
            <View style={styles.iconPickerContainer}>
              {ICON_OPTIONS.map((option) => (
                <TouchableOpacity
                  key={option.id}
                  onPress={() => setSelectedIcon(option.id)}
                  style={[
                    styles.iconOption,
                    selectedIcon === option.id && {
                      borderColor: option.color,
                      backgroundColor: option.bg,
                    },
                  ]}
                >
                  <option.Icon
                    size={24}
                    color={
                      selectedIcon === option.id
                        ? option.color
                        : COLORS.textMuted
                    }
                  />
                  <Text
                    style={[
                      styles.iconOptionText,
                      selectedIcon === option.id && { color: option.color },
                    ]}
                  >
                    {option.name}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        </ScrollView>

        <View style={styles.bottomActionContainer}>
          <TouchableOpacity
            style={[styles.saveButton, !title && styles.saveButtonDisabled]}
            onPress={handleSave}
            disabled={!title || isSaving}
          >
            <Check
              size={20}
              color={COLORS.background}
              style={{ marginRight: 8 }}
            />
            <Text style={styles.saveButtonText}>Save Schedule</Text>
          </TouchableOpacity>
        </View>
      </View>
    </KeyboardAvoidingView>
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
  closeButton: { padding: 4 },
  headerTitle: {
    fontFamily: "Poppins-Bold",
    fontSize: 18,
    color: COLORS.textMain,
  },
  formContainer: { padding: SPACING.lg },
  inputGroup: { marginBottom: SPACING.xl },
  row: { flexDirection: "row", justifyContent: "space-between" },
  label: {
    fontFamily: "Poppins-Bold",
    fontSize: 12,
    color: COLORS.textMuted,
    marginBottom: 8,
    letterSpacing: 1,
  },
  textInput: {
    fontFamily: "Poppins-Medium",
    fontSize: 16,
    color: COLORS.textMain,
    borderWidth: 1,
    borderColor: COLORS.progressTrack,
    borderRadius: 12,
    paddingHorizontal: SPACING.md,
    paddingVertical: 14,
    backgroundColor: "#F9FAFB",
  },
  iconInputWrapper: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: COLORS.progressTrack,
    borderRadius: 12,
    backgroundColor: "#F9FAFB",
    paddingHorizontal: SPACING.md,
    height: 50,
  },
  inputIcon: { marginRight: 8 },
  pickerText: {
    fontFamily: "Poppins-Medium",
    fontSize: 15,
    color: COLORS.textMain,
  },
  iconPickerContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    flexWrap: "wrap",
    gap: 12,
  },
  iconOption: {
    width: "47%",
    flexDirection: "row",
    alignItems: "center",
    padding: SPACING.md,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: COLORS.progressTrack,
    backgroundColor: COLORS.background,
  },
  iconOptionText: {
    fontFamily: "Poppins-Bold",
    fontSize: 14,
    color: COLORS.textMuted,
    marginLeft: 10,
  },
  bottomActionContainer: {
    padding: SPACING.lg,
    borderTopWidth: 1,
    borderTopColor: COLORS.progressTrack,
    backgroundColor: COLORS.background,
  },
  saveButton: {
    flexDirection: "row",
    backgroundColor: COLORS.primary,
    paddingVertical: 16,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
  },
  saveButtonDisabled: { opacity: 0.5 },
  saveButtonText: {
    fontFamily: "Poppins-Bold",
    color: COLORS.background,
    fontSize: 16,
  },
});
