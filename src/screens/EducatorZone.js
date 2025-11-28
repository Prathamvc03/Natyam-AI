import React, { useState, useContext } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Modal,
  FlatList,
  TextInput
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import * as Speech from 'expo-speech';
import { ThemeContext } from '../theme';

const teachingTips = [
  {
    id: 1,
    title: 'Beginner Foundation',
    icon: 'book-outline',
    category: 'Foundations',
    content: `Start with basic Adavus (steps) and gradually build complexity. Focus on proper posture (Araimandi) and hand positioning. Use mirrors for students to see their alignment. Break down complex movements into smaller components. Practice with metronome for rhythm accuracy.`,
    priority: 'high',
  },
  {
    id: 2,
    title: 'Mudra Mastery',
    icon: 'hand-right-outline',
    category: 'Technique',
    content: `Teach mudras systematically - start with Asamyuta Hastas (single hand gestures) before Samyuta Hastas (combined gestures). Use storytelling to help students remember mudras. Practice mudras separately before integrating with dance. Create memory games and quizzes for mudra recognition.`,
    priority: 'high',
  },
  {
    id: 3,
    title: 'Abhinaya (Expression)',
    icon: 'happy-outline',
    category: 'Expression',
    content: `Abhinaya requires emotional connection. Use storytelling sessions before dance practice. Encourage students to express emotions naturally first, then stylize. Practice facial expressions separately - eyebrows, eyes, mouth coordination. Use mirrors extensively for self-correction.`,
    priority: 'medium',
  },
  {
    id: 4,
    title: 'Rhythm & Music',
    icon: 'musical-notes-outline',
    category: 'Music',
    content: `Develop strong sense of rhythm (Taal). Clap along with music before dancing. Practice Jathis (rhythmic patterns) separately. Use vocal Sollukattu (rhythmic syllables) for footwork. Gradually increase tempo only when basic rhythm is mastered.`,
    priority: 'high',
  },
  {
    id: 5,
    title: 'Performance Preparation',
    icon: 'stage-outline',
    category: 'Performance',
    content: `Prepare students for stage performances gradually. Start with small group presentations. Practice stage positioning and awareness. Work on entrance, stage presence, and exit. Build confidence through positive reinforcement. Prepare for stage fright with breathing exercises.`,
    priority: 'medium',
  },
  {
    id: 6,
    title: 'Individual Attention',
    icon: 'people-outline',
    category: 'Teaching Methods',
    content: `Every student learns differently - adapt teaching style. Identify each student's strengths and weaknesses. Provide personalized feedback after each session. Use peer learning - advanced students help beginners. Regular one-on-one check-ins are essential.`,
    priority: 'high',
  },
];

const lessonPlans = [
  {
    id: 1,
    title: 'Introduction to Bharatanatyam',
    duration: '4 weeks',
    level: 'Beginner',
    objectives: [
      'Understand history and origins',
      'Learn basic posture (Araimandi)',
      'Master 5 basic Adavus',
      'Introduction to basic mudras',
    ],
    resources: [
      'Historical overview presentation',
      'Posture demonstration videos',
      'Adavu practice sheets',
      'Mudra reference guide',
    ],
  },
  {
    id: 2,
    title: 'Adavu Series - Tatta Adavu',
    duration: '6 weeks',
    level: 'Beginner',
    objectives: [
      'Master all 8 variations of Tatta Adavu',
      'Coordinate hand movements with footwork',
      'Maintain rhythm and timing',
      'Develop strength and flexibility',
    ],
    resources: [
      'Step-by-step video tutorials',
      'Rhythm practice tracks',
      'Progress checklist',
      'Common mistakes guide',
    ],
  },
  {
    id: 3,
    title: 'Mudras - Asamyuta Hastas',
    duration: '8 weeks',
    level: 'Intermediate',
    objectives: [
      'Learn all 28 Asamyuta Hastas',
      'Understand meanings and applications',
      'Practice transitions between mudras',
      'Create simple mudra sequences',
    ],
    resources: [
      'Mudra dictionary with meanings',
      'Practice flashcards',
      'Video demonstrations',
      'Memory exercises',
    ],
  },
  {
    id: 4,
    title: 'Abhinaya & Expression',
    duration: '10 weeks',
    level: 'Intermediate',
    objectives: [
      'Develop facial expressions',
      'Learn Navarasa (nine emotions)',
      'Practice character interpretation',
      'Combine expression with movements',
    ],
    resources: [
      'Emotion exercises',
      'Character study materials',
      'Mirror practice techniques',
      'Storytelling workshops',
    ],
  },
  {
    id: 5,
    title: 'Alarippu - First Item',
    duration: '12 weeks',
    level: 'Intermediate',
    objectives: [
      'Learn full Alarippu composition',
      'Master complex Adavu combinations',
      'Develop stage presence',
      'Perfect timing with music',
    ],
    resources: [
      'Alarippu notation',
      'Music track',
      'Performance guidelines',
      'Assessment rubric',
    ],
  },
];

