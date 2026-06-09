#!/usr/bin/env node
const fs = require('fs');
const path = require('path');

const file = path.join(__dirname, '..', 'data', 'concepts.json');
const concepts = JSON.parse(fs.readFileSync(file, 'utf-8'));

const imageFigures = {
  'transformer-001': {
    type: 'image',
    title: 'The Transformer — Encoder-Decoder Architecture',
    caption: 'Stacked encoder layers (left) compress the input into representations; stacked decoder layers (right) generate the output sequence. (Jay Alammar, The Illustrated Transformer)',
    imageKey: 'transformer_architecture',
    aspectRatio: 1.54,
  },
  'attention-001': [
    {
      type: 'image',
      title: 'Self-Attention in Matrix Form',
      caption: 'The attention computation expressed as matrix operations: multiply Q and K transpose, scale, softmax, then multiply by V. (Jay Alammar, The Illustrated Transformer)',
      imageKey: 'attention_matrix',
      aspectRatio: 2.56,
    },
    {
      type: 'image',
      title: 'Multi-Head Attention Overview',
      caption: 'Multiple attention heads produce separate Z matrices which are concatenated and multiplied by W_O to produce the final output. (Jay Alammar, The Illustrated Transformer)',
      imageKey: 'attention_multihead',
      aspectRatio: 1.79,
    },
  ],
  'rlhf-001': {
    type: 'image',
    title: 'RLHF Pipeline — Fine-tuning with Reinforcement Learning',
    caption: 'The complete RLHF loop: the policy generates text, the reward model scores it, and PPO updates the policy with a KL penalty against the reference model. (Hugging Face, Illustrating RLHF)',
    imageKey: 'rlhf_pipeline',
    aspectRatio: 1.17,
  },
  'rag-001': {
    type: 'image',
    title: 'RAG Architecture',
    caption: 'The RAG pipeline: user query is embedded, similar documents are retrieved from a vector store, and the LLM generates an answer grounded in the retrieved context. (AWS SageMaker Documentation)',
    imageKey: 'rag_pipeline',
    aspectRatio: 1.69,
  },
};

for (const concept of concepts) {
  const img = imageFigures[concept.id];
  if (img) {
    const images = Array.isArray(img) ? img : [img];
    // Insert image figures at the beginning, keep existing flow/table figures
    concept.figures = [...images, ...concept.figures];
  }
}

fs.writeFileSync(file, JSON.stringify(concepts, null, 2) + '\n', 'utf-8');
console.log('✓ Added image figures to', Object.keys(imageFigures).length, 'concepts');
