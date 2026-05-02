import { StatusBar } from 'expo-status-bar';
import { useCallback, useMemo, useState } from 'react';
import {
  Platform,
  Pressable,
  ScrollView,
  StatusBar as RNStatusBar,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { QUIZ_QUESTIONS } from './src/data/questions';

type Phase = 'quiz' | 'results';

export default function App() {
  const [phase, setPhase] = useState<Phase>('quiz');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);

  const total = QUIZ_QUESTIONS.length;
  const current = QUIZ_QUESTIONS[currentIndex];
  const progress = useMemo(
    () => (currentIndex + 1) / total,
    [currentIndex, total],
  );

  const submitAnswer = useCallback(
    (choice: boolean) => {
      const isCorrect = choice === current.correctAnswer;
      const nextScore = score + (isCorrect ? 1 : 0);
      const isLast = currentIndex >= total - 1;

      if (isLast) {
        setScore(nextScore);
        setPhase('results');
        return;
      }

      setScore(nextScore);
      setCurrentIndex((i) => i + 1);
    },
    [current.correctAnswer, currentIndex, score, total],
  );

  const restart = useCallback(() => {
    setPhase('quiz');
    setCurrentIndex(0);
    setScore(0);
  }, []);

  const topInset =
    Platform.OS === 'android' ? (RNStatusBar.currentHeight ?? 0) + 8 : 52;

  if (phase === 'results') {
    const percent = Math.round((score / total) * 100);
    return (
      <View style={[styles.root, { paddingTop: topInset }]}>
        <StatusBar style="light" />
        <ScrollView
          contentContainerStyle={styles.resultsScroll}
          showsVerticalScrollIndicator={false}
        >
          <Text style={styles.badge}>Hoàn thành</Text>
          <Text style={styles.resultsTitle}>Kết quả quiz</Text>
          <View style={styles.scoreCircle}>
            <Text style={styles.scoreValue}>{score}</Text>
            <Text style={styles.scoreSlash}>/ {total}</Text>
          </View>
          <Text style={styles.percent}>{percent}% câu đúng</Text>
          <Text style={styles.feedback}>
            {percent >= 80
              ? 'Xuất sắc! Kiến thức của bạn rất vững.'
              : percent >= 50
                ? 'Khá tốt — còn vài điểm cần ôn thêm.'
                : 'Hãy thử lại để củng cố kiến thức nhé.'}
          </Text>
          <Pressable
            style={({ pressed }) => [
              styles.primaryBtn,
              pressed && styles.primaryBtnPressed,
            ]}
            onPress={restart}
          >
            <Text style={styles.primaryBtnText}>Làm lại quiz</Text>
          </Pressable>
        </ScrollView>
      </View>
    );
  }

  return (
    <View style={[styles.root, { paddingTop: topInset }]}>
      <StatusBar style="light" />
      <View style={styles.header}>
        <Text style={styles.appTitle}>Quiz App</Text>
        <Text style={styles.subtitle}>Đúng / Sai</Text>
      </View>

      <View style={styles.metaRow}>
        <Text style={styles.metaText}>
          Câu {currentIndex + 1} / {total}
        </Text>
        <Text style={styles.metaText}>Điểm: {score}</Text>
      </View>
      <View style={styles.progressTrack}>
        <View style={[styles.progressFill, { width: `${progress * 100}%` }]} />
      </View>

      <View style={styles.card}>
        <Text style={styles.questionLabel}>Câu hỏi</Text>
        <Text style={styles.questionText}>{current.text}</Text>
      </View>

      <View style={styles.actions}>
        <Pressable
          style={({ pressed }) => [
            styles.answerBtn,
            styles.trueBtn,
            pressed && styles.answerBtnPressed,
          ]}
          onPress={() => submitAnswer(true)}
        >
          <Text style={styles.answerBtnText}>Đúng</Text>
        </Pressable>
        <Pressable
          style={({ pressed }) => [
            styles.answerBtn,
            styles.falseBtn,
            pressed && styles.answerBtnPressed,
          ]}
          onPress={() => submitAnswer(false)}
        >
          <Text style={styles.answerBtnText}>Sai</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#0f172a',
    paddingHorizontal: 20,
    paddingBottom: 28,
  },
  header: {
    marginBottom: 20,
  },
  appTitle: {
    fontSize: 28,
    fontWeight: '700',
    color: '#f8fafc',
    letterSpacing: -0.5,
  },
  subtitle: {
    marginTop: 4,
    fontSize: 15,
    color: '#94a3b8',
  },
  metaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  metaText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#cbd5e1',
  },
  progressTrack: {
    height: 6,
    borderRadius: 999,
    backgroundColor: '#1e293b',
    overflow: 'hidden',
    marginBottom: 24,
  },
  progressFill: {
    height: '100%',
    borderRadius: 999,
    backgroundColor: '#38bdf8',
  },
  card: {
    backgroundColor: '#1e293b',
    borderRadius: 16,
    padding: 20,
    borderWidth: 1,
    borderColor: '#334155',
    marginBottom: 'auto',
  },
  questionLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: '#38bdf8',
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: 12,
  },
  questionText: {
    fontSize: 18,
    lineHeight: 28,
    color: '#f1f5f9',
    fontWeight: '500',
  },
  actions: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 24,
  },
  answerBtn: {
    flex: 1,
    paddingVertical: 16,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  trueBtn: {
    backgroundColor: '#059669',
  },
  falseBtn: {
    backgroundColor: '#dc2626',
  },
  answerBtnPressed: {
    opacity: 0.88,
    transform: [{ scale: 0.98 }],
  },
  answerBtnText: {
    color: '#fff',
    fontSize: 17,
    fontWeight: '700',
  },
  resultsScroll: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingVertical: 24,
  },
  badge: {
    alignSelf: 'center',
    backgroundColor: '#1e293b',
    color: '#38bdf8',
    overflow: 'hidden',
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 999,
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 0.5,
    marginBottom: 16,
  },
  resultsTitle: {
    fontSize: 26,
    fontWeight: '700',
    color: '#f8fafc',
    textAlign: 'center',
    marginBottom: 28,
  },
  scoreCircle: {
    alignSelf: 'center',
    width: 160,
    height: 160,
    borderRadius: 80,
    backgroundColor: '#1e293b',
    borderWidth: 3,
    borderColor: '#38bdf8',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  scoreValue: {
    fontSize: 48,
    fontWeight: '800',
    color: '#f8fafc',
  },
  scoreSlash: {
    fontSize: 16,
    color: '#94a3b8',
    marginTop: -4,
  },
  percent: {
    fontSize: 20,
    fontWeight: '600',
    color: '#e2e8f0',
    textAlign: 'center',
    marginBottom: 16,
  },
  feedback: {
    fontSize: 16,
    lineHeight: 24,
    color: '#94a3b8',
    textAlign: 'center',
    marginBottom: 32,
    paddingHorizontal: 8,
  },
  primaryBtn: {
    backgroundColor: '#38bdf8',
    paddingVertical: 16,
    borderRadius: 14,
    alignItems: 'center',
  },
  primaryBtnPressed: {
    opacity: 0.9,
  },
  primaryBtnText: {
    color: '#0f172a',
    fontSize: 17,
    fontWeight: '700',
  },
});
