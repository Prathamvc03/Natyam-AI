import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';

export default function MudraCard({ mudra, onPress }) {
  return (
    <TouchableOpacity style={styles.card} onPress={() => onPress(mudra)}>
      <Image source={mudra.image} style={styles.image} resizeMode="cover" />
      <View style={styles.meta}>
        <Text style={styles.sanskrit}>{mudra.name || 'Unknown'}</Text>
        <Text style={styles.english}>{mudra.meaning || ''}</Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: { width: '48%', margin: '1%', backgroundColor: '#fff', borderRadius: 8, overflow: 'hidden' },
  image: { width: '100%', height: 120 },
  meta: { padding: 8 },
  sanskrit: { fontFamily: 'serif', color: '#800000', fontSize: 16 },
  english: { color: '#333', fontSize: 12 },
});
