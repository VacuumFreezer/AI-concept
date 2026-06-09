export interface ConceptSource {
  title: string;
  url: string;
}

export type CategoryId =
  | 'llm-fundamentals'
  | 'training-methods'
  | 'inference-deployment'
  | 'rag'
  | 'agent-architectures'
  | 'world-models'
  | 'evaluation-safety'
  | 'engineering-practices';

export interface FigureFlowStep {
  label: string;
}

export interface ConceptFigureFlow {
  type: 'flow';
  title: string;
  caption: string;
  steps: FigureFlowStep[];
}

export interface ConceptFigureTable {
  type: 'table';
  title: string;
  caption: string;
  headers: string[];
  rows: string[][];
}

export interface ConceptFigureImage {
  type: 'image';
  title: string;
  caption: string;
  imageKey: string;
  aspectRatio: number;
}

export type ConceptFigure = ConceptFigureFlow | ConceptFigureTable | ConceptFigureImage;

export interface Concept {
  id: string;
  name_zh: string;
  name_en: string;
  category: CategoryId;
  difficulty: 1 | 2 | 3;
  one_liner: string;
  explanation: string;
  math_explanation: string;
  motivation: string;
  figures: ConceptFigure[];
  example: string;
  value: string;
  limitations: string;
  interview_questions: string[];
  sources: ConceptSource[];
  day_order: number;
}
