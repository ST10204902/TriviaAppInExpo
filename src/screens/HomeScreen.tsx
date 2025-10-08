import React, { useState } from "react";
import { ActivityIndicator, Text, TouchableOpacity, View } from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { SafeAreaView } from "react-native-safe-area-context";
import { fetchQuestionsWithRetry } from "../services/trivia";
import { RootStackParamList } from "../navigation/AppNavigator";
import { styles } from "../styles/styles";
import { StatusBar } from "expo-status-bar";

type Props = NativeStackScreenProps<RootStackParamList, "Home">;

export default function HomeScreen({ navigation }: Props) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const startGame = async () => {
    setError(null);
    setLoading(true);
    try {
      const questions = await fetchQuestionsWithRetry();
      navigation.navigate("Quiz", { questions, startTime: Date.now() });
    } catch (e: any) {
      setError(e?.message ?? "Failed to load quiz");
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.center}>
        <Text style={styles.title}>Trivia Quiz</Text>
        <Text style={styles.subtitle}>10 questions • Mixed difficulty</Text>
        {error ? <Text style={styles.error}>{error}</Text> : null}
        <TouchableOpacity
          onPress={startGame}
          disabled={loading}
          accessibilityLabel="Start quiz"
          style={[styles.button, loading && styles.buttonDisabled]}
        >
          {loading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text style={styles.buttonText}>Start</Text>
          )}
        </TouchableOpacity>
      </View>
      <StatusBar style="auto" />
    </SafeAreaView>
  );
}
