// app/(tabs)/remote.tsx
import { View, Text, StyleSheet } from "react-native";
export default function RemoteTab() {
  return (
    <View style={styles.container}>
      <Text>Remote Connections</Text>
    </View>
  );
}
const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center" },
});
