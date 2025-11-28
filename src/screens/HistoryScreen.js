import React, { useState, useContext } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Modal,
  Image,
  Dimensions
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import * as Speech from 'expo-speech';
import { ThemeContext } from '../theme';

const { width } = Dimensions.get('window');

const historySections = [
  {
    id: 1,
    title: 'Origins & Evolution',
    icon: 'hourglass-outline',
    expanded: false,
    content: `Bharatanatyam is one of the oldest classical dance forms of India, tracing its origins back over 2000 years to the ancient temples of Tamil Nadu. The dance was originally called "Sadir" or "Dasi Attam" and was performed by Devadasis (temple dancers) as a form of worship.

The dance form evolved from the Natya Shastra, an ancient Sanskrit text on performing arts written by sage Bharata Muni around 200 BCE. This text laid down the foundational principles of Indian classical dance.

During the medieval period, Bharatanatyam flourished in the temples of South India, particularly in Tamil Nadu, where it was preserved and passed down through generations of Devadasis.`,
    image: null,
  },
  {
    id: 2,
    title: 'The Revival Movement',
    icon: 'rose-outline',
    expanded: false,
    content: `The 19th and early 20th centuries marked a dark period for Bharatanatyam. British colonial rule and social reform movements led to the decline of the Devadasi system, and the dance form faced near extinction.

However, the early 20th century saw a remarkable revival led by visionaries like Rukmini Devi Arundale (1904-1986) and E. Krishna Iyer (1897-1968). They recognized the artistic and cultural value of Bharatanatyam and worked tirelessly to reform and revitalize it.

Rukmini Devi, in particular, played a pivotal role by:
- Establishing Kalakshetra in 1936, a renowned institution for Bharatanatyam
- Removing the stigma associated with the dance form
- Restructuring performances for modern audiences
- Emphasizing spirituality and artistic expression

This revival transformed Bharatanatyam from a temple ritual into a respected classical art form performed on stages worldwide.`,
    image: null,
  },
  {
    id: 3,
    title: 'Key Elements',
    icon: 'apps-outline',
    expanded: false,
    content: `Bharatanatyam is characterized by its unique combination of three elements:

**Nritta (Pure Dance):** Abstract, rhythmic movements without storytelling. The dancer creates geometric patterns, emphasizing footwork, hand gestures, and body movements.

**Nritya (Expressive Dance):** Dance that conveys emotions and stories through facial expressions (Abhinaya), hand gestures (Mudras), and body language. The dancer interprets poetry and songs.

**Natya (Dramatic Element):** The theatrical aspect where the dancer embodies different characters and narratives, telling stories from Indian mythology and literature.

The dance is accompanied by Carnatic music, with instruments like the mridangam, veena, flute, and violin, along with vocal renditions of classical compositions.`,
    image: null,
  },
  {
    id: 4,
    title: 'Global Recognition',
    icon: 'earth-outline',
    expanded: false,
    content: `Today, Bharatanatyam has achieved global recognition and is performed in countries around the world. It has been declared an Intangible Cultural Heritage by UNESCO, recognizing its significance to humanity's cultural heritage.

Modern practitioners continue to innovate while maintaining the traditional techniques and spiritual essence. The dance form has also influenced other art forms and has been adapted for contemporary themes and fusion performances.

Educational institutions worldwide now offer Bharatanatyam as part of their curriculum, ensuring its preservation and propagation for future generations.`,
    image: null,
  },
];

const famousDancers = [
  {
    id: 1,
    name: 'Rukmini Devi Arundale',
    period: '1904-1986',
    achievement: 'Revival Pioneer & Founder of Kalakshetra',
    description: 'Credited with reviving and reforming Bharatanatyam in the 20th century. She removed the social stigma and established it as a respected classical art form.',
  },
  {
    id: 2,
    name: 'Balasaraswati',
    period: '1918-1984',
    achievement: 'Legendary Exponent',
    description: 'Renowned for her exceptional Abhinaya (expressive dance) and emotional depth. She was one of the greatest Bharatanatyam dancers of all time.',
  },
  {
    id: 3,
    name: 'Yamini Krishnamurthy',
    period: '1940-present',
    achievement: 'Padma Vibhushan Awardee',
    description: 'Known for her graceful movements and technical precision. She has performed globally and received numerous prestigious awards.',
  },
  {
    id: 4,
    name: 'Padma Subrahmanyam',
    period: '1943-present',
    achievement: 'Researcher & Innovator',
    description: 'Notable for her research in dance sculptures and reconstruction of ancient dance movements. She founded Nrithyodaya.',
  },
];

