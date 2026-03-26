import { Tabs, useRouter } from "expo-router";
import { View, StyleSheet, TouchableOpacity } from "react-native";
import { Home, Cast, Play, Library, Settings } from "lucide-react-native";
import { COLORS } from "../../src/constants/theme";

function BroadcastButton({ onPress }: { onPress: () => void }) {
  return (
    <TouchableOpacity
      style={styles.broadcastButtonContainer}
      onPress={onPress}
      activeOpacity={0.8}
    >
      <View style={styles.broadcastButton}>
        <Play
          size={28}
          color={COLORS.background}
          fill={COLORS.background}
          style={styles.playIcon}
        />
      </View>
    </TouchableOpacity>
  );
}

export default function TabLayout() {
  const router = useRouter();

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: styles.tabBar,
        tabBarActiveTintColor: COLORS.primary,
        tabBarInactiveTintColor: COLORS.textMuted,
        tabBarShowLabel: true,
        tabBarLabelStyle: {
          fontSize: 10,
          fontWeight: "bold",
          paddingBottom: 5,
        },
      }}
    >
      <Tabs.Screen
        name="home"
        options={{
          title: "Home",
          tabBarIcon: ({ color }) => <Home size={24} color={color} />,
        }}
      />

      <Tabs.Screen
        name="library"
        options={{
          title: "Library",
          tabBarIcon: ({ color }) => <Library size={24} color={color} />,
        }}
      />

      <Tabs.Screen
        name="broadcast"
        options={{
          tabBarButton: () => (
            <BroadcastButton
              onPress={() => {
                console.log("Launch Broadcast Mode!");
                // router.push('/broadcast');
              }}
            />
          ),
        }}
      />

      <Tabs.Screen
        name="remote"
        options={{
          title: "Remote",
          tabBarIcon: ({ color }) => <Cast size={24} color={color} />,
        }}
      />
      <Tabs.Screen
        name="settings"
        options={{
          title: "Settings",
          tabBarIcon: ({ color }) => <Settings size={24} color={color} />,
        }}
      />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: COLORS.background,
    borderTopWidth: 1,
    borderTopColor: COLORS.progressTrack,
    height: 70,
    paddingTop: 5,
  },
  broadcastButtonContainer: {
    top: -20,
    justifyContent: "center",
    alignItems: "center",
  },
  broadcastButton: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: COLORS.primary,
    justifyContent: "center",
    alignItems: "center",
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 8,
    borderWidth: 4,
    borderColor: COLORS.background,
  },
  playIcon: {
    marginLeft: 4,
  },
});
