import React, { useContext } from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import NavCard from '../components/NavCard';
import { ThemeContext } from '../theme';

export default function HomeScreen({ navigation }) {
  const { theme } = useContext(ThemeContext);

  const styles = StyleSheet.create({
    container: { flex: 1 },
    header: { alignItems: 'center', marginBottom: 18 },
    title: { fontSize: 42, color: theme.colors.maroon, fontFamily: 'serif', fontWeight: '700' },
    subtitle: { fontSize: 14, color: theme.colors.textSecondary, marginTop: 6 }
  });

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <ScrollView contentContainerStyle={{ padding: 20 }}>
        <View style={styles.header}>
          <Text style={[styles.title]}>नाट्यम् AI</Text>
          <Text style={styles.subtitle}>Bharatanatyam • Mudra Learning • AI Practice</Text>
        </View>

        <NavCard
          title="History of Bharatanatyam"
          subtitle="Origins, revival & legends"
          icon={<Ionicons name="book-outline" size={28} color={theme.colors.maroon} />}
          onPress={() => navigation.navigate('History')}
        />

        <NavCard
          title="Learn Mudras"
          subtitle="Gallery of Asamyuta & Samyuta Hastas"
          icon={<Ionicons name="images-outline" size={28} color={theme.colors.maroon} />}
          onPress={() => navigation.navigate('LearnMudras')}
        />

        <NavCard
          title="Live AI Mudra Detection"
          subtitle="Practice & get instant feedback"
          icon={<Ionicons name="camera-outline" size={28} color={theme.colors.maroon} />}
          onPress={() => navigation.navigate('AILive')}
        />

        <NavCard
          title="Educator Zone"
          subtitle="Teaching tips & video analysis"
          icon={<Ionicons name="school-outline" size={28} color={theme.colors.maroon} />}
          onPress={() => navigation.navigate('EducatorZone')}
        />

        <NavCard
          title="Accessibility Mode"
          subtitle="Audio-first & large fonts"
          icon={<Ionicons name="ear-outline" size={28} color={theme.colors.maroon} />}
          onPress={() => navigation.navigate('Settings')}
        />
      </ScrollView>
    </SafeAreaView>
  );
}
