import { useMemo, useState } from 'react';
import { FlatList, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { CategoryFilter } from '@/components/category-filter';
import { ConceptListItem } from '@/components/concept-list-item';
import { SearchBar } from '@/components/search-bar';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { filterConcepts } from '@/utils/concepts';
import { CategoryId } from '@/types/concept';

export default function LibraryScreen() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<CategoryId | null>(null);

  const filteredConcepts = useMemo(
    () => filterConcepts(searchQuery, selectedCategory),
    [searchQuery, selectedCategory]
  );

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ThemedView style={styles.header}>
        <ThemedText type="title">Concept Library</ThemedText>
      </ThemedView>
      <SearchBar value={searchQuery} onChangeText={setSearchQuery} />
      <CategoryFilter selected={selectedCategory} onSelect={setSelectedCategory} />
      <FlatList
        data={filteredConcepts}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <ConceptListItem concept={item} />}
        contentContainerStyle={styles.list}
        ListEmptyComponent={
          <ThemedView style={styles.empty}>
            <ThemedText>No concepts found.</ThemedText>
          </ThemedView>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 12,
  },
  list: {
    paddingBottom: 40,
  },
  empty: {
    padding: 32,
    alignItems: 'center',
  },
});
