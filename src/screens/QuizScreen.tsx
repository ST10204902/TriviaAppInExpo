import React, { useState } from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { SafeAreaView } from 'react-native-safe-area-context';
import { RootStackParamList } from '../navigation/AppNavigator';
import { styles } from '../styles/styles';

type Props = NativeStackScreenProps<RootStackParamList, 'Quiz'>;

export default function QuizScreen({ route, navigation }: Props) {
  const { questions, startTime } = route.params;
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [score, setScore] = useState(0);

  const q = questions[index];

  const onNext = () => {
    if (!q || !selected) return;
    if (selected === q.correct) setScore((s) => s + 1);

    if (index === 9) {
      const endTime = Date.now();
      const durationSeconds = Math.floor((endTime - startTime) / 1000);
      navigation.replace('Results', { score, durationSeconds });
    } else {
      setIndex((i) => i + 1);
      setSelected(null);
    }
  };

  if (!q) return null;

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.headerRow}>
        <Text style={styles.progress}>Q {index + 1}/10</Text>
      </View>
      <View style={styles.content}>
        <Text style={styles.question}>{q.question}</Text>
        <View style={styles.options}>
          {q.options.map((opt) => {
            const selectedStyle = selected === opt ? styles.optionSelected : null;
            return (
              <TouchableOpacity
                key={opt}
                onPress={() => setSelected(opt)}
                accessibilityRole="button"
                accessibilityState={{ selected: selected === opt }}
                style={[styles.option, selectedStyle]}
              >
                <Text style={styles.optionText}>{opt}</Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </View>
      <View style={styles.footer}>
        <TouchableOpacity
          onPress={onNext}
          disabled={!selected}
          style={[styles.button, !selected && styles.buttonDisabled]}
        >
          <Text style={styles.buttonText}>{index === 9 ? 'Finish' : 'Next'}</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

