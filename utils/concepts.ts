import conceptsData from '@/data/concepts.json';
import { Concept, CategoryId } from '@/types/concept';

const concepts: Concept[] = conceptsData as Concept[];

export function getAllConcepts(): Concept[] {
  return concepts;
}

export function getConceptById(id: string): Concept | undefined {
  return concepts.find((c) => c.id === id);
}

export function getConceptByDayOrder(day: number): Concept | undefined {
  return concepts.find((c) => c.day_order === day);
}

export function getConceptsByCategory(category: CategoryId): Concept[] {
  return concepts.filter((c) => c.category === category);
}

export function searchConcepts(query: string): Concept[] {
  const q = query.toLowerCase().trim();
  if (!q) return concepts;
  return concepts.filter(
    (c) =>
      c.name_zh.toLowerCase().includes(q) ||
      c.name_en.toLowerCase().includes(q) ||
      c.one_liner.toLowerCase().includes(q) ||
      c.explanation.toLowerCase().includes(q)
  );
}

export function filterConcepts(
  query: string,
  category: CategoryId | null
): Concept[] {
  let results = category ? getConceptsByCategory(category) : concepts;
  if (query.trim()) {
    const q = query.toLowerCase().trim();
    results = results.filter(
      (c) =>
        c.name_zh.toLowerCase().includes(q) ||
        c.name_en.toLowerCase().includes(q) ||
        c.one_liner.toLowerCase().includes(q) ||
        c.explanation.toLowerCase().includes(q)
    );
  }
  return results;
}
