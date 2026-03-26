import { View, Text, StyleSheet } from "react-native";
import { COLORS } from "../../constants/theme";

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Welcome to the War Room</Text>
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
    color: COLORS.textMain,
    fontSize: 18,
    fontWeight: "bold",
  },
});
