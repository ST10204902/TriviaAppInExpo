import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { SafeAreaView } from 'react-native-safe-area-context';
import { RootStackParamList } from '../navigation/AppNavigator';
import { styles } from '../styles/styles';
import { formatTimeMMSS } from '../services/trivia';
import { StatusBar } from 'expo-status-bar';

type Props = NativeStackScreenProps<RootStackParamList, 'Results'>;

export default function ResultsScreen({ route, navigation }: Props) {
  const { score, durationSeconds } = route.params;

  const goHome = () => {
    navigation.reset({ index: 0, routes: [{ name: 'Home' }] });
  };

  const playAgain = () => {
    goHome();
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.center}>
        <Text style={styles.title}>Results</Text>
        <Text style={styles.score}>Score: {score}/10</Text>
        <Text style={styles.subtitle}>Time: {formatTimeMMSS(durationSeconds)}</Text>
        <TouchableOpacity onPress={playAgain} style={styles.button} accessibilityLabel="Play again">
          <Text style={styles.buttonText}>Play Again</Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={goHome}
          style={[styles.button, styles.secondaryButton]}
          accessibilityLabel="Back to Home"
        >
          <Text style={styles.secondaryButtonText}>Home</Text>
        </TouchableOpacity>
      </View>
      <StatusBar style="auto" />
    </SafeAreaView>
  );
}