const practiceRoutines = [
  {
    id: 1,
    title: 'Daily Warm-up (15 mins)',
    exercises: [
      'Neck rotations - 2 sets',
      'Shoulder rolls - 2 sets',
      'Arm stretches - hold 30 sec each',
      'Side stretches - 2 each side',
      'Leg swings - 10 each leg',
      'Ankle rotations - 2 sets',
    ],
    duration: 15,
  },
  {
    id: 2,
    title: 'Adavu Practice (30 mins)',
    exercises: [
      'Tatta Adavu - 5 times each variation',
      'Natta Adavu - 3 times each variation',
      'Kuditta Mettu - 3 times',
      'Tatti Mettu - 3 times',
      'Tei Tei Datta - 5 times',
    ],
    duration: 30,
  },
  {
    id: 3,
    title: 'Mudra Practice (20 mins)',
    exercises: [
      'Review all Asamyuta Hastas - 2 cycles',
      'Practice transitions - 10 minutes',
      'Mudra sequences - 5 minutes',
      'Memory quiz - 5 minutes',
    ],
    duration: 20,
  },
  {
    id: 4,
    title: 'Expression Practice (15 mins)',
    exercises: [
      'Facial exercises - 5 minutes',
      'Navarasa practice - 5 minutes',
      'Mirror work - 5 minutes',
    ],
    duration: 15,
  },
  {
    id: 5,
    title: 'Full Item Rehearsal (45 mins)',
    exercises: [
      'Alarippu or current item - 3 full runs',
      'Focus on weak sections',
      'Practice with music',
      'Video self-assessment',
    ],
    duration: 45,
  },
];

const studentAssessment = {
  criteria: [
    { id: 1, name: 'Posture & Alignment', maxScore: 10 },
    { id: 2, name: 'Adavu Accuracy', maxScore: 10 },
    { id: 3, name: 'Mudra Clarity', maxScore: 10 },
    { id: 4, name: 'Rhythm & Timing', maxScore: 10 },
    { id: 5, name: 'Expression & Abhinaya', maxScore: 10 },
    { id: 6, name: 'Stage Presence', maxScore: 10 },
  ],
};

