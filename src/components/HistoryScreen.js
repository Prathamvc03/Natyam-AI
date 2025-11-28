import React from 'react';
import { View, Text, ScrollView, StyleSheet, Image, TouchableOpacity } from 'react-native';
import * as Speech from 'expo-speech';

export default function HistoryScreen() {
  const sections = [
    { title: 'Introduction', body: 'Bharatanatyam is a classical Indian dance...' },
    { title: 'Origins', body: 'Originating from the temples of Tamil Nadu...' },
    // add more sections
  ];

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ padding: 16 }}>
      <Text style={styles.heading}>History of Bharatanatyam</Text>
      <Image source={{ uri: 'file:///mnt/data/f62f6d80-2eab-406d-b0a8-51bf9fd570b9.jpg' }} style={styles.image} />
      {sections.map((s, i) => (
        <View key={i} style={styles.section}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
            <Text style={styles.sectionTitle}>{s.title}</Text>
            <TouchableOpacity onPress={() => Speech.speak(s.body, { language: 'en' })}>
              <Text style={styles.audioBtn}>🔊</Text>
            </TouchableOpacity>
          </View>
          <Text style={styles.sectionBody}>{s.body}</Text>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fffaf6' },
  heading: { fontSize: 28, color: '#800000', marginBottom: 12, fontFamily: 'serif', textAlign: 'center' },
  image: { height: 180, borderRadius: 12, marginBottom: 10 },
  section: { marginVertical: 10, backgroundColor: '#fff', padding: 12, borderRadius: 8 },
  sectionTitle: { fontSize: 18, fontWeight: '700' },
  sectionBody: { marginTop: 6, color: '#333' },
  audioBtn: { fontSize: 20 },
});
