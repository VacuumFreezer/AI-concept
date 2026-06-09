import { ImageSource } from 'expo-image';

const figureRegistry: Record<string, ImageSource> = {
  transformer_architecture: require('@/assets/figures/transformer-architecture.png'),
  attention_matrix: require('@/assets/figures/attention-matrix.png'),
  attention_multihead: require('@/assets/figures/attention-multihead.png'),
  rlhf_pipeline: require('@/assets/figures/rlhf-pipeline.png'),
  rag_pipeline: require('@/assets/figures/rag-pipeline.jpg'),
};

export function getFigureSource(key: string): ImageSource | undefined {
  return figureRegistry[key];
}