export default function EducatorZone() {
  const { theme, isDark, fontScale } = useContext(ThemeContext);
  const [activeTab, setActiveTab] = useState('tips'); // tips, lessons, routines, assessment
  const [selectedTip, setSelectedTip] = useState(null);
  const [selectedLesson, setSelectedLesson] = useState(null);
  const [selectedRoutine, setSelectedRoutine] = useState(null);
  const [assessmentScores, setAssessmentScores] = useState({});

  const updateScore = (criteriaId, value) => {
    setAssessmentScores({
      ...assessmentScores,
      [criteriaId]: value,
    });
  };

  const getTotalScore = () => {
    return Object.values(assessmentScores).reduce((sum, score) => sum + (score || 0), 0);
  };

  const getMaxScore = () => {
    return studentAssessment.criteria.reduce((sum, c) => sum + c.maxScore, 0);
  };

  const getGrade = () => {
    const percentage = (getTotalScore() / getMaxScore()) * 100;
    if (percentage >= 90) return 'A+';
    if (percentage >= 80) return 'A';
    if (percentage >= 70) return 'B+';
    if (percentage >= 60) return 'B';
    if (percentage >= 50) return 'C';
    return 'Needs Improvement';
  };

  const speakText = (text) => {
    Speech.stop();
    Speech.speak(text, { language: 'en', rate: 0.9 });
  };

  const styles = StyleSheet.create({
    container: {
      flex: 1,
    },
    tabBar: {
      flexDirection: 'row',
      backgroundColor: theme.colors.card,
      borderBottomWidth: 2,
      borderBottomColor: theme.colors.border,
      elevation: 2,
      shadowColor: theme.colors.shadow,
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 4,
    },
    tab: {
      flex: 1,
      alignItems: 'center',
      paddingVertical: 12,
      borderBottomWidth: 3,
      borderBottomColor: 'transparent',
    },
    tabActive: {
      borderBottomColor: theme.colors.maroon,
    },
    tabText: {
      fontSize: 12 * fontScale,
      fontWeight: '600',
      color: theme.colors.textSecondary,
      marginTop: 4,
    },
    tabTextActive: {
      color: theme.colors.maroon,
    },
    content: {
      flex: 1,
      padding: 16,
    },
    sectionTitle: {
      fontSize: 22 * fontScale,
      fontWeight: '700',
      color: theme.colors.maroon,
      marginBottom: 16,
    },
    tipCard: {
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
    tipHeader: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: 8,
    },
    tipIcon: {
      marginRight: 12,
    },
    tipTitle: {
      flex: 1,
      fontSize: 18 * fontScale,
      fontWeight: '700',
      color: theme.colors.text,
    },
    tipCategory: {
      fontSize: 12 * fontScale,
      color: theme.colors.gold,
      fontWeight: '600',
      marginBottom: 8,
    },
    tipContent: {
      fontSize: 14 * fontScale,
      color: theme.colors.textSecondary,
      lineHeight: 22 * fontScale,
      marginTop: 8,
    },
    priorityBadge: {
      paddingHorizontal: 8,
      paddingVertical: 4,
      borderRadius: 8,
      alignSelf: 'flex-start',
      marginTop: 8,
    },
    priorityHigh: {
      backgroundColor: theme.colors.error + '20',
    },
    priorityMedium: {
      backgroundColor: theme.colors.gold + '20',
    },
    priorityText: {
      fontSize: 11 * fontScale,
      fontWeight: '600',
    },
    lessonCard: {
      backgroundColor: theme.colors.card,
      borderRadius: 12,
      padding: 16,
      marginBottom: 16,
      borderWidth: 1,
      borderColor: theme.colors.border,
      elevation: 2,
    },
    lessonHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'flex-start',
      marginBottom: 12,
    },
    lessonTitle: {
      fontSize: 18 * fontScale,
      fontWeight: '700',
      color: theme.colors.maroon,
      flex: 1,
    },
    lessonMeta: {
      fontSize: 12 * fontScale,
      color: theme.colors.textSecondary,
      marginBottom: 8,
    },
    objectiveList: {
      marginTop: 8,
    },
    objective: {
      fontSize: 14 * fontScale,
      color: theme.colors.text,
      marginBottom: 6,
      flexDirection: 'row',
      alignItems: 'flex-start',
    },
    bullet: {
      marginRight: 8,
      marginTop: 6,
    },
    routineCard: {
      backgroundColor: theme.colors.card,
      borderRadius: 12,
      padding: 16,
      marginBottom: 16,
      borderWidth: 1,
      borderColor: theme.colors.border,
    },
    routineHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: 12,
    },
    routineTitle: {
      fontSize: 18 * fontScale,
      fontWeight: '700',
      color: theme.colors.text,
    },
    routineDuration: {
      fontSize: 14 * fontScale,
      color: theme.colors.gold,
      fontWeight: '600',
    },
    exerciseItem: {
      fontSize: 14 * fontScale,
      color: theme.colors.textSecondary,
      marginBottom: 8,
      paddingLeft: 16,
    },
    assessmentCard: {
      backgroundColor: theme.colors.card,
      borderRadius: 12,
      padding: 16,
      marginBottom: 16,
    },
    criteriaRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: 16,
      paddingBottom: 16,
      borderBottomWidth: 1,
      borderBottomColor: theme.colors.border,
    },
    criteriaName: {
      flex: 1,
      fontSize: 16 * fontScale,
      color: theme.colors.text,
    },
    scoreInput: {
      backgroundColor: theme.colors.background,
      borderWidth: 1,
      borderColor: theme.colors.border,
      borderRadius: 8,
      padding: 8,
      width: 60,
      textAlign: 'center',
      fontSize: 16 * fontScale,
      color: theme.colors.text,
    },
    totalScore: {
      alignItems: 'center',
      marginTop: 20,
      padding: 20,
      backgroundColor: theme.colors.maroon + '10',
      borderRadius: 12,
    },
    totalScoreText: {
      fontSize: 36 * fontScale,
      fontWeight: '700',
      color: theme.colors.maroon,
    },
    gradeText: {
      fontSize: 24 * fontScale,
      fontWeight: '600',
      color: theme.colors.gold,
      marginTop: 8,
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
      maxHeight: '90%',
      elevation: 10,
    },
    modalTitle: {
      fontSize: 24 * fontScale,
      fontWeight: '700',
      color: theme.colors.maroon,
      marginBottom: 16,
    },
    modalText: {
      fontSize: 16 * fontScale,
      color: theme.colors.text,
      lineHeight: 24 * fontScale,
      marginBottom: 16,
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
    audioButton: {
      backgroundColor: theme.colors.maroon,
      padding: 12,
      borderRadius: 12,
      alignItems: 'center',
      marginTop: 16,
      flexDirection: 'row',
      justifyContent: 'center',
    },
    emptyState: {
      alignItems: 'center',
      justifyContent: 'center',
      padding: 40,
    },
    emptyText: {
      fontSize: 16 * fontScale,
      color: theme.colors.textSecondary,
      textAlign: 'center',
    },
  });

  const renderTips = () => (
    <ScrollView showsVerticalScrollIndicator={false}>
      <Text style={styles.sectionTitle}>📚 Teaching Tips & Strategies</Text>
      {teachingTips.map((tip) => (
        <TouchableOpacity
          key={tip.id}
          style={styles.tipCard}
          onPress={() => setSelectedTip(tip)}
        >
          <View style={styles.tipHeader}>
            <Ionicons
              name={tip.icon}
              size={24}
              color={theme.colors.maroon}
              style={styles.tipIcon}
            />
            <Text style={styles.tipTitle}>{tip.title}</Text>
          </View>
          <Text style={styles.tipCategory}>{tip.category}</Text>
          <Text style={styles.tipContent} numberOfLines={3}>
            {tip.content}
          </Text>
          <View
            style={[
              styles.priorityBadge,
              tip.priority === 'high' ? styles.priorityHigh : styles.priorityMedium,
            ]}
          >
            <Text
              style={[
                styles.priorityText,
                { color: tip.priority === 'high' ? theme.colors.error : theme.colors.gold },
              ]}
            >
              {tip.priority === 'high' ? 'High Priority' : 'Medium Priority'}
            </Text>
          </View>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );

  const renderLessons = () => (
    <ScrollView showsVerticalScrollIndicator={false}>
      <Text style={styles.sectionTitle}>📖 Lesson Plans</Text>
      {lessonPlans.map((lesson) => (
        <TouchableOpacity
          key={lesson.id}
          style={styles.lessonCard}
          onPress={() => setSelectedLesson(lesson)}
        >
          <View style={styles.lessonHeader}>
            <Text style={styles.lessonTitle}>{lesson.title}</Text>
          </View>
          <Text style={styles.lessonMeta}>
            {lesson.duration} • {lesson.level}
          </Text>
          <View style={styles.objectiveList}>
            {lesson.objectives.slice(0, 2).map((obj, idx) => (
              <Text key={idx} style={styles.objective}>
                <Text style={styles.bullet}>•</Text>
                {obj}
              </Text>
            ))}
            {lesson.objectives.length > 2 && (
              <Text style={styles.tipContent}>
                + {lesson.objectives.length - 2} more objectives
              </Text>
            )}
          </View>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );

  const renderRoutines = () => (
    <ScrollView showsVerticalScrollIndicator={false}>
      <Text style={styles.sectionTitle}>🏃 Practice Routines</Text>
      {practiceRoutines.map((routine) => (
        <TouchableOpacity
          key={routine.id}
          style={styles.routineCard}
          onPress={() => setSelectedRoutine(routine)}
        >
          <View style={styles.routineHeader}>
            <Text style={styles.routineTitle}>{routine.title}</Text>
            <Text style={styles.routineDuration}>{routine.duration} mins</Text>
          </View>
          {routine.exercises.slice(0, 3).map((exercise, idx) => (
            <Text key={idx} style={styles.exerciseItem}>
              • {exercise}
            </Text>
          ))}
          {routine.exercises.length > 3 && (
            <Text style={styles.tipContent}>
              + {routine.exercises.length - 3} more exercises
            </Text>
          )}
        </TouchableOpacity>
      ))}
    </ScrollView>
  );

  const renderAssessment = () => (
    <ScrollView showsVerticalScrollIndicator={false}>
      <Text style={styles.sectionTitle}>📊 Student Assessment</Text>
      {studentAssessment.criteria.map((criteria) => (
        <View key={criteria.id} style={styles.assessmentCard}>
          <View style={styles.criteriaRow}>
            <Text style={styles.criteriaName}>{criteria.name}</Text>
            <TextInput
              style={styles.scoreInput}
              keyboardType="numeric"
              maxLength={2}
              placeholder="0"
              placeholderTextColor={theme.colors.textSecondary}
              value={assessmentScores[criteria.id]?.toString() || ''}
              onChangeText={(text) => {
                const num = parseInt(text) || 0;
                updateScore(criteria.id, Math.min(num, criteria.maxScore));
              }}
            />
            <Text style={styles.tipContent}> / {criteria.maxScore}</Text>
          </View>
        </View>
      ))}
      
      <View style={styles.totalScore}>
        <Text style={styles.totalScoreText}>
          {getTotalScore()} / {getMaxScore()}
        </Text>
        <Text style={styles.gradeText}>{getGrade()}</Text>
        <Text style={styles.tipContent}>
          {((getTotalScore() / getMaxScore()) * 100).toFixed(1)}%
        </Text>
      </View>
    </ScrollView>
  );

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background }]} edges={['bottom']}>
      <View style={styles.tabBar}>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'tips' && styles.tabActive]}
          onPress={() => setActiveTab('tips')}
        >
          <Ionicons
            name="bulb-outline"
            size={24}
            color={activeTab === 'tips' ? theme.colors.maroon : theme.colors.textSecondary}
          />
          <Text
            style={[
              styles.tabText,
              activeTab === 'tips' && styles.tabTextActive,
            ]}
          >
            Tips
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.tab, activeTab === 'lessons' && styles.tabActive]}
          onPress={() => setActiveTab('lessons')}
        >
          <Ionicons
            name="book-outline"
            size={24}
            color={activeTab === 'lessons' ? theme.colors.maroon : theme.colors.textSecondary}
          />
          <Text
            style={[
              styles.tabText,
              activeTab === 'lessons' && styles.tabTextActive,
            ]}
          >
            Lessons
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.tab, activeTab === 'routines' && styles.tabActive]}
          onPress={() => setActiveTab('routines')}
        >
          <Ionicons
            name="time-outline"
            size={24}
            color={activeTab === 'routines' ? theme.colors.maroon : theme.colors.textSecondary}
          />
          <Text
            style={[
              styles.tabText,
              activeTab === 'routines' && styles.tabTextActive,
            ]}
          >
            Routines
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.tab, activeTab === 'assessment' && styles.tabActive]}
          onPress={() => setActiveTab('assessment')}
        >
          <Ionicons
            name="clipboard-outline"
            size={24}
            color={activeTab === 'assessment' ? theme.colors.maroon : theme.colors.textSecondary}
          />
          <Text
            style={[
              styles.tabText,
              activeTab === 'assessment' && styles.tabTextActive,
            ]}
          >
            Assess
          </Text>
        </TouchableOpacity>
      </View>

      <View style={styles.content}>
        {activeTab === 'tips' && renderTips()}
        {activeTab === 'lessons' && renderLessons()}
        {activeTab === 'routines' && renderRoutines()}
        {activeTab === 'assessment' && renderAssessment()}
      </View>

      {/* Tip Detail Modal */}
      <Modal
        visible={selectedTip !== null}
        transparent={true}
        animationType="slide"
        onRequestClose={() => setSelectedTip(null)}
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            {selectedTip && (
              <>
                <Text style={styles.modalTitle}>{selectedTip.title}</Text>
                <Text style={styles.tipCategory}>{selectedTip.category}</Text>
                <Text style={styles.modalText}>{selectedTip.content}</Text>
                <TouchableOpacity
                  style={styles.audioButton}
                  onPress={() => speakText(selectedTip.content)}
                >
                  <Ionicons name="volume-high" size={20} color={theme.colors.white} />
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.closeButton}
                  onPress={() => setSelectedTip(null)}
                >
                  <Text style={styles.closeButtonText}>Close</Text>
                </TouchableOpacity>
              </>
            )}
          </View>
        </View>
      </Modal>

      {/* Lesson Detail Modal */}
      <Modal
        visible={selectedLesson !== null}
        transparent={true}
        animationType="slide"
        onRequestClose={() => setSelectedLesson(null)}
      >
        <View style={styles.modalContainer}>
          <ScrollView>
            <View style={styles.modalContent}>
              {selectedLesson && (
                <>
                  <Text style={styles.modalTitle}>{selectedLesson.title}</Text>
                  <Text style={styles.tipContent}>
                    Duration: {selectedLesson.duration} | Level: {selectedLesson.level}
                  </Text>
                  <Text style={styles.sectionTitle}>Learning Objectives</Text>
                  {selectedLesson.objectives.map((obj, idx) => (
                    <Text key={idx} style={styles.modalText}>
                      {idx + 1}. {obj}
                    </Text>
                  ))}
                  <Text style={styles.sectionTitle}>Resources</Text>
                  {selectedLesson.resources.map((resource, idx) => (
                    <Text key={idx} style={styles.tipContent}>
                      • {resource}
                    </Text>
                  ))}
                  <TouchableOpacity
                    style={styles.closeButton}
                    onPress={() => setSelectedLesson(null)}
                  >
                    <Text style={styles.closeButtonText}>Close</Text>
                  </TouchableOpacity>
                </>
              )}
            </View>
          </ScrollView>
        </View>
      </Modal>

      {/* Routine Detail Modal */}
      <Modal
        visible={selectedRoutine !== null}
        transparent={true}
        animationType="slide"
        onRequestClose={() => setSelectedRoutine(null)}
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            {selectedRoutine && (
              <>
                <Text style={styles.modalTitle}>{selectedRoutine.title}</Text>
                <Text style={styles.tipContent}>Duration: {selectedRoutine.duration} minutes</Text>
                <Text style={styles.sectionTitle}>Exercises</Text>
                {selectedRoutine.exercises.map((exercise, idx) => (
                  <Text key={idx} style={styles.modalText}>
                    {idx + 1}. {exercise}
                  </Text>
                ))}
                <TouchableOpacity
                  style={styles.closeButton}
                  onPress={() => setSelectedRoutine(null)}
                >
                  <Text style={styles.closeButtonText}>Close</Text>
                </TouchableOpacity>
              </>
            )}
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}
