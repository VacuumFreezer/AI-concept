import { CategoryId } from '@/types/concept';

export interface CategoryMeta {
  id: CategoryId;
  label_en: string;
  label_zh: string;
  color: { light: string; dark: string };
}

export const CATEGORIES: CategoryMeta[] = [
  { id: 'llm-fundamentals', label_en: 'LLM Fundamentals', label_zh: 'LLM 基础', color: { light: '#0a7ea4', dark: '#4fc3f7' } },
  { id: 'training-methods', label_en: 'Training Methods', label_zh: '训练方法', color: { light: '#7b1fa2', dark: '#ce93d8' } },
  { id: 'inference-deployment', label_en: 'Inference & Deployment', label_zh: '推理与部署', color: { light: '#e65100', dark: '#ffb74d' } },
  { id: 'rag', label_en: 'RAG', label_zh: '检索增强生成', color: { light: '#2e7d32', dark: '#81c784' } },
  { id: 'agent-architectures', label_en: 'Agent Architectures', label_zh: '智能体架构', color: { light: '#c62828', dark: '#ef9a9a' } },
  { id: 'world-models', label_en: 'World Models', label_zh: '世界模型', color: { light: '#00695c', dark: '#80cbc4' } },
  { id: 'evaluation-safety', label_en: 'Evaluation & Safety', label_zh: '评估与安全', color: { light: '#4e342e', dark: '#bcaaa4' } },
  { id: 'engineering-practices', label_en: 'Engineering Practices', label_zh: '工程实践', color: { light: '#37474f', dark: '#90a4ae' } },
];

export function getCategoryMeta(id: CategoryId): CategoryMeta | undefined {
  return CATEGORIES.find((c) => c.id === id);
}
