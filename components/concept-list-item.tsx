import { StyleSheet, TouchableOpacity, View } from 'react-native';
import { useRouter } from 'expo-router';

import { ThemedText } from '@/components/themed-text';
import { getCategoryMeta } from '@/constants/categories';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { Concept } from '@/types/concept';

interface Props {
  concept: Concept;
}

export function ConceptListItem({ concept }: Props) {
  const router = useRouter();
  const theme = useColorScheme() ?? 'light';
  const category = getCategoryMeta(concept.category);
  const categoryColor = category?.color[theme] ?? '#666';

  return (
    <TouchableOpacity
      style={styles.container}
      activeOpacity={0.7}
      onPress={() => router.push(`/concept/${concept.id}`)}
    >
      <View style={[styles.indicator, { backgroundColor: categoryColor }]} />
      <View style={styles.content}>
        <View style={styles.header}>
          <ThemedText type="defaultSemiBold" numberOfLines={1} style={styles.name}>
            {concept.name_zh}
          </ThemedText>
          <ThemedText style={styles.day}>Day {concept.day_order}</ThemedText>
        </View>
        <ThemedText style={styles.nameEn} numberOfLines={1}>
          {concept.name_en}
        </ThemedText>
        <ThemedText style={styles.oneLiner} numberOfLines={1}>
          {concept.one_liner}
        </ThemedText>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    paddingVertical: 12,
    paddingHorizontal: 16,
    gap: 12,
    alignItems: 'center',
  },
  indicator: {
    width: 4,
    height: 40,
    borderRadius: 2,
  },
  content: {
    flex: 1,
    gap: 2,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  name: {
    flex: 1,
  },
  day: {
    fontSize: 12,
    opacity: 0.5,
    marginLeft: 8,
  },
  nameEn: {
    fontSize: 13,
    opacity: 0.6,
  },
  oneLiner: {
    fontSize: 13,
    opacity: 0.7,
    marginTop: 2,
  },
});
