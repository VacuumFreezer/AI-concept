import { getTodayDayNumber } from '@/utils/daily';
import { getAllConcepts, getConceptByDayOrder } from '@/utils/concepts';
import { Concept } from '@/types/concept';

export function useDailyConcept(): {
  concept: Concept | undefined;
  dayNumber: number;
  totalDays: number;
} {
  const totalDays = getAllConcepts().length;
  const rawDay = getTodayDayNumber();
  const dayNumber = ((rawDay - 1) % totalDays) + 1;
  const concept = getConceptByDayOrder(dayNumber);
  return { concept, dayNumber, totalDays };
}
