import { ScrollView, StyleSheet } from 'react-native';
import { useLocalSearchParams, Stack } from 'expo-router';

import { ConceptCard } from '@/components/concept-card';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { getConceptById } from '@/utils/concepts';

export default function ConceptDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const concept = getConceptById(id);

  if (!concept) {
    return (
      <ThemedView style={styles.centered}>
        <ThemedText type="title">Concept not found</ThemedText>
      </ThemedView>
    );
  }

  return (
    <>
      <Stack.Screen options={{ title: concept.name_en }} />
      <ScrollView contentContainerStyle={styles.scroll}>
        <ConceptCard concept={concept} />
      </ScrollView>
    </>
  );
}

const styles = StyleSheet.create({
  scroll: {
    paddingBottom: 40,
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
