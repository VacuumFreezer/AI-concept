import { ScrollView, StyleSheet, TouchableOpacity } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { CATEGORIES } from '@/constants/categories';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { Colors } from '@/constants/theme';
import { CategoryId } from '@/types/concept';

interface Props {
  selected: CategoryId | null;
  onSelect: (category: CategoryId | null) => void;
}

export function CategoryFilter({ selected, onSelect }: Props) {
  const theme = useColorScheme() ?? 'light';

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.container}
    >
      <TouchableOpacity
        style={[
          styles.chip,
          !selected && { backgroundColor: Colors[theme].tint },
        ]}
        onPress={() => onSelect(null)}
      >
        <ThemedText
          style={[styles.chipText, !selected && styles.chipTextSelected]}
        >
          All
        </ThemedText>
      </TouchableOpacity>
      {CATEGORIES.map((cat) => {
        const isSelected = selected === cat.id;
        return (
          <TouchableOpacity
            key={cat.id}
            style={[
              styles.chip,
              isSelected && { backgroundColor: cat.color[theme] },
            ]}
            onPress={() => onSelect(isSelected ? null : cat.id)}
          >
            <ThemedText
              style={[styles.chipText, isSelected && styles.chipTextSelected]}
            >
              {cat.label_en}
            </ThemedText>
          </TouchableOpacity>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    gap: 8,
  },
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#ccc',
  },
  chipText: {
    fontSize: 13,
    fontWeight: '500',
  },
  chipTextSelected: {
    color: '#fff',
    fontWeight: '600',
  },
});
