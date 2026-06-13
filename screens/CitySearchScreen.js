import { LinearGradient } from "expo-linear-gradient";
import { useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useCity } from "../context/CityContext";

export default function CitySearchScreen({ navigation }) {
  const { city, setCity } = useCity();
  const [query, setQuery] = useState(city || "");
  const [feedback, setFeedback] = useState("");

  const handleSave = () => {
    const trimmed = query.trim();
    if (!trimmed) {
      setFeedback("Please enter a city name first");
      return;
    }
    setCity(trimmed);
    navigation.navigate("Weather");
  };

  return (
    <LinearGradient colors={["#0f172a", "#1e293b"]} style={styles.gradient}>
      <SafeAreaView style={styles.container}>
        <KeyboardAvoidingView
          style={styles.content}
          behavior={Platform.OS === "ios" ? "padding" : "height"}
        >
          <View style={styles.header}>
            <View style={styles.iconContainer}>
              <Text style={styles.headerIcon}>🔍</Text>
            </View>
            <Text style={styles.title}>City Search</Text>
            <Text style={styles.subtitle}>
              Enter a city name to get current weather conditions
            </Text>
          </View>

          <View style={styles.inputCard}>
            <View style={styles.inputWrapper}>
              <Text style={styles.inputIcon}>📍</Text>
              <TextInput
                value={query}
                onChangeText={(text) => {
                  setQuery(text);
                  setFeedback("");
                }}
                placeholder="e.g., London, Tokyo, New York"
                placeholderTextColor="#64748b"
                style={styles.input}
                autoCapitalize="words"
                autoCorrect={false}
              />
            </View>

            {feedback ? (
              <View style={styles.feedbackContainer}>
                <Text style={styles.feedbackIcon}>⚠️</Text>
                <Text style={styles.feedback}>{feedback}</Text>
              </View>
            ) : null}
          </View>

          <TouchableOpacity
            style={styles.button}
            onPress={handleSave}
            activeOpacity={0.85}
          >
            <LinearGradient
              colors={["#3b82f6", "#2563eb"]}
              style={styles.buttonGradient}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
            >
              <Text style={styles.buttonIcon}>💾</Text>
              <Text style={styles.buttonText}>Save City</Text>
            </LinearGradient>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.linkButton}
            onPress={() => navigation.navigate("Weather")}
            activeOpacity={0.7}
          >
            <Text style={styles.linkText}>← Back to Weather</Text>
          </TouchableOpacity>

          {city && (
            <View style={styles.currentCityContainer}>
              <Text style={styles.currentCityLabel}>Currently selected:</Text>
              <Text style={styles.currentCityValue}>{city}</Text>
            </View>
          )}
        </KeyboardAvoidingView>
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  gradient: {
    flex: 1,
  },
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    padding: 24,
    justifyContent: "center",
  },
  header: {
    alignItems: "center",
    marginBottom: 40,
  },
  iconContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: "rgba(59,130,246,0.15)",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 20,
    borderWidth: 1,
    borderColor: "rgba(59,130,246,0.3)",
  },
  headerIcon: {
    fontSize: 40,
  },
  title: {
    fontSize: 34,
    fontWeight: "800",
    color: "#ffffff",
    marginBottom: 12,
    letterSpacing: -0.5,
    textAlign: "center",
  },
  subtitle: {
    fontSize: 15,
    color: "#94a3b8",
    textAlign: "center",
    lineHeight: 22,
    paddingHorizontal: 20,
  },
  inputCard: {
    backgroundColor: "rgba(30,41,59,0.8)",
    borderRadius: 24,
    padding: 20,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: "rgba(59,130,246,0.2)",
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 8 },
    elevation: 8,
  },
  inputWrapper: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(15,23,42,0.6)",
    borderRadius: 16,
    paddingHorizontal: 16,
    paddingVertical: 4,
    borderWidth: 1,
    borderColor: "rgba(59,130,246,0.2)",
  },
  inputIcon: {
    fontSize: 20,
    marginRight: 12,
    color: "#60a5fa",
  },
  input: {
    flex: 1,
    fontSize: 16,
    color: "#f1f5f9",
    paddingVertical: 14,
    fontWeight: "500",
  },
  feedbackContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 16,
    padding: 12,
    backgroundColor: "rgba(239,68,68,0.1)",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "rgba(239,68,68,0.3)",
  },
  feedbackIcon: {
    fontSize: 16,
    marginRight: 10,
  },
  feedback: {
    flex: 1,
    color: "#fca5a5",
    fontSize: 14,
    fontWeight: "500",
  },
  button: {
    borderRadius: 24,
    overflow: "hidden",
    marginBottom: 16,
    shadowColor: "#3b82f6",
    shadowOpacity: 0.4,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
    elevation: 6,
  },
  buttonGradient: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 16,
    gap: 10,
  },
  buttonIcon: {
    fontSize: 18,
    color: "#ffffff",
  },
  buttonText: {
    color: "#ffffff",
    fontWeight: "700",
    fontSize: 16,
    letterSpacing: 0.5,
  },
  linkButton: {
    alignItems: "center",
    paddingVertical: 14,
  },
  linkText: {
    color: "#60a5fa",
    fontSize: 15,
    fontWeight: "600",
  },
  currentCityContainer: {
    marginTop: 32,
    paddingTop: 20,
    borderTopWidth: 1,
    borderTopColor: "rgba(59,130,246,0.2)",
    alignItems: "center",
  },
  currentCityLabel: {
    fontSize: 12,
    color: "#64748b",
    fontWeight: "600",
    letterSpacing: 0.5,
    marginBottom: 6,
    textTransform: "uppercase",
  },
  currentCityValue: {
    fontSize: 16,
    color: "#60a5fa",
    fontWeight: "700",
  },
});
