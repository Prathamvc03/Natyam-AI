import React from 'react';
import { TouchableOpacity, Text, StyleSheet, View } from 'react-native';

export default function NavCard({ title, subtitle, onPress, icon }) {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      <View style={styles.left}>{icon}</View>
      <View style={styles.right}>
        <Text style={styles.title}>{title}</Text>
        {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fffaf6',
    borderLeftWidth: 6,
    borderLeftColor: '#FFD700',
    padding: 16,
    marginVertical: 10,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    elevation: 2,
  },
  left: { width: 48, alignItems: 'center', justifyContent: 'center' },
  right: { flex: 1 },
  title: { fontSize: 18, fontWeight: '700', color: '#800000', fontFamily: 'serif' },
  subtitle: { fontSize: 12, color: '#333' },
});
