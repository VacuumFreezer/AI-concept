import { StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Collapsible } from '@/components/ui/collapsible';
import { ExternalLink } from '@/components/external-link';
import { MathBlock } from '@/components/math-block';
import { ConceptFigure } from '@/components/concept-figure';
import { getCategoryMeta } from '@/constants/categories';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { Concept } from '@/types/concept';
import type { Href } from 'expo-router';

interface Props {
  concept: Concept;
}

export function ConceptCard({ concept }: Props) {
  const theme = useColorScheme() ?? 'light';
  const category = getCategoryMeta(concept.category);
  const categoryColor = category?.color[theme] ?? '#666';

  return (
    <ThemedView style={styles.card}>
      <View style={[styles.badge, { backgroundColor: categoryColor + '20' }]}>
        <ThemedText style={[styles.badgeText, { color: categoryColor }]}>
          {category?.label_en}
        </ThemedText>
      </View>

      <ThemedText type="title" style={styles.nameZh}>
        {concept.name_zh}
      </ThemedText>
      <ThemedText type="subtitle" style={styles.nameEn}>
        {concept.name_en}
      </ThemedText>

      <ThemedView style={styles.oneLiner}>
        <ThemedText type="defaultSemiBold">{concept.one_liner}</ThemedText>
      </ThemedView>

      <View style={styles.sections}>
        <Collapsible title="Plain-Language Explanation" defaultOpen>
          <ThemedText>{concept.explanation}</ThemedText>
        </Collapsible>

        <Collapsible title="Motivation">
          <ThemedText>{concept.motivation}</ThemedText>
        </Collapsible>

        <Collapsible title="Mathematical Details">
          <MathBlock content={concept.math_explanation} />
        </Collapsible>

        {concept.figures.length > 0 && (
          <Collapsible title="Illustrations">
            <View style={styles.figures}>
              {concept.figures.map((fig, i) => (
                <ConceptFigure key={i} figure={fig} />
              ))}
            </View>
          </Collapsible>
        )}

        <Collapsible title="Concrete Example">
          <ThemedText>{concept.example}</ThemedText>
        </Collapsible>

        <Collapsible title="Value">
          <ThemedText>{concept.value}</ThemedText>
        </Collapsible>

        <Collapsible title="Limitations">
          <ThemedText>{concept.limitations}</ThemedText>
        </Collapsible>

        <Collapsible title="Interview Questions">
          {concept.interview_questions.map((q, i) => (
            <ThemedText key={i} style={styles.question}>
              {i + 1}. {q}
            </ThemedText>
          ))}
        </Collapsible>

        <Collapsible title="Sources">
          {concept.sources.map((source, i) => (
            <ExternalLink key={i} href={source.url as Href & string} style={styles.sourceLink}>
              <ThemedText type="link">{source.title}</ThemedText>
            </ExternalLink>
          ))}
        </Collapsible>
      </View>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 20,
    gap: 12,
  },
  badge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  badgeText: {
    fontSize: 13,
    fontWeight: '600',
  },
  nameZh: {
    marginTop: 4,
  },
  nameEn: {
    opacity: 0.7,
  },
  oneLiner: {
    padding: 12,
    borderRadius: 8,
    marginVertical: 4,
  },
  sections: {
    gap: 16,
    marginTop: 8,
  },
  figures: {
    gap: 16,
  },
  question: {
    marginBottom: 8,
  },
  sourceLink: {
    marginBottom: 8,
  },
});
