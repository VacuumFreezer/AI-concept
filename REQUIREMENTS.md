# AI concepts daily learning app

## Overview
An app for both mobile and PC that teach the user a concept in AI/LLM/agent per day,
with the goal of preparing someone without a technical ML background
to handle AI-related questions in tech company interviews.

## Targeted user
- Want to find AI related jobs and general technology/financial company in the future.
- Have basic training in machine learning, linear algebra, data analysis, but not 
familiar with current technologies for AI.
- Education background is in math or physics.
- Want to build the AI skills in 4 months.

## Core functions (ranked by priority)

### Phase 0 (Must have)
1. **Daily Concept Card**
   - Deliver one new concept per day
   - Each card must include the following sections:
     - Concept name (Chinese + English)
     - One-liner summary 
     - Plain-language explanation (use analogies, assume the reader has weak ML background)
     - Detailed mathematical explanation of this technique. Make sure the reader get no confusion of the notations. 
     - If there exists some illustrating figures, flow chart, table that can help reader understand this concept, add it with explanations. These can come from original paper, techniqual blogs. You can either directly copy their figures or chart, or draw yourself. Make sure the figures are displayed in a correct and user-friendly way.
     - Concrete example (real product or scenario, nothing abstract)
     - Multivation: why people develop this technique
     - Value: what problem does this technology solve
     - Limitations: what it cannot do, common misconceptions
     - Sources: 1-3 links to papers, blog posts, or podcast episodes
   - Concepts ordered by foundamental architecture to system-level technologies.

2. **Concept Library**
   - Browsable list of all concepts
   - Filter by category (see category taxonomy below)
   - Search functionality

### P1 — Important, can be built in the second round

1. **AI Q&A**
   - Let the user ask follow-up questions about a concept
   - Call Claude API to generate answers

2. **Learning Progress Tracking**
   - Mark concepts as learned / not learned
   - Display current learning streak (consecutive days)
   - Persist data locally using AsyncStorage

3. **User-friendly page**
    - Make the icon and page easy to use and clear.

## Concept Category Taxonomy
- LLM Fundamentals (Transformer, Attention, Tokenization…)
- Training Methods (Pre-training, Fine-tuning, RLHF, DPO…)
- Inference & Deployment (Quantization, Distillation, KV Cache…)
- RAG & Knowledge Augmentation
- Agent Architectures (ReAct, Tool Use, MCP…)
- World Models & Multimodality
- Evaluation & Safety (Hallucination, Red Teaming, Alignment…)
- Engineering Practices (Prompt Engineering, Vector Databases…)


## Technical Constraints
- Framework: Expo + React Native + TypeScript
- Routing: Expo Router
- Data storage: local JSON files + AsyncStorage
- Concept data stored as JSON files in /data directory
- Must able to run on iOS

## Example Data Structure for a Single Concept Card
```json
{
    "id": "transformer-001",
    "name_zh": "Transformer 架构",
    "name_en": "Transformer Architecture",
    "category": "llm-fundamentals",
    "difficulty": 2,
    "one_liner": "抛弃循环，用注意力机制并行处理序列的神经网络架构",
    "explanation": "The transformer architecture is a combination of .... Here is the detailed mathematical description of transformer:.... Here is a illustrating figure of the archetecture: ...",
    "example": "GPT-4, Claude, and LLaMA are all built on the Transformer architecture ...",
    "multivations": "Researchers develop transformer architecture  because ... The architecture is multivated by the formal architecture ...",
    "value": "Enabled training on massive datasets by removing the sequential bottleneck of RNNs. Without Transformers, we wouldn't have any of today's large language models — the architecture is the foundation of the entire modern AI wave.",
    "limitations": "Compute cost scales quadratically with sequence length (O(n²) attention). Cannot natively handle infinitely long contexts. The architecture itself doesn't 'understand' — it learns statistical patterns from data.",
    "interview_questions": [
      "What problem does the Transformer solve that RNNs could not?",
      "Why does self-attention have O(n²) complexity, and what are some approaches to reduce it?"
    ],
    "sources": [
      { "title": "Vaswani et al. 2017 — Attention Is All You Need", "url": "https://arxiv.org/abs/1706.03762" },
    ],
    "day_order": 1
  }
```

## Data Source
1. Research paper from conference: AAAI, IJCAJ, CVPR, ICCV, ICML, NIPS, ICLR
2. Technical blogs from large companies: Meta, Openai, Anthropic, Microsoft, Nvidia, ByteDance, Deepseek
3. Open courses on AI and LLM.