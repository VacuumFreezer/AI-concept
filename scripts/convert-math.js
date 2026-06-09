#!/usr/bin/env node
const fs = require('fs');
const path = require('path');

const file = path.join(__dirname, '..', 'data', 'concepts.json');
const concepts = JSON.parse(fs.readFileSync(file, 'utf-8'));

const mathReplacements = {
  'transformer-001': `A Transformer layer consists of Multi-Head Attention followed by a position-wise Feed-Forward Network (FFN), each wrapped with residual connections and layer normalization.

=== Scaled Dot-Product Attention ===

Given input matrices $Q$ (queries), $K$ (keys), $V$ (values):

$$\\text{Attention}(Q, K, V) = \\text{softmax}\\!\\left(\\frac{QK^\\top}{\\sqrt{d_k}}\\right)V$$

where $d_k$ is the dimension of the key vectors. The $\\sqrt{d_k}$ scaling prevents the dot products from growing too large (which would push softmax into regions with tiny gradients).

=== Multi-Head Attention ===

Instead of one attention function, we run $h$ parallel heads:

$$\\text{head}_i = \\text{Attention}(X W_i^Q,\\; X W_i^K,\\; X W_i^V)$$

$$\\text{MultiHead}(X) = \\text{Concat}(\\text{head}_1, \\ldots, \\text{head}_h)\\, W^O$$

where $W_i^Q \\in \\mathbb{R}^{d_{\\text{model}} \\times d_k}$, $W_i^K \\in \\mathbb{R}^{d_{\\text{model}} \\times d_k}$, $W_i^V \\in \\mathbb{R}^{d_{\\text{model}} \\times d_v}$, $W^O \\in \\mathbb{R}^{hd_v \\times d_{\\text{model}}}$.

Typically $d_k = d_v = d_{\\text{model}} / h$ (e.g., $d_{\\text{model}}=512$, $h=8$, so $d_k=64$).

=== Feed-Forward Network ===

$$\\text{FFN}(x) = \\max(0,\\, x W_1 + b_1)\\, W_2 + b_2$$

A two-layer MLP with ReLU activation, applied identically to each position.

=== Residual + LayerNorm ===

Each sub-layer output:

$$\\text{LayerNorm}(x + \\text{SubLayer}(x))$$

=== Positional Encoding ===

Since attention is permutation-invariant, we add position information:

$$PE_{(pos,\\, 2i)} = \\sin\\!\\left(\\frac{pos}{10000^{2i/d_{\\text{model}}}}\\right)$$

$$PE_{(pos,\\, 2i+1)} = \\cos\\!\\left(\\frac{pos}{10000^{2i/d_{\\text{model}}}}\\right)$$

This allows the model to attend to relative positions because $PE_{(pos+k)}$ can be represented as a linear function of $PE_{(pos)}$.`,

  'attention-001': `=== Single-Head Self-Attention (step by step) ===

Input: $X \\in \\mathbb{R}^{n \\times d_{\\text{model}}}$, a sequence of $n$ token embeddings.

Step 1 — Project to Q, K, V:

$$Q = X W^Q \\quad (W^Q \\in \\mathbb{R}^{d_{\\text{model}} \\times d_k})$$
$$K = X W^K \\quad (W^K \\in \\mathbb{R}^{d_{\\text{model}} \\times d_k})$$
$$V = X W^V \\quad (W^V \\in \\mathbb{R}^{d_{\\text{model}} \\times d_v})$$

Step 2 — Compute raw attention scores:

$$S = Q K^\\top \\in \\mathbb{R}^{n \\times n}$$

$S_{ij} = q_i \\cdot k_j$ (dot product of row $i$ of $Q$ with row $j$ of $K$).

Step 3 — Scale:

$$S_{\\text{scaled}} = \\frac{S}{\\sqrt{d_k}}$$

Why scale? If $d_k$ is large, the dot products grow large in magnitude, pushing softmax into regions with extremely small gradients. Assuming $q$ and $k$ have zero mean and unit variance, their dot product has variance $d_k$, so dividing by $\\sqrt{d_k}$ normalizes it back to unit variance.

Step 4 — Softmax (row-wise):

$$A_{ij} = \\frac{\\exp(S_{\\text{scaled},\\,ij})}{\\sum_m \\exp(S_{\\text{scaled},\\,im})}$$

$A \\in \\mathbb{R}^{n \\times n}$ is the attention weight matrix. Row $i$ sums to 1.

Step 5 — Weighted sum of values:

$$\\text{Output} = A V \\in \\mathbb{R}^{n \\times d_v}$$

$$\\text{output}_i = \\sum_j A_{ij} \\cdot v_j$$

=== Multi-Head Attention ===

Run $h$ independent attention heads with smaller dimensions: $d_k = d_v = d_{\\text{model}} / h$.

$$\\text{head}_i = \\text{Attention}(X W_i^Q,\\; X W_i^K,\\; X W_i^V)$$

$$\\text{MultiHead}(X) = \\text{Concat}(\\text{head}_1, \\ldots, \\text{head}_h)\\, W^O$$

Total parameters: $h \\times (d_{\\text{model}} \\times d_k + d_{\\text{model}} \\times d_k + d_{\\text{model}} \\times d_v) + hd_v \\times d_{\\text{model}} = 4 d_{\\text{model}}^2$ (same as a single large head).

=== Causal (Masked) Self-Attention ===

In decoder / autoregressive models, position $i$ must not attend to positions $j > i$ (future tokens). Before softmax, set $S_{ij} = -\\infty$ for $j > i$. This makes $A_{ij} = 0$ for future positions.`,

  'tokenization-001': `=== BPE Algorithm ===

Input: Training corpus $C$, desired vocabulary size $V$.

Initialize: $\\text{Vocabulary} = \\{\\text{all unique bytes or characters in } C\\}$.
Represent each word as a sequence of characters + end-of-word symbol.

Repeat until $|\\text{Vocabulary}| = V$:

1. Count frequency of all adjacent symbol pairs in corpus:
$\\text{freq}(a, b) =$ number of times $a$ is immediately followed by $b$

2. Find most frequent pair:
$$(a^*, b^*) = \\arg\\max_{(a,b)} \\text{freq}(a, b)$$

3. Merge: replace every occurrence of '$a^*\\; b^*$' with new symbol '$a^*b^*$'

4. Add '$a^*b^*$' to Vocabulary

=== Example Trace ===

Corpus word frequencies: {"low": 5, "lower": 2, "newest": 6, "widest": 3}

Initial tokens: l, o, w, e, r, n, s, t, i, d, _

Iteration 1: Most frequent pair $= (e, s)$ with freq 9
Merge → 'es'. Vocab: $\\{\\ldots, es\\}$

Iteration 2: Most frequent pair $= (es, t)$ with freq 9
Merge → 'est'. Vocab: $\\{\\ldots, es, est\\}$

Iteration 3: Most frequent pair $= (l, o)$ with freq 7
Merge → 'lo'. Vocab: $\\{\\ldots, es, est, lo\\}$

... and so on until target vocab size.

=== Tokenization at Inference ===

Given a new word, apply the learned merge rules in order of priority (most frequent first). This is a greedy left-to-right process.

For 'lowest':

$$l, o, w, e, s, t \\to lo, w, e, s, t \\to lo, w, es, t \\to lo, w, est$$

Final tokens: $[\\text{lo},\\; \\text{w},\\; \\text{est}]$`,

  'pretraining-001': `=== Causal Language Modeling (Autoregressive) ===

Given a sequence of tokens $x = (x_1, x_2, \\ldots, x_T)$, the model learns the probability:

$$P(x) = \\prod_{t=1}^{T} P(x_t \\mid x_1, \\ldots, x_{t-1})$$

Training objective — minimize negative log-likelihood:

$$\\mathcal{L}_{\\text{CLM}} = -\\frac{1}{T} \\sum_{t=1}^{T} \\log P_\\theta(x_t \\mid x_{<t})$$

where $\\theta$ are the model parameters. In practice, this is computed via teacher forcing: at each position, the model predicts the next token given all previous ground-truth tokens.

=== Masked Language Modeling (BERT-style) ===

Randomly mask ~15% of tokens. For each masked position $i$:

$$\\mathcal{L}_{\\text{MLM}} = -\\sum_{i \\in \\text{masked}} \\log P_\\theta(x_i \\mid x_{\\backslash\\text{masked}})$$

The model sees all non-masked tokens (bidirectional context) and predicts the masked ones.

=== Scaling Laws ===

Kaplan et al. (2020) found empirical power laws:

$$L(N) \\approx \\left(\\frac{N_c}{N}\\right)^{\\!\\alpha_N} \\quad \\text{(loss vs. parameters)}$$

$$L(D) \\approx \\left(\\frac{D_c}{D}\\right)^{\\!\\alpha_D} \\quad \\text{(loss vs. data tokens)}$$

$$L(C) \\approx \\left(\\frac{C_c}{C}\\right)^{\\!\\alpha_C} \\quad \\text{(loss vs. compute)}$$

where $\\alpha_N \\approx 0.076$, $\\alpha_D \\approx 0.095$. This means: $10\\times$ more parameters yields a predictable improvement, and there is an optimal ratio of parameters to training tokens for any given compute budget.

Chinchilla (Hoffmann et al., 2022) refined this: for compute-optimal training, parameters and tokens should scale roughly equally. A 70B model should see $\\sim 1.4$T tokens.`,

  'rlhf-001': `=== Stage 1: Supervised Fine-Tuning (SFT) ===

Standard language model loss on demonstration data $D_{\\text{sft}}$:

$$\\mathcal{L}_{\\text{SFT}} = -\\mathbb{E}_{(x,y) \\sim D_{\\text{sft}}} \\left[\\log \\pi_{\\text{SFT}}(y \\mid x)\\right]$$

where $x$ is a prompt and $y$ is a human-written response.

=== Stage 2: Reward Model ===

Given prompt $x$ and two responses $(y_w, y_l)$ where $y_w$ is preferred:

$$\\mathcal{L}_{\\text{RM}} = -\\mathbb{E}_{(x,\\, y_w,\\, y_l)} \\left[\\log \\sigma\\!\\left(r_\\phi(x, y_w) - r_\\phi(x, y_l)\\right)\\right]$$

where $r_\\phi$ is the reward model (outputs a scalar score), $\\sigma$ is the sigmoid function. This is the Bradley-Terry model of pairwise preferences.

=== Stage 3: PPO Optimization ===

Objective — maximize reward while staying close to the SFT policy:

$$J(\\theta) = \\mathbb{E}_{x \\sim D,\\; y \\sim \\pi_\\theta(\\cdot|x)} \\left[r_\\phi(x, y) - \\beta \\cdot \\text{KL}\\!\\left(\\pi_\\theta(\\cdot|x) \\,\\|\\, \\pi_{\\text{SFT}}(\\cdot|x)\\right)\\right]$$

where:
- $\\pi_\\theta$ = the policy (language model) being optimized
- $\\pi_{\\text{SFT}}$ = the reference SFT model (frozen)
- $\\beta$ = KL penalty coefficient (controls how far the model can drift)

$$\\text{KL}(\\pi_\\theta \\| \\pi_{\\text{SFT}}) = \\sum_y \\pi_\\theta(y|x) \\log \\frac{\\pi_\\theta(y|x)}{\\pi_{\\text{SFT}}(y|x)}$$

The KL penalty is critical: without it, the model would exploit reward model blind spots (reward hacking), producing outputs that score high but are degenerate.

PPO clips the policy ratio to $[1-\\varepsilon,\\; 1+\\varepsilon]$ for stable updates:

$$\\mathcal{L}_{\\text{PPO}} = \\min\\!\\left(r_t \\cdot A_t,\\; \\text{clip}(r_t,\\, 1-\\varepsilon,\\, 1+\\varepsilon) \\cdot A_t\\right)$$

where $r_t = \\dfrac{\\pi_\\theta(a_t|s_t)}{\\pi_{\\text{old}}(a_t|s_t)}$ and $A_t$ is the advantage estimate.`,

  'quantization-001': `=== Uniform Quantization ===

Map a floating-point value $x$ to a $b$-bit integer:

$$x_q = \\text{round}\\!\\left(\\frac{x - z}{s}\\right)$$

$$x_{\\text{dequant}} = x_q \\cdot s + z$$

where:
- $s = \\text{scale} = \\dfrac{x_{\\max} - x_{\\min}}{2^b - 1}$
- $z = \\text{zero point} = \\text{round}(-x_{\\min}/s)$
- $b$ = bit width (e.g., 8 for INT8, 4 for INT4)

Quantization error: $|x - x_{\\text{dequant}}| \\leq s/2$

=== Per-Channel vs. Per-Tensor ===

Per-tensor: one $(s, z)$ pair for entire weight matrix.
Per-channel: one $(s, z)$ pair per output channel (row). More accurate because different channels have different ranges.

=== LLM.int8() (Dettmers et al., 2022) ===

Key insight: $\\sim$0.1% of hidden state dimensions are 'emergent outliers' with magnitudes 6–60$\\times$ larger than the rest.

Solution — mixed-precision decomposition for $Y = X W$:

1. Identify outlier dimensions ($|x_i| > \\text{threshold}$)
2. Split:

$$Y = X_{\\text{normal}} W_{\\text{normal}}\\;(\\text{INT8}) + X_{\\text{outlier}} W_{\\text{outlier}}\\;(\\text{FP16})$$

This preserves quality while quantizing 99.9% of computations to INT8.

=== GPTQ (Frantar et al., 2023) ===

Calibration-based PTQ using second-order information. For each column $j$ of weight matrix $W$:

1. Quantize: $w_q^{\\,j} = \\text{round}(w^j / s_j) \\cdot s_j$
2. Compute error: $\\delta_j = w^j - w_q^{\\,j}$
3. Compensate remaining columns:

$$W_{:,\\; j+1:} \\;\\leftarrow\\; W_{:,\\; j+1:} - \\delta_j \\cdot \\frac{[H^{-1}]_{j,\\; j+1:}}{[H^{-1}]_{jj}}$$

where $H = 2 X^\\top X$ is the Hessian of the layer-wise reconstruction loss. This distributes each column's quantization error across the remaining unquantized columns.

=== Memory Savings ===

| Format | Bytes/param | 70B Model |
|--------|------------|-----------|
| FP32 | 4 | 280 GB |
| FP16 | 2 | 140 GB |
| INT8 | 1 | 70 GB |
| INT4 | 0.5 | 35 GB |`,

  'rag-001': `=== Dense Retrieval (Bi-Encoder) ===

Encode query $q$ and document $d$ into vectors using learned encoders:

$$e_q = \\text{Encoder}_Q(q) \\in \\mathbb{R}^d, \\quad e_d = \\text{Encoder}_D(d) \\in \\mathbb{R}^d$$

Relevance score: $\\text{sim}(q, d) = e_q \\cdot e_d$ (dot product).

At index time: encode all documents, build an approximate nearest neighbor (ANN) index (e.g., FAISS with HNSW or IVF).
At query time: encode query, retrieve top-$k$ documents by similarity.

=== RAG Generation ===

Given query $x$ and retrieved documents $\\{z_1, \\ldots, z_k\\}$:

RAG-Sequence (one document generates full answer):

$$P(y|x) \\approx \\sum_{i=1}^{k} P(z_i|x) \\cdot P(y|x, z_i)$$

RAG-Token (mix documents at each token):

$$P(y_t|x, y_{<t}) \\approx \\sum_{i=1}^{k} P(z_i|x) \\cdot P(y_t|x, z_i, y_{<t})$$

In practice, most systems use the simpler approach: concatenate top-$k$ chunks into the prompt and generate.

=== Embedding Similarity ===

Cosine similarity is common:

$$\\cos(e_q, e_d) = \\frac{e_q \\cdot e_d}{\\|e_q\\| \\cdot \\|e_d\\|}$$

Maximum Inner Product Search (MIPS) is equivalent when vectors are normalized.

=== Chunking ===

Documents must be split into chunks that fit the embedding model's context window (typically 512 tokens). Common strategies:

- Fixed-size chunks with overlap
- Sentence-boundary splitting
- Recursive splitting (by section → paragraph → sentence)

Chunk size tradeoff: larger chunks have more context but less precise retrieval.`,

  'react-agent-001': `=== ReAct Formulation ===

An agent operates in a loop with state $s_t$ at each step $t$:

For $t = 1, 2, \\ldots, T$:

$$\\text{thought}_t = \\text{LLM}(\\text{prompt},\\; \\text{history}_{<t})$$

$$\\text{action}_t = \\text{LLM}(\\text{prompt},\\; \\text{history}_{<t},\\; \\text{thought}_t)$$

$$\\text{obs}_t = \\text{Environment}(\\text{action}_t)$$

$$\\text{history}_t = \\text{history}_{t-1} + (\\text{thought}_t,\\; \\text{action}_t,\\; \\text{obs}_t)$$

Termination: when $\\text{action}_t = \\text{Finish}[\\text{answer}]$.

=== Comparison with CoT and Act-only ===

CoT (reasoning only):
$$\\text{thought}_1 \\to \\text{thought}_2 \\to \\cdots \\to \\text{answer}$$
No external information, limited by parametric knowledge.

Act-only:
$$\\text{action}_1 \\to \\text{obs}_1 \\to \\text{action}_2 \\to \\text{obs}_2 \\to \\cdots \\to \\text{answer}$$
No explicit reasoning, leads to suboptimal tool use.

ReAct:
$$\\text{thought}_1 \\to \\text{action}_1 \\to \\text{obs}_1 \\to \\text{thought}_2 \\to \\text{action}_2 \\to \\text{obs}_2 \\to \\cdots$$
Best of both: grounded reasoning + external information.

=== Cost Analysis ===

Tokens per step $\\approx |\\text{prompt}| + |\\text{history}_{<t}| + |\\text{thought}_t| + |\\text{action}_t|$

Context grows linearly with steps. For $k$ steps:

$$\\text{Total tokens} \\approx k \\cdot |\\text{prompt}| + \\frac{k^2 \\cdot \\overline{\\text{step\\_len}}}{2}$$

This quadratic growth in history is a practical limitation: deep multi-step reasoning burns through the context window quickly.

=== Tool Specification ===

Tools are defined as functions with typed schemas:

$$\\text{Tool} = (\\text{name},\\; \\text{description},\\; \\text{parameters}: \\text{JSONSchema})$$

The LLM selects a tool and provides arguments. Modern implementations (Claude, GPT-4) use structured tool_use formats rather than free-text action parsing.`,
};

for (const concept of concepts) {
  if (mathReplacements[concept.id]) {
    concept.math_explanation = mathReplacements[concept.id];
  }
}

fs.writeFileSync(file, JSON.stringify(concepts, null, 2) + '\n', 'utf-8');
console.log('✓ Updated math_explanation for', Object.keys(mathReplacements).length, 'concepts');
