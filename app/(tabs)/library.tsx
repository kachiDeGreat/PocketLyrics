// app/(tabs)/library.tsx
import { View, Text, StyleSheet } from "react-native";
export default function LibraryTab() {
  return (
    <View style={styles.container}>
      <Text>Library (Songs & Bible)</Text>
    </View>
  );
}
const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center" },
});
