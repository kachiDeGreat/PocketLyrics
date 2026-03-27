// src/data/store.ts
import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import AsyncStorage from "@react-native-async-storage/async-storage";

export interface Schedule {
  id: string;
  title: string;
  date: string;
  time: string;
  iconId: string;
}

interface ScheduleState {
  schedules: Schedule[];
  addSchedule: (schedule: Omit<Schedule, "id">) => void;
  deleteSchedule: (id: string) => void;
}

export const useScheduleStore = create<ScheduleState>()(
  persist(
    (set) => ({
      schedules: [], // Start with an empty list

      addSchedule: (newSchedule) =>
        set((state) => ({
          // Adds the new schedule to the top of the list
          schedules: [
            { ...newSchedule, id: Date.now().toString() },
            ...state.schedules,
          ],
        })),

      deleteSchedule: (id) =>
        set((state) => ({
          // Removes the schedule with the matching ID
          schedules: state.schedules.filter((s) => s.id !== id),
        })),
    }),
    {
      name: "pocketlyrics-storage", // The database key
      storage: createJSONStorage(() => AsyncStorage), // Use the safe Expo storage
    },
  ),
);
