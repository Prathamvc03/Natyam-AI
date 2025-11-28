import React from 'react';
import { View, Text, Image, ScrollView, StyleSheet, TouchableOpacity } from 'react-native';
import * as Speech from 'expo-speech';

export default function MudraDetailScreen({ route }) {
  const { mudra } = route.params;
  return (
    <ScrollView style={{ flex: 1, padding: 12, backgroundColor: '#fffaf6' }}>
      <Image source={mudra.image} style={{ height: 260, borderRadius: 10 }} />
      <Text style={styles.sanskrit}>{mudra.sanskrit}</Text>
      <Text style={styles.english}>{mudra.english}</Text>
      <Text style={styles.meaning}>{mudra.meaning}</Text>

      <View style={{ flexDirection: 'row', marginTop: 16 }}>
        <TouchableOpacity style={styles.btn} onPress={() => Speech.speak(`${mudra.sanskrit}. ${mudra.english}. ${mudra.meaning}`)}>
          <Text>🔊 Listen</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  sanskrit: { fontSize: 28, color: '#800000', fontWeight: '700', marginTop: 12 },
  english: { fontSize: 18, color: '#333', marginTop: 6 },
  meaning: { marginTop: 10, color: '#333' },
  btn: { backgroundColor: '#FFD700', padding: 10, marginRight: 8, borderRadius: 8 },
});
