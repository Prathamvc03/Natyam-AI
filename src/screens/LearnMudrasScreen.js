import React, { useState } from 'react';
import { View, FlatList, TextInput, StyleSheet } from 'react-native';
import mudras from './data/mudras';
import MudraCard from '../components/MudraCard';

export default function LearnMudrasScreen({ navigation }) {
  const [query, setQuery] = useState('');

  const filtered = mudras.filter(m => {
    if (!query) return true;
    const searchQuery = query.toLowerCase();
    const name = m.name ? m.name.toLowerCase() : '';
    const meaning = m.meaning ? m.meaning.toLowerCase() : '';
    return name.includes(searchQuery) || meaning.includes(searchQuery);
  });

  return (
    <View style={{ flex: 1, padding: 12, backgroundColor: '#fffaf6' }}>
      <TextInput placeholder="Search mudra by name or meaning" style={styles.search} value={query} onChangeText={setQuery} />
      <FlatList
        data={filtered}
        numColumns={2}
        keyExtractor={i => i.id}
        renderItem={({ item }) => (
          <MudraCard mudra={item} onPress={() => navigation.navigate('MudraDetail', { mudra: item })} />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  search: { backgroundColor: '#fff', padding: 10, borderRadius: 8, marginBottom: 8 },
});