const quizQuestions = [
  {
    id: 1,
    question: 'What ancient text forms the foundation of Bharatanatyam?',
    options: ['Mahabharata', 'Natya Shastra', 'Ramayana', 'Upanishads'],
    correct: 1,
  },
  {
    id: 2,
    question: 'Who is credited with the revival of Bharatanatyam?',
    options: ['Balasaraswati', 'Rukmini Devi Arundale', 'Padma Subrahmanyam', 'Yamini Krishnamurthy'],
    correct: 1,
  },
  {
    id: 3,
    question: 'What are the three main elements of Bharatanatyam?',
    options: [
      'Nritta, Nritya, Natya',
      'Tandava, Lasya, Abhinaya',
      'Mudra, Adavu, Jati',
      'Sollukattu, Sarukkal, Kuthu',
    ],
    correct: 0,
  },
  {
    id: 4,
    question: 'Where did Bharatanatyam originate?',
    options: ['Kerala', 'Tamil Nadu', 'Karnataka', 'Andhra Pradesh'],
    correct: 1,
  },
];

export default function HistoryScreen() {
  const { theme, isDark, fontScale } = useContext(ThemeContext);
  const [sections, setSections] = useState(historySections);
  const [selectedDancer, setSelectedDancer] = useState(null);
  const [showQuiz, setShowQuiz] = useState(false);
  const [currentQuiz, setCurrentQuiz] = useState(0);
  const [quizAnswers, setQuizAnswers] = useState([]);
  const [showQuizResult, setShowQuizResult] = useState(false);

  const toggleSection = (id) => {
    setSections(sections.map(s =>
      s.id === id ? { ...s, expanded: !s.expanded } : s
    ));
  };

  const speakContent = (text) => {
    Speech.stop();
    Speech.speak(text, {
      language: 'en',
      pitch: 1.0,
      rate: 0.9,
    });
  };

  const startQuiz = () => {
    setShowQuiz(true);
    setCurrentQuiz(0);
    setQuizAnswers([]);
    setShowQuizResult(false);
  };

  const answerQuiz = (answerIndex) => {
    const newAnswers = [...quizAnswers, answerIndex];
    setQuizAnswers(newAnswers);

    if (currentQuiz < quizQuestions.length - 1) {
      setTimeout(() => {
        setCurrentQuiz(currentQuiz + 1);
      }, 500);
    } else {
      setTimeout(() => {
        setShowQuizResult(true);
      }, 500);
    }
  };

  const getQuizScore = () => {
    return quizAnswers.filter((answer, index) => 
      answer === quizQuestions[index].correct
    ).length;
  };

  const styles = StyleSheet.create({
    container: {
      flex: 1,
    },
    scrollContent: {
      padding: 20,
      paddingBottom: 40,
    },
    header: {
      alignItems: 'center',
      marginBottom: 24,
    },
    title: {
      fontSize: 32 * fontScale,
      fontWeight: '700',
      color: theme.colors.maroon,
      fontFamily: 'serif',
      marginBottom: 8,
      textAlign: 'center',
    },
    subtitle: {
      fontSize: 14 * fontScale,
      color: theme.colors.textSecondary,
      textAlign: 'center',
    },
    section: {
      backgroundColor: theme.colors.card,
      borderRadius: 12,
      marginBottom: 16,
      overflow: 'hidden',
      borderWidth: 1,
      borderColor: theme.colors.border,
      elevation: 2,
      shadowColor: theme.colors.shadow,
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 4,
    },
    sectionHeader: {
      flexDirection: 'row',
      alignItems: 'center',
      padding: 16,
    },
    sectionIcon: {
      marginRight: 12,
    },
    sectionTitle: {
      flex: 1,
      fontSize: 18 * fontScale,
      fontWeight: '600',
      color: theme.colors.text,
    },
    sectionContent: {
      padding: 16,
      paddingTop: 0,
    },
    sectionText: {
      fontSize: 15 * fontScale,
      lineHeight: 24 * fontScale,
      color: theme.colors.text,
      marginBottom: 12,
    },
    audioButton: {
      backgroundColor: theme.colors.maroon,
      padding: 8,
      borderRadius: 20,
      marginTop: 8,
    },
    sectionTitle2: {
      fontSize: 22 * fontScale,
      fontWeight: '700',
      color: theme.colors.maroon,
      marginTop: 32,
      marginBottom: 16,
    },
    dancerCard: {
      backgroundColor: theme.colors.card,
      borderRadius: 12,
      padding: 16,
      marginBottom: 12,
      borderWidth: 1,
      borderColor: theme.colors.border,
      elevation: 2,
      shadowColor: theme.colors.shadow,
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 4,
    },
    dancerName: {
      fontSize: 18 * fontScale,
      fontWeight: '700',
      color: theme.colors.maroon,
      marginBottom: 4,
    },
    dancerPeriod: {
      fontSize: 14 * fontScale,
      color: theme.colors.gold,
      fontWeight: '600',
      marginBottom: 8,
    },
    dancerAchievement: {
      fontSize: 14 * fontScale,
      fontWeight: '600',
      color: theme.colors.text,
      marginBottom: 8,
    },
    dancerDescription: {
      fontSize: 14 * fontScale,
      color: theme.colors.textSecondary,
      lineHeight: 20 * fontScale,
    },
    quizButton: {
      backgroundColor: theme.colors.gold,
      padding: 16,
      borderRadius: 12,
      alignItems: 'center',
      marginTop: 16,
      elevation: 3,
      shadowColor: theme.colors.shadow,
      shadowOffset: { width: 0, height: 3 },
      shadowOpacity: 0.3,
      shadowRadius: 5,
    },
    quizButtonText: {
      fontSize: 18 * fontScale,
      fontWeight: '700',
      color: theme.colors.black,
    },
    modalContainer: {
      flex: 1,
      backgroundColor: 'rgba(0,0,0,0.8)',
      justifyContent: 'center',
      alignItems: 'center',
      padding: 20,
    },
    modalContent: {
      backgroundColor: theme.colors.card,
      borderRadius: 20,
      padding: 24,
      width: '100%',
      maxHeight: '80%',
      elevation: 10,
      shadowColor: theme.colors.shadow,
      shadowOffset: { width: 0, height: 5 },
      shadowOpacity: 0.5,
      shadowRadius: 10,
    },
    modalTitle: {
      fontSize: 24 * fontScale,
      fontWeight: '700',
      color: theme.colors.maroon,
      marginBottom: 20,
      textAlign: 'center',
    },
    quizQuestion: {
      fontSize: 18 * fontScale,
      fontWeight: '600',
      color: theme.colors.text,
      marginBottom: 20,
    },
    quizOption: {
      backgroundColor: theme.colors.background,
      padding: 16,
      borderRadius: 12,
      marginBottom: 12,
      borderWidth: 2,
      borderColor: theme.colors.border,
    },
    quizOptionSelected: {
      borderColor: theme.colors.maroon,
      backgroundColor: theme.colors.maroon + '20',
    },
    quizOptionCorrect: {
      borderColor: theme.colors.success,
      backgroundColor: theme.colors.success + '20',
    },
    quizOptionWrong: {
      borderColor: theme.colors.error,
      backgroundColor: theme.colors.error + '20',
    },
    quizOptionText: {
      fontSize: 16 * fontScale,
      color: theme.colors.text,
    },
    quizResult: {
      alignItems: 'center',
      padding: 20,
    },
    quizScore: {
      fontSize: 48 * fontScale,
      fontWeight: '700',
      color: theme.colors.maroon,
      marginBottom: 8,
    },
    quizScoreText: {
      fontSize: 18 * fontScale,
      color: theme.colors.text,
      textAlign: 'center',
      marginBottom: 20,
    },
    closeButton: {
      backgroundColor: theme.colors.maroon,
      padding: 14,
      borderRadius: 12,
      alignItems: 'center',
      marginTop: 20,
    },
    closeButtonText: {
      fontSize: 16 * fontScale,
      fontWeight: '600',
      color: theme.colors.white,
    },
  });

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background }]} edges={['bottom']}>
      <ScrollView 
        style={styles.container}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <Text style={styles.title}>History of Bharatanatyam</Text>
          <Text style={styles.subtitle}>A Journey Through Centuries</Text>
        </View>

        {sections.map((section) => (
          <View key={section.id} style={styles.section}>
            <TouchableOpacity
              style={styles.sectionHeader}
              onPress={() => toggleSection(section.id)}
            >
              <Ionicons
                name={section.icon}
                size={24}
                color={theme.colors.maroon}
                style={styles.sectionIcon}
              />
              <Text style={styles.sectionTitle}>{section.title}</Text>
              <Ionicons
                name={section.expanded ? 'chevron-up' : 'chevron-down'}
                size={24}
                color={theme.colors.textSecondary}
              />
            </TouchableOpacity>

            {section.expanded && (
              <View style={styles.sectionContent}>
                <Text style={styles.sectionText}>{section.content}</Text>
                <TouchableOpacity
                  style={styles.audioButton}
                  onPress={() => speakContent(section.content)}
                >
                  <Ionicons name="volume-high" size={20} color={theme.colors.white} />
                </TouchableOpacity>
              </View>
            )}
          </View>
        ))}

        <Text style={styles.sectionTitle2}>🌟 Famous Dancers</Text>
        {famousDancers.map((dancer) => (
          <TouchableOpacity
            key={dancer.id}
            style={styles.dancerCard}
            onPress={() => setSelectedDancer(dancer)}
          >
            <Text style={styles.dancerName}>{dancer.name}</Text>
            <Text style={styles.dancerPeriod}>{dancer.period}</Text>
            <Text style={styles.dancerAchievement}>{dancer.achievement}</Text>
            <Text style={styles.dancerDescription}>{dancer.description}</Text>
          </TouchableOpacity>
        ))}

        <TouchableOpacity style={styles.quizButton} onPress={startQuiz}>
          <Ionicons name="trophy" size={24} color={theme.colors.black} />
          <Text style={styles.quizButtonText}>Take Quiz: Test Your Knowledge</Text>
        </TouchableOpacity>
      </ScrollView>

      {/* Quiz Modal */}
      <Modal
        visible={showQuiz}
        transparent={true}
        animationType="slide"
        onRequestClose={() => setShowQuiz(false)}
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            {!showQuizResult ? (
              <>
                <Text style={styles.modalTitle}>
                  Question {currentQuiz + 1} of {quizQuestions.length}
                </Text>
                <Text style={styles.quizQuestion}>
                  {quizQuestions[currentQuiz].question}
                </Text>
                {quizQuestions[currentQuiz].options.map((option, index) => {
                  const selected = quizAnswers[currentQuiz] === index;
                  const isCorrect = index === quizQuestions[currentQuiz].correct;
                  const showAnswer = selected || (quizAnswers.length > currentQuiz);
                  
                  return (
                    <TouchableOpacity
                      key={index}
                      style={[
                        styles.quizOption,
                        selected && styles.quizOptionSelected,
                        showAnswer && isCorrect && styles.quizOptionCorrect,
                        showAnswer && selected && !isCorrect && styles.quizOptionWrong,
                      ]}
                      onPress={() => answerQuiz(index)}
                      disabled={quizAnswers.length > currentQuiz}
                    >
                      <Text style={styles.quizOptionText}>{option}</Text>
                    </TouchableOpacity>
                  );
                })}
              </>
            ) : (
              <View style={styles.quizResult}>
                <Text style={styles.modalTitle}>Quiz Complete!</Text>
                <Text style={styles.quizScore}>{getQuizScore()}/{quizQuestions.length}</Text>
                <Text style={styles.quizScoreText}>
                  {getQuizScore() === quizQuestions.length
                    ? 'Perfect! You\'re a Bharatanatyam expert! 🎉'
                    : getQuizScore() >= quizQuestions.length / 2
                    ? 'Great job! Keep learning! 👏'
                    : 'Good effort! Review the history section and try again! 📚'}
                </Text>
                <TouchableOpacity
                  style={styles.closeButton}
                  onPress={() => {
                    setShowQuiz(false);
                    setShowQuizResult(false);
                  }}
                >
                  <Text style={styles.closeButtonText}>Close</Text>
                </TouchableOpacity>
              </View>
            )}
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}
