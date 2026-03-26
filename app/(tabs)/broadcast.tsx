// app/(tabs)/broadcast.tsx
import { View, Text, StyleSheet } from "react-native";
import { COLORS } from "../../src/constants/theme";

export default function BroadcastScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Broadcast Mode Active 🚀</Text>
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
  text: { fontSize: 20, fontWeight: "bold", color: COLORS.primary },
});
