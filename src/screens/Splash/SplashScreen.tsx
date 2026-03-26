import { useEffect, useState } from "react";
import { View, Text, StyleSheet, Dimensions, Image } from "react-native";
import { useRouter } from "expo-router";
import { COLORS, SPACING } from "../../constants/theme";

const { width } = Dimensions.get("window");

export default function SplashScreen() {
  const router = useRouter();
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const fastLoadInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 85) {
          clearInterval(fastLoadInterval);
          return 85; // Hold at 85% while the real loading finishes
        }
        return prev + 5; 
      });
    }, 20);

    const initializeApp = async () => {
      try {
        // TODO: Later, we will put the actual KJV XML loading and MMKV setup here.
        // For now, we simulate a 2-second background task.
        await new Promise((resolve) => setTimeout(resolve, 2000));

        setProgress(100);
      } catch (error) {
        console.error("Failed to initialize app:", error);
        setProgress(100);
      }
    };

    initializeApp();

    return () => clearInterval(fastLoadInterval);
  }, []);

  useEffect(() => {
    if (progress >= 100) {
      const timer = setTimeout(() => {
        router.replace("/(tabs)/home");
      }, 200);
      return () => clearTimeout(timer);
    }
  }, [progress, router]);

  return (
    <View style={styles.container}>
      <View style={styles.centerContent}>
        <Image
          source={require("../../../assets/logo.png")}
          style={styles.logoImage}
          resizeMode="contain"
        />

        <View style={styles.brandContainer}>
          <Text style={styles.title}>
            <Text style={styles.titleDark}>Pocket</Text>
            <Text style={styles.titleBlue}>Lyrics</Text>
          </Text>
          <Text style={styles.subtitle}>Your music, every word.</Text>
        </View>
      </View>

      <View style={styles.loaderContainer}>
        <View style={styles.loaderTextRow}>
          <Text style={styles.loaderText}>INITIALIZING</Text>
          <Text style={styles.loaderText}>{progress}%</Text>
        </View>
        <View style={styles.progressBarBackground}>
          <View style={[styles.progressBarFill, { width: `${progress}%` }]} />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    alignItems: "center",
  },
  centerContent: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingBottom: 60,
  },
  logoImage: {
    width: 250,
    height: 200,
    marginBottom: SPACING.md,
  },
  brandContainer: { alignItems: "center" },
  title: { fontSize: 35, fontWeight: "800", marginBottom: SPACING.sm / 2 },
  titleDark: { color: COLORS.textMain },
  titleBlue: { color: COLORS.primary },
  subtitle: { fontSize: 18, color: COLORS.textMuted, fontWeight: "500" },
  loaderContainer: { position: "absolute", bottom: 80, width: width * 0.6 },
  loaderTextRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: SPACING.sm,
  },
  loaderText: {
    fontSize: 10,
    color: COLORS.textMuted,
    fontWeight: "700",
    letterSpacing: 1,
  },
  progressBarBackground: {
    height: 4,
    backgroundColor: COLORS.progressTrack,
    borderRadius: 2,
    overflow: "hidden",
  },
  progressBarFill: {
    height: "100%",
    backgroundColor: COLORS.primary,
    borderRadius: 2,
  },
});
