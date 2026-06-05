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
      setFeedback("Enter a city name first.");
      return;
    }
    setCity(trimmed);
    navigation.navigate("Weather");
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        style={styles.content}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <Text style={styles.title}>City Search</Text>
        <Text style={styles.subtitle}>
          Type a city name to update the weather.
        </Text>

        <View style={styles.inputWrapper}>
          <TextInput
            value={query}
            onChangeText={setQuery}
            placeholder="e.g. London"
            placeholderTextColor="#94a3b8"
            style={styles.input}
            autoCapitalize="words"
          />
        </View>

        {feedback ? <Text style={styles.feedback}>{feedback}</Text> : null}

        <TouchableOpacity
          style={styles.button}
          onPress={handleSave}
          activeOpacity={0.85}
        >
          <Text style={styles.buttonText}>Save City</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.linkButton}
          onPress={() => navigation.navigate("Weather")}
          activeOpacity={0.8}
        >
          <Text style={styles.linkText}>Back to Weather</Text>
        </TouchableOpacity>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#2563eb",
  },
  content: {
    flex: 1,
    padding: 24,
    justifyContent: "center",
  },
  title: {
    fontSize: 32,
    fontWeight: "800",
    color: "#ffffff",
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: "#dbeafe",
    marginBottom: 24,
  },
  inputWrapper: {
    backgroundColor: "#ffffff",
    borderRadius: 20,
    padding: 16,
    marginBottom: 16,
  },
  input: {
    fontSize: 16,
    color: "#0f172a",
  },
  feedback: {
    color: "#fde68a",
    marginBottom: 16,
  },
  button: {
    backgroundColor: "#1d4ed8",
    borderRadius: 20,
    paddingVertical: 16,
    alignItems: "center",
    marginBottom: 12,
  },
  buttonText: {
    color: "#ffffff",
    fontWeight: "700",
    fontSize: 16,
  },
  linkButton: {
    alignItems: "center",
    paddingVertical: 14,
  },
  linkText: {
    color: "#dbeafe",
    fontSize: 16,
    textDecorationLine: "underline",
  },
});
