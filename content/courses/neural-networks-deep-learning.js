export default {
  id: "neural-networks-deep-learning",
  version: 1,
  status: "published",
  title: "Neural Networks and Deep Learning",
  subtitle: "Build, train and question neural networks from the maths up",
  summary:
    "Derive and implement neural networks yourself: vectorised forward passes, backpropagation, optimisers, regularisation, convolutions and sequence models, then move to PyTorch and study where deep learning fails.",
  description: `This course takes you from "a neuron is a weighted sum" to building and training networks yourself. You write the forward pass as matrix algebra, derive backpropagation with the chain rule, check your gradients numerically, and implement SGD, momentum and Adam in numpy before touching a framework. Every claim about training behaviour is backed by code you can run on a laptop CPU in seconds.

The middle of the course is about training well: initialisation and vanishing gradients, normalisation, weight decay, dropout and early stopping, and the habits that make results reproducible and bugs findable. You then build convolutions from scratch, train a small convolutional network on scikit-learn's bundled 8x8 handwritten digits, and meet recurrent and 1D-convolutional sequence models, embeddings and autoencoders.

The final module moves your numpy code into PyTorch and then turns critical: shortcut learning, adversarial examples, calibration, memorisation and privacy, and the cost of deep learning compared with simpler models. The capstone is a numpy network on the digits data with a reproducible training script, an ablation study and a model card.

Attention and transformers are taught in [Large Language Models Explained](#/course/llms-explained), so this course does not repeat them.`,
  school: "ai",
  track: "Data Science",
  level: "advanced",
  audience:
    "Learners who can already train and evaluate classical machine learning models in Python and want to understand, implement and critically evaluate neural networks.",
  updated: "2026-12",
  tags: [
    "neural networks",
    "deep learning",
    "backpropagation",
    "numpy",
    "pytorch",
    "convolutional neural networks",
    "regularisation",
    "optimisers",
    "adversarial examples",
    "privacy",
  ],
  skills: [
    "Implement a multi-layer network's forward and backward pass in numpy",
    "Verify analytic gradients with finite-difference gradient checking",
    "Choose and tune optimisers, initialisation, normalisation and regularisation",
    "Implement convolution and train a small convolutional network",
    "Translate numpy training code into an idiomatic PyTorch training loop",
    "Evaluate a network for calibration, robustness, memorisation and fitness for purpose",
  ],
  objectives: [
    "Write the forward pass of a multi-layer network as matrix operations and compute a numerically stable cross-entropy loss",
    "Derive backpropagation with the chain rule, implement it for an MLP and confirm it with gradient checking",
    "Diagnose and fix unstable or overfitting training using initialisation, normalisation, regularisation and early stopping",
    "Implement convolution from scratch and explain how convolutional, recurrent and autoencoder architectures encode assumptions about data",
    "Train a network reproducibly in PyTorch and report its limitations, including adversarial fragility, miscalibration and memorisation",
    "Decide when deep learning is not the right tool, given data size, compute cost and the need for interpretability",
  ],
  prerequisites: {
    courses: ["machine-learning-engineering"],
    knowledge: [
      "Python with numpy arrays: indexing, broadcasting and matrix multiplication with @",
      "Derivatives of common functions, the chain rule and partial derivatives",
      "Matrix multiplication, transposes and vector norms",
      "Training and evaluating a scikit-learn classifier with a train/validation/test split",
    ],
  },
  resources: [
    { title: "Neural network models (supervised) (scikit-learn documentation)", url: "https://scikit-learn.org/stable/modules/neural_networks_supervised.html", note: "How MLPClassifier works, with practical tips on scaling and regularisation" },
    { title: "The digits dataset: load_digits (scikit-learn documentation)", url: "https://scikit-learn.org/stable/modules/generated/sklearn.datasets.load_digits.html", note: "The bundled 8x8 handwritten-digit dataset used throughout the course" },
    { title: "PyTorch documentation", url: "https://pytorch.org/docs/stable/index.html", note: "Reference for tensors, autograd, torch.nn and torch.optim" },
    { title: "NumPy documentation", url: "https://numpy.org/doc/stable/", note: "Arrays, broadcasting and the random Generator API" },
    { title: "Backpropagation (Wikipedia)", url: "https://en.wikipedia.org/wiki/Backpropagation", note: "Overview and history of the algorithm" },
  ],
  glossary: [
    { term: "Forward pass", definition: "Computing a network's outputs from its inputs, layer by layer, with the current parameters." },
    { term: "Logit", definition: "An unnormalised score output by a network before softmax or sigmoid turns it into a probability." },
    { term: "Softmax", definition: "A function that turns a vector of logits into probabilities that are positive and sum to 1." },
    { term: "Cross-entropy loss", definition: "The negative log of the probability a model assigns to the correct class, averaged over examples." },
    { term: "Backpropagation", definition: "Applying the chain rule backwards through a computational graph to get the gradient of the loss with respect to every parameter." },
    { term: "Gradient checking", definition: "Comparing analytic gradients with finite-difference estimates to find bugs in a backward pass." },
    { term: "Mini-batch", definition: "A small random subset of the training set used to estimate the gradient for one update." },
    { term: "Momentum", definition: "An optimiser technique that adds a decaying average of past gradients to each update." },
    { term: "Adam", definition: "An optimiser that scales each parameter's step by running estimates of the gradient's mean and squared magnitude." },
    { term: "Vanishing gradient", definition: "Gradients that shrink layer by layer during backpropagation until early layers barely learn." },
    { term: "He initialisation", definition: "Drawing initial weights with variance 2 / fan-in, which keeps activation scale roughly stable through ReLU layers." },
    { term: "Batch normalisation", definition: "Normalising a layer's activations using mini-batch statistics, followed by a learned scale and shift." },
    { term: "Weight decay", definition: "A penalty that shrinks weights towards zero during training, equivalent to L2 regularisation for plain SGD." },
    { term: "Dropout", definition: "Randomly zeroing units during training so the network cannot rely on any single unit." },
    { term: "Early stopping", definition: "Stopping training when validation performance stops improving and keeping the best checkpoint." },
    { term: "Convolution", definition: "Sliding a small set of shared weights (a kernel) over an input and computing a weighted sum at each position." },
    { term: "Receptive field", definition: "The region of the input that can influence one unit's value." },
    { term: "Recurrent neural network (RNN)", definition: "A network that processes a sequence one step at a time, carrying a hidden state forward." },
    { term: "Embedding", definition: "A learned dense vector that represents a discrete item such as a word or product." },
    { term: "Autoencoder", definition: "A network trained to reconstruct its input through a narrow bottleneck layer." },
    { term: "Adversarial example", definition: "An input changed slightly and deliberately so that a model's prediction changes." },
    { term: "Calibration", definition: "How well a model's predicted probabilities match observed frequencies." },
    { term: "Membership inference", definition: "An attack that guesses whether a specific record was in a model's training data." },
    { term: "DP-SGD", definition: "Differentially private SGD: per-example gradient clipping plus added noise, with a formal privacy accounting." },
  ],
  modules: [
    {
      id: "networks-as-functions",
      title: "Networks as functions",
      summary: "Write a network as matrix algebra, see why non-linearity matters, compute losses without overflow, and document the data a network will learn from.",
      lessons: [
        {
          id: "vectorised-forward-pass",
          title: "The forward pass as matrix algebra",
          objectives: [
            "Write a dense layer as a matrix product plus a bias and track array shapes through a network",
            "Explain why batching examples into a matrix gives the same result as looping over neurons",
            "Count the parameters in a multi-layer perceptron",
          ],
          body: `In [Introduction to Artificial Intelligence](#/course/intro-to-ai) you met a neuron as a weighted sum plus a bias, passed through an activation. That picture is correct, but it is not how anyone implements a network. Real code never loops over neurons. It treats a whole layer, and a whole batch of examples, as one matrix multiplication. This lesson makes that switch, because everything later in the course (backpropagation, convolutions, PyTorch) is written in this form.

## One layer, one line

Put a batch of \`n\` examples with \`d\` features each into a matrix \`X\` of shape \`(n, d)\`. A dense layer with \`k\` units has a weight matrix \`W\` of shape \`(d, k)\` and a bias vector \`b\` of length \`k\`. The layer's pre-activations are:

\`Z = X @ W + b\`

Read the shapes: \`(n, d) @ (d, k)\` gives \`(n, k)\`, one row per example and one column per unit. Entry \`Z[i, j]\` is exactly the neuron sum you already know: example \`i\`'s features weighted by column \`j\` of \`W\`, plus \`b[j]\`. Adding \`b\` relies on numpy **broadcasting**: the length-\`k\` vector is added to every row.

A **multi-layer perceptron** (MLP) is a chain of these layers with an activation \`f\` between them:

\`H = f(X @ W1 + b1)\`, then \`Z = H @ W2 + b2\`.

The output \`Z\` holds **logits**: unnormalised scores, one per class. The next lessons turn them into probabilities and a loss.

## Worked example

The block below builds a two-layer network for 4 examples with 3 features, 5 hidden units and 2 outputs, then recomputes the first example's hidden layer with explicit loops to show the two agree.

\`\`\`python
# Demonstrated (Python 3.13, numpy 2.5)
import numpy as np

rng = np.random.default_rng(0)
X = rng.normal(size=(4, 3))          # 4 examples, 3 features
W1 = rng.normal(size=(3, 5)) * 0.5   # layer 1: 3 inputs -> 5 units
b1 = np.zeros(5)
W2 = rng.normal(size=(5, 2)) * 0.5   # layer 2: 5 units -> 2 outputs
b2 = np.zeros(2)

H = np.maximum(0, X @ W1 + b1)       # hidden activations, shape (4, 5)
Z = H @ W2 + b2                      # output scores, shape (4, 2)
print("X", X.shape, "H", H.shape, "Z", Z.shape)

# The same first example, one neuron at a time with loops
x0 = X[0]
h_loop = [max(0.0, sum(x0[i] * W1[i, j] for i in range(3)) + b1[j]) for j in range(5)]
print("loop matches matrix:", bool(np.allclose(h_loop, H[0])))
print("parameters:", W1.size + b1.size + W2.size + b2.size)
print("first row of Z:", np.round(Z[0], 3).tolist())
\`\`\`

\`\`\`text
X (4, 3) H (4, 5) Z (4, 2)
loop matches matrix: True
parameters: 32
first row of Z: [-0.007, -0.047]
\`\`\`

The parameter count is \`3*5 + 5 + 5*2 + 2 = 32\`. In general a dense layer from \`d\` inputs to \`k\` units has \`d*k + k\` parameters. That formula matters more than it looks: a dense layer from a 224 x 224 colour image (150,528 inputs) to just 1,000 units would need over 150 million weights, which is one reason convolutional layers exist (Module 4).

## Why vectorise?

A common misconception is that vectorising is only about speed. Speed is real: a matrix product calls optimised linear-algebra code, while a Python loop runs one multiplication at a time. The bigger benefit is **correctness you can check**. When every layer is \`X @ W + b\`, you can reason about shapes alone. If \`X\` is \`(32, 64)\` and \`W\` is \`(10, 64)\`, numpy refuses to multiply them, and the error points straight at the bug. A loop with an off-by-one index silently computes the wrong thing.

Two conventions are worth fixing now:

- **Rows are examples.** This course uses \`(n, features)\` throughout. Some textbooks use columns for examples and write \`W @ x\`. Neither is wrong, but mixing them is the most common source of transposed-weight bugs.
- **The batch dimension is free.** The same weights work for \`n = 1\` or \`n = 10,000\`. Nothing in the layer depends on \`n\`, which is why you can train on mini-batches and predict on single examples with the same code.

## What the forward pass does not do

The forward pass only computes outputs from fixed parameters. It does not learn. Learning needs a loss (lesson 3) and gradients (Module 2). Keeping these phases separate in your head, and in your code, makes the backward pass much easier to write: every value computed going forward (\`X\`, \`H\`, \`Z\`) is something backpropagation will need again, so implementations store them in a cache.`,
          keyTerms: [
            { term: "Dense layer", definition: "A layer computing X @ W + b, where every input connects to every unit." },
            { term: "Broadcasting", definition: "numpy's rule for combining arrays of different shapes, such as adding a bias vector to every row of a matrix." },
            { term: "Multi-layer perceptron (MLP)", definition: "A network of dense layers with non-linear activations between them." },
            { term: "Logits", definition: "The raw output scores of a network before they are turned into probabilities." },
          ],
          exercise: {
            type: "code",
            language: "python",
            title: "A dense layer without numpy",
            prompt: "Write `dense(x, W, b)` for **one** example using plain Python lists. `x` has length `d`, `W` is a list of `d` rows each of length `k` (so `W[i][j]` connects input `i` to unit `j`), and `b` has length `k`. Return the list of `k` pre-activations `sum_i x[i] * W[i][j] + b[j]`. Then write `relu_layer(x, W, b)` that applies ReLU to the result.",
            starter: "def dense(x, W, b):\n    # return a list with one value per unit\n    return None\n\n\ndef relu_layer(x, W, b):\n    return None\n",
            solution: "def dense(x, W, b):\n    k = len(b)\n    return [sum(x[i] * W[i][j] for i in range(len(x))) + b[j] for j in range(k)]\n\n\ndef relu_layer(x, W, b):\n    return [max(0.0, z) for z in dense(x, W, b)]\n",
            tests: [
              { name: "two inputs, three units", check: "dense([1.0, 2.0], [[1.0, 0.0, -1.0], [0.5, 1.0, 1.0]], [0.0, 0.5, -1.0]) == [2.0, 2.5, 0.0]" },
              { name: "bias only when x is zero", check: "dense([0.0, 0.0], [[3.0], [4.0]], [0.25]) == [0.25]" },
              { name: "ReLU clips negatives", check: "relu_layer([1.0, 1.0], [[1.0, -2.0], [1.0, -2.0]], [0.0, 1.0]) == [2.0, 0.0]" },
              { name: "output length equals number of units", check: "len(dense([1.0, 2.0, 3.0], [[1, 2, 3, 4]] * 3, [0, 0, 0, 0])) == 4" },
            ],
            hints: [
              "Loop over units j on the outside and inputs i on the inside.",
              "Column j of W is W[0][j], W[1][j], ..., W[d-1][j].",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "`X` has shape `(32, 64)` and a dense layer has `W` of shape `(64, 10)` and `b` of length 10. What is the shape of `X @ W + b`?",
              options: ["(32, 10)", "(64, 10)", "(10, 32)", "(32, 64, 10)"],
              answer: 0,
              feedback: [
                "Right: (32, 64) @ (64, 10) gives one row per example and one column per unit, and broadcasting adds b to each row.",
                "That is the shape of W itself. The batch dimension of 32 stays in the result.",
                "This would be the transposed layout. With rows as examples, the batch dimension comes first.",
                "Matrix multiplication contracts the shared dimension of 64, so it does not appear in the result.",
              ],
              explain: "Matrix multiplication keeps the outer dimensions: (32, 64) @ (64, 10) is (32, 10).",
            },
            {
              type: "fill",
              prompt: "A network maps 64 inputs to 32 hidden units, then to 10 outputs. Including biases, it has ____ parameters.",
              accept: ["2410", "2,410"],
              explain: "Each dense layer has inputs x units weights plus one bias per unit: 64*32 + 32 = 2,080 and 32*10 + 10 = 330, so 2,410 in total.",
            },
          ],
          takeaways: [
            "A dense layer for a whole batch is one line: Z = X @ W + b, with shapes (n, d) @ (d, k) giving (n, k).",
            "A dense layer from d inputs to k units has d*k + k parameters, which grows quickly for large inputs.",
            "Vectorised code is faster and easier to check: shape errors expose bugs that loops hide.",
          ],
          resources: [
            { title: "Broadcasting (NumPy documentation)", url: "https://numpy.org/doc/stable/user/basics.broadcasting.html", note: "The exact rules for adding a bias vector to a matrix" },
          ],
        },
        {
          id: "activations-non-linearity",
          title: "Activations and why non-linearity matters",
          objectives: [
            "Show algebraically and in code that stacked linear layers collapse into one",
            "Compare ReLU, sigmoid and tanh by output range and gradient behaviour",
            "Choose an output activation that matches the task",
          ],
          body: `It is tempting to think that a deeper network is automatically a more powerful one. Without non-linear activations, that is false: a hundred linear layers compute exactly what one linear layer computes. This lesson proves that, shows it on data, and compares the activations you will use for the rest of the course.

## Linear layers collapse

Take two layers with no activation: \`(X @ W1 + b1) @ W2 + b2\`. Multiply out and you get \`X @ (W1 @ W2) + (b1 @ W2 + b2)\`. That is a single layer with weights \`W1 @ W2\` and bias \`b1 @ W2 + b2\`. However many layers you stack, the result is still one matrix and one bias, so the decision boundary for a classifier is still a straight line (a hyperplane in higher dimensions).

The block below checks the algebra numerically, then trains the same 16-16 network shape on scikit-learn's \`make_circles\` data (one class inside a ring of the other) with three activations. \`identity\` means no activation at all.

\`\`\`python
# Demonstrated (Python 3.13, numpy 2.5, scikit-learn 1.10)
import numpy as np
from sklearn.datasets import make_circles
from sklearn.model_selection import train_test_split
from sklearn.neural_network import MLPClassifier

# 1. Two linear layers with no activation collapse into one.
rng = np.random.default_rng(0)
X = rng.normal(size=(6, 2))
W1, W2 = rng.normal(size=(2, 8)), rng.normal(size=(8, 1))
two_layers = (X @ W1) @ W2
one_layer = X @ (W1 @ W2)
print("same outputs:", bool(np.allclose(two_layers, one_layer)), "| merged weight shape:", (W1 @ W2).shape)

# 2. Same network shape, different activation, on concentric circles.
X, y = make_circles(n_samples=600, noise=0.1, factor=0.5, random_state=0)
X_tr, X_te, y_tr, y_te = train_test_split(X, y, test_size=0.3, random_state=0)
for act in ["identity", "relu", "tanh"]:
    net = MLPClassifier(hidden_layer_sizes=(16, 16), activation=act, max_iter=2000, random_state=0)
    net.fit(X_tr, y_tr)
    print(f"{act:8s} test accuracy: {net.score(X_te, y_te):.3f}")
\`\`\`

\`\`\`text
same outputs: True | merged weight shape: (2, 1)
identity test accuracy: 0.617
relu     test accuracy: 0.972
tanh     test accuracy: 0.972
\`\`\`

The identity network has two hidden layers and hundreds of parameters, yet it can only draw a straight line through a ring, so it scores barely better than guessing. Add a non-linearity and the same architecture bends its boundary around the inner circle.

## The common activations

| Activation | Formula | Output range | Derivative |
|---|---|---|---|
| ReLU | \`max(0, z)\` | 0 to infinity | 1 for z > 0, 0 for z < 0 |
| Sigmoid | \`1 / (1 + exp(-z))\` | 0 to 1 | \`s(z) * (1 - s(z))\`, at most 0.25 |
| Tanh | \`(exp(z) - exp(-z)) / (exp(z) + exp(-z))\` | -1 to 1 | \`1 - tanh(z)**2\`, at most 1 |

The derivative column matters as much as the formula. During backpropagation (Module 2), each layer multiplies the incoming gradient by its activation's derivative. Sigmoid's derivative is never more than 0.25, so a chain of sigmoid layers shrinks gradients at every step. This is the **vanishing gradient** problem you will measure in Module 3. ReLU's derivative is exactly 1 for positive inputs, which is the main reason ReLU became the default for hidden layers.

ReLU has its own failure: a unit whose pre-activation is negative for every training example outputs 0 and gets zero gradient, so it never recovers. People call this a **dead ReLU**. Variants such as Leaky ReLU (a small slope for negative inputs) and GELU (a smooth curve used in many recent architectures) reduce the problem.

## Hidden versus output activations

A second misconception is that every layer should use the same activation. Hidden layers use an activation chosen for good gradients (usually ReLU or a variant). The **output** layer's activation is chosen by the task:

- **Multi-class classification:** no activation on the final layer, then softmax inside the loss (next lesson).
- **Binary or multi-label classification:** a sigmoid per output, giving independent probabilities.
- **Regression:** no activation, so outputs can take any real value.

Putting ReLU on a regression output, for example, makes negative predictions impossible, and the network cannot learn targets below zero however long it trains.

## Width, depth and the approximation theorem

The **universal approximation theorem** says a network with one hidden layer and a suitable non-linearity can approximate any continuous function on a bounded region, given enough units. People sometimes read it as "one layer is enough". It is a statement about what is possible, not about how many units you need or whether gradient descent will find the weights. In practice, depth lets networks reuse features (edges, then strokes, then digits), which is often far more parameter-efficient than one very wide layer.`,
          keyTerms: [
            { term: "Activation function", definition: "A non-linear function applied to each unit's pre-activation." },
            { term: "ReLU", definition: "Rectified linear unit: max(0, z)." },
            { term: "Dead ReLU", definition: "A ReLU unit that outputs zero for every input and therefore receives no gradient." },
            { term: "Universal approximation theorem", definition: "A result that one hidden layer with enough units can approximate any continuous function on a bounded region." },
          ],
          exercise: {
            type: "code",
            language: "python",
            title: "Activations and their derivatives",
            prompt: "Using only the `math` module, write `relu(z)`, `relu_grad(z)` (use 0 for z <= 0), `sigmoid(z)` and `sigmoid_grad(z)` for a single float. Then write `mlp_forward(x, W1, b1, W2, b2)` for one example using lists: a hidden layer with ReLU followed by an output layer with sigmoid on each unit. `W1[i][j]` connects input `i` to hidden unit `j`.",
            starter: "import math\n\ndef relu(z):\n    return None\n\ndef relu_grad(z):\n    return None\n\ndef sigmoid(z):\n    return None\n\ndef sigmoid_grad(z):\n    return None\n\ndef mlp_forward(x, W1, b1, W2, b2):\n    return None\n",
            solution: "import math\n\ndef relu(z):\n    return max(0.0, z)\n\ndef relu_grad(z):\n    return 1.0 if z > 0 else 0.0\n\ndef sigmoid(z):\n    return 1.0 / (1.0 + math.exp(-z))\n\ndef sigmoid_grad(z):\n    s = sigmoid(z)\n    return s * (1.0 - s)\n\ndef layer(x, W, b):\n    return [sum(x[i] * W[i][j] for i in range(len(x))) + b[j] for j in range(len(b))]\n\ndef mlp_forward(x, W1, b1, W2, b2):\n    h = [relu(z) for z in layer(x, W1, b1)]\n    return [sigmoid(z) for z in layer(h, W2, b2)]\n",
            tests: [
              { name: "relu", check: "relu(-2.0) == 0.0 and relu(3.5) == 3.5" },
              { name: "relu gradient", check: "relu_grad(-1.0) == 0.0 and relu_grad(0.0) == 0.0 and relu_grad(2.0) == 1.0" },
              { name: "sigmoid at zero is 0.5", check: "abs(sigmoid(0.0) - 0.5) < 1e-12" },
              { name: "sigmoid gradient peaks at 0.25", check: "abs(sigmoid_grad(0.0) - 0.25) < 1e-12 and sigmoid_grad(4.0) < 0.02" },
              { name: "MLP forward", check: "abs(mlp_forward([1.0, -1.0], [[1.0, 2.0], [1.0, -1.0]], [0.0, 0.0], [[1.0], [1.0]], [-3.0])[0] - 0.5) < 1e-12" },
            ],
            hints: [
              "sigmoid_grad can reuse sigmoid: s * (1 - s).",
              "In the MLP test the hidden pre-activations are 0 and 3, so ReLU gives [0, 3], and the output sum is 0 + 3 - 3 = 0.",
            ],
          },
          check: [
            {
              type: "scenario",
              prompt: "What is the most likely cause?",
              scenario: "A colleague trains a regression network to predict temperature changes, which range from -8 to +6 degrees. Training loss falls at first, then flattens. Every prediction on the validation set is 0 or above. The final layer is `Dense(1)` followed by `ReLU`.",
              options: [
                "The learning rate is too small for the final layer",
                "The output ReLU turns every negative prediction into exactly zero",
                "The network needs more hidden layers to model negative numbers",
                "Validation data was scaled differently from training data",
              ],
              answer: 1,
              feedback: [
                "A slow learning rate would slow progress overall, but it would not make every prediction non-negative.",
                "Right: ReLU maps every negative pre-activation to 0, so negative targets are unreachable. Regression outputs should have no activation.",
                "Depth does not help when the final operation clips all negatives to 0.",
                "A scaling mismatch would shift predictions, but would not produce a hard floor at exactly 0.",
              ],
              explain: "The output activation sets the range of possible predictions. ReLU's range is 0 and above.",
            },
            {
              type: "single",
              prompt: "A network has ten dense layers and no activation functions anywhere. Which statement is true?",
              options: [
                "It computes the same functions as one dense layer",
                "It can fit any continuous function given enough units",
                "It trains faster than a ReLU network of the same size",
                "It will overfit more than a one-layer network",
              ],
              answer: 0,
              feedback: [
                "Right: the product of the weight matrices is itself one matrix, so the whole stack is one affine map.",
                "Universal approximation needs a non-linear activation. Without one, every function is affine.",
                "Speed is not the issue. It can only express affine functions, however long it trains.",
                "Its capacity is no larger than one affine layer, so extra layers add no extra flexibility.",
              ],
              explain: "Composing affine maps gives an affine map, so depth without non-linearity adds no expressive power.",
            },
          ],
          takeaways: [
            "Stacked linear layers collapse into one; non-linear activations are what give depth its power.",
            "Sigmoid's derivative is at most 0.25, which shrinks gradients; ReLU's is 1 for positive inputs.",
            "Choose the output activation from the task: none for regression, sigmoid for independent labels, softmax for one-of-k classes.",
          ],
        },
        {
          id: "losses-stable-softmax",
          title: "Losses, softmax and numerical stability",
          objectives: [
            "Compute softmax and cross-entropy from logits without overflow",
            "Explain why cross-entropy punishes confident mistakes heavily",
            "Match a loss function to a prediction task",
          ],
          body: `A loss turns a network's outputs and the true labels into one number that training will minimise. For classification, the standard choice is **softmax followed by cross-entropy**. Both are short formulas, and both break in ways that waste hours if you implement them naively.

## Softmax

Softmax turns a vector of logits \`z\` into probabilities: \`p_i = exp(z_i) / sum_j exp(z_j)\`. Every output is positive and they sum to 1. Softmax only cares about the **differences** between logits: adding the same constant \`c\` to every logit multiplies every \`exp\` by \`exp(c)\`, which cancels in the ratio.

That property is the fix for its main numerical problem. \`exp(1000)\` overflows a 64-bit float to infinity, and \`inf / inf\` is \`nan\`. Subtracting the largest logit before exponentiating keeps every exponent at or below zero without changing the answer.

## Cross-entropy

For one example with correct class \`t\`, cross-entropy loss is \`-log(p_t)\`. If the model gives the right class probability 1, the loss is 0. As \`p_t\` approaches 0, the loss grows without limit. Computing \`log(softmax(z))\` in two steps is fragile: when \`p_t\` underflows to exactly 0, \`log(0)\` is minus infinity. The stable route works directly with logits:

\`log p_t = z_t - log(sum_j exp(z_j))\`

and the **log-sum-exp** term is computed after subtracting the maximum. Frameworks do this for you when you pass logits to the loss (in PyTorch, \`nn.CrossEntropyLoss\` expects logits, not probabilities). Passing probabilities instead applies softmax twice, which is a silent and common bug.

\`\`\`python
# Demonstrated (Python 3.13, numpy 2.5)
import numpy as np

def softmax_naive(z):
    e = np.exp(z)
    return e / e.sum()

def softmax_stable(z):
    e = np.exp(z - z.max())
    return e / e.sum()

def cross_entropy_from_logits(z, target):
    z = z - z.max()
    log_probs = z - np.log(np.exp(z).sum())   # log-sum-exp trick
    return -log_probs[target]

small = np.array([2.0, 1.0, 0.1])
large = np.array([1000.0, 999.0, 998.1])   # the same gaps, shifted by 998

print("stable, small:", np.round(softmax_stable(small), 4).tolist())
print("stable, large:", np.round(softmax_stable(large), 4).tolist())
with np.errstate(over="ignore", invalid="ignore"):
    print("naive,  large:", softmax_naive(large).tolist())

print("loss, correct class 0:", round(float(cross_entropy_from_logits(small, 0)), 4))
print("loss, correct class 2:", round(float(cross_entropy_from_logits(small, 2)), 4))
confident_wrong = np.array([0.0, 0.0, 50.0])
print("loss, confident and wrong:", round(float(cross_entropy_from_logits(confident_wrong, 0)), 4))
\`\`\`

\`\`\`text
stable, small: [0.659, 0.2424, 0.0986]
stable, large: [0.659, 0.2424, 0.0986]
naive,  large: [nan, nan, nan]
loss, correct class 0: 0.417
loss, correct class 2: 2.317
loss, confident and wrong: 50.0
\`\`\`

The two logit vectors have identical gaps, so the stable softmax gives identical probabilities. The naive version returns \`nan\` for the large one. Notice the losses too: when the right class has probability 0.659 the loss is 0.417, and when it has 0.0986 the loss is 2.317. A model that puts almost all its probability on the wrong class pays a loss of 50 for that one example.

## Why not just use accuracy?

A frequent question is why networks are not trained to maximise accuracy directly. Accuracy only changes when a prediction crosses the decision threshold, so for almost every small change to the weights its gradient is zero. Gradient descent gets no signal. Cross-entropy changes smoothly with every probability, rewards becoming more confident when right and penalises confident mistakes most of all. It is also the negative log-likelihood of the labels under the model, so minimising it is maximum-likelihood estimation.

The steep penalty has a cost. A handful of **mislabelled** training examples can dominate the loss, pulling the network towards memorising them. That is one reason to clean labels before training and to look at the highest-loss training examples: they are often labelling errors.

## Choosing a loss

| Task | Output layer | Loss |
|---|---|---|
| One of k classes | k logits | softmax cross-entropy |
| Independent yes/no labels | one logit per label | sigmoid binary cross-entropy |
| Real-valued target | linear output | mean squared error (or absolute error if outliers matter) |

The loss defines what "better" means for the network. If the loss does not reflect what you care about, for example equal weight on every class when one class is rare and costly, the network will faithfully optimise the wrong thing.`,
          keyTerms: [
            { term: "Softmax", definition: "exp(z_i) / sum_j exp(z_j): turns logits into probabilities." },
            { term: "Cross-entropy", definition: "-log of the probability the model gives the correct class." },
            { term: "Log-sum-exp trick", definition: "Subtracting the maximum before exponentiating to compute log(sum(exp(z))) without overflow." },
            { term: "Negative log-likelihood", definition: "The negative log of the probability a model assigns to the observed data; minimising it is maximum-likelihood estimation." },
          ],
          exercise: {
            type: "code",
            language: "python",
            title: "Stable softmax and cross-entropy",
            prompt: "Write `softmax(z)` for a list of logits that does not overflow for large values, and `cross_entropy(z, target)` that returns `-log p_target` computed from the logits with the log-sum-exp trick. Use only the `math` module.",
            starter: "import math\n\ndef softmax(z):\n    return None\n\ndef cross_entropy(z, target):\n    return None\n",
            solution: "import math\n\ndef softmax(z):\n    m = max(z)\n    e = [math.exp(v - m) for v in z]\n    s = sum(e)\n    return [v / s for v in e]\n\ndef cross_entropy(z, target):\n    m = max(z)\n    lse = m + math.log(sum(math.exp(v - m) for v in z))\n    return lse - z[target]\n",
            tests: [
              { name: "probabilities sum to 1", check: "abs(sum(softmax([2.0, 1.0, 0.1])) - 1.0) < 1e-12" },
              { name: "known values", check: "abs(softmax([2.0, 1.0, 0.1])[0] - 0.6590011388859679) < 1e-9" },
              { name: "large logits do not overflow", check: "abs(softmax([1000.0, 1000.0])[0] - 0.5) < 1e-12" },
              { name: "cross-entropy of uniform logits", check: "abs(cross_entropy([3.0, 3.0, 3.0, 3.0], 2) - math.log(4)) < 1e-12" },
              { name: "confident and wrong", check: "abs(cross_entropy([0.0, 800.0], 0) - 800.0) < 1e-9" },
            ],
            hints: [
              "Subtract max(z) from every logit before calling math.exp.",
              "log-sum-exp(z) = m + log(sum(exp(z_j - m))) where m = max(z). Then the loss is log-sum-exp(z) - z[target].",
            ],
          },
          check: [
            {
              type: "debug",
              prompt: "This PyTorch-style training step gives a loss that barely moves, even though the model and data are fine. Click the line with the bug.",
              language: "python",
              code: "logits = model(x_batch)\nprobs = torch.softmax(logits, dim=1)\nloss = nn.CrossEntropyLoss()(probs, y_batch)\noptimizer.zero_grad()\nloss.backward()\noptimizer.step()",
              answerLine: 3,
              fix: "loss = nn.CrossEntropyLoss()(logits, y_batch)",
              explain: "nn.CrossEntropyLoss applies log-softmax itself and expects raw logits. Passing probabilities applies softmax twice, which squashes the outputs into a narrow range and weakens the gradients.",
            },
            {
              type: "single",
              prompt: "Logits `[4.0, 2.0]` give probabilities of about 0.88 and 0.12. What do logits `[104.0, 102.0]` give?",
              options: [
                "Probabilities closer to 1 and 0",
                "Still about 0.88 and 0.12",
                "nan for both classes",
                "About 0.50 and 0.50",
              ],
              answer: 1,
              feedback: [
                "Softmax depends only on differences between logits. The gap is still 2.",
                "Right: adding 100 to both logits leaves their difference, and so the probabilities, unchanged.",
                "exp(104) is large but does not overflow in float64, so even naive code survives here. In float32 it would overflow, which is one reason to subtract the maximum first.",
                "The gap of 2 is unchanged, so the probabilities stay unequal.",
              ],
              explain: "softmax(z + c) = softmax(z) for any constant c, which is exactly why subtracting the maximum is safe.",
            },
          ],
          takeaways: [
            "Subtract the largest logit before exponentiating: softmax is unchanged and overflow disappears.",
            "Compute cross-entropy from logits with log-sum-exp; frameworks expect logits, not probabilities.",
            "Cross-entropy is smooth and punishes confident mistakes heavily, so mislabelled examples can dominate it.",
          ],
        },
        {
          id: "datasets-for-deep-learning",
          title: "Datasets for deep learning: documentation, licensing and consent",
          objectives: [
            "Inspect a dataset's shape, range, balance and duplicates before training on it",
            "Find what a dataset's documentation does and does not say about its origin",
            "Identify licensing, consent and documentation questions to answer before using a dataset",
          ],
          body: `Deep learning is hungry for data, and the habits that come with that hunger are risky: scraping whatever is reachable, reusing a benchmark without reading its documentation, and assuming that "publicly available" means "free to use for anything". A network learns whatever regularities are in its data, including errors, duplicates and the way the data was collected. This lesson treats the dataset as part of the model.

## The course dataset

Most of this course uses scikit-learn's bundled **digits** dataset: 8x8 greyscale images of handwritten digits. It ships with the library, needs no download and runs on any laptop. Before training anything, inspect it.

\`\`\`python
# Demonstrated (Python 3.13, numpy 2.5, scikit-learn 1.10)
import numpy as np
from sklearn.datasets import load_digits

digits = load_digits()
X, y = digits.data, digits.target
print("images:", digits.images.shape, "| flattened:", X.shape)
print("pixel values:", int(X.min()), "to", int(X.max()), "| missing:", int(np.isnan(X).sum()))
counts = np.bincount(y)
print("examples per class: min", counts.min(), "max", counts.max())

# Exact duplicate images (a leak if one copy lands in train and one in test)
n_unique = len(np.unique(X, axis=0))
print("exact duplicate images:", len(X) - n_unique)
print("always-zero pixels:", int((X.std(axis=0) == 0).sum()), "of", X.shape[1])

# What the documentation says about who produced the data
for line in digits.DESCR.splitlines():
    if "copy of the test set" in line or "43 people" in line:
        print("DESCR:", line.strip())
print("writer id column provided:", "writer" in digits.keys())
\`\`\`

\`\`\`text
images: (1797, 8, 8) | flattened: (1797, 64)
pixel values: 0 to 16 | missing: 0
examples per class: min 174 max 183
exact duplicate images: 0
always-zero pixels: 3 of 64
DESCR: This is a copy of the test set of the UCI ML hand-written digits datasets
DESCR: total of 43 people, 30 contributed to the training set and different 13
writer id column provided: False
\`\`\`

The checks are reassuring on the surface: no missing values, balanced classes, no exact duplicates. Three pixels are zero in every image, so they carry no information (harmless, but worth knowing before you standardise features and divide by a standard deviation of 0). The documentation lines are the interesting part. The bundled set is a copy of the UCI **test** set, which was written by 13 people. So 1,797 images come from a small number of writers, and the data has **no writer column**.

## Why that matters for evaluation

A random train/test split will put digits from the same writer on both sides. A network can then score well partly by recognising each person's handwriting style, which says little about how it would do on a new writer. In [Machine Learning Engineering](#/course/machine-learning-engineering) you used group splits to stop exactly this kind of leakage; here you cannot, because the grouping variable was never published. The honest response is not to pretend otherwise: report that test accuracy on random splits of this dataset is likely optimistic for unseen writers. You will put that sentence in your capstone model card.

## Cleaning data for networks

Networks are flexible enough to fit noise, so cleaning matters more, not less:

- **Exact and near duplicates** across splits inflate test scores. Check with hashing or \`np.unique\` before splitting, and deduplicate or group them.
- **Label errors** are common in large datasets. Cross-entropy punishes confident mistakes hardest, so after training, the highest-loss training examples are a cheap list of candidates to re-check by hand.
- **Constant and out-of-range values** (a pixel stored as 255 in a dataset scaled 0 to 16, say) usually signal a pipeline bug rather than real signal.
- **Hidden structure** such as writer, hospital, camera or collection date determines how you should split, even when it is not a feature.

## Licensing, consent and documentation

"Publicly available" describes access, not permission. Before using any dataset, answer three groups of questions:

1. **Licence.** What does the licence allow: research only, commercial use, redistribution, derived models? Some image collections are lists of links to photos whose individual copyrights belong to the photographers. A dataset licence cannot grant rights the publisher never had.
2. **Consent and people.** Did the people in the data agree to this use? Faces, voices, handwriting, medical images and text can all identify people. Data collected for one purpose (a form, a clinic visit, a social post) is not automatically fair game for training a model. Data protection law in many places, including the UK and EU GDPR, requires a lawful basis and limits reuse for new purposes.
3. **Documentation.** Who collected it, when, how, and with what known gaps? Proposals such as *datasheets for datasets* ask creators to answer these questions in writing. If the documentation is thin, your model card has to say so.

For learning, you can avoid most of these problems by using bundled datasets with known provenance, as this course does, or **synthetic** data from generators such as \`make_moons\`. Synthetic data has no people in it, and you control exactly what pattern it contains, which also makes it ideal for testing whether your code works at all.

## Collect less

Responsible collection starts before any data exists. Collect only the fields the model needs, keep raw identifiable data separate from training copies, set a retention period, and record the purpose. Module 5 shows that networks can memorise individual training examples, so anything sensitive that goes into training can come back out.`,
          keyTerms: [
            { term: "Provenance", definition: "Where data came from, who produced it, and how it was collected and processed." },
            { term: "Datasheet for a dataset", definition: "A structured document describing a dataset's motivation, composition, collection process, uses and limitations." },
            { term: "Synthetic data", definition: "Data generated by a program to have known properties, rather than collected from people or the world." },
            { term: "Group leakage", definition: "Optimistic evaluation caused by related examples, such as one writer's digits, appearing in both training and test sets." },
          ],
          exercise: {
            type: "classify",
            title: "Ready to train, or needs work first?",
            prompt: "For each dataset situation, decide whether it is ready to use for training as described or needs action first.",
            categories: ["Ready to use as described", "Needs action before training"],
            items: [
              { text: "make_moons data generated with a fixed random_state for testing a new training loop", category: "Ready to use as described" },
              { text: "A folder of profile photos scraped from a public social network, with no licence or consent record", category: "Needs action before training" },
              { text: "Medical scans from three hospitals, split randomly by image when the model will be deployed at a fourth hospital", category: "Needs action before training" },
              { text: "scikit-learn's bundled digits, used for a course exercise, with the writer-leakage caveat recorded", category: "Ready to use as described" },
              { text: "A product-review dataset where 4% of reviews appear twice with different star ratings", category: "Needs action before training" },
              { text: "Customer support chats collected for quality monitoring, now proposed for training a chatbot", category: "Needs action before training" },
            ],
            explain: "Synthetic data and well-documented bundled data with recorded caveats are fine for learning. Scraped personal data lacks consent and licence; hospital data needs a split by hospital; conflicting duplicates need cleaning; data collected for one purpose needs a lawful basis and review before reuse for another.",
          },
          check: [
            {
              type: "scenario",
              prompt: "What is the most accurate way to report this result?",
              scenario: "You train a network on a random 80/20 split of scikit-learn's digits data and get high test accuracy. A colleague wants to quote this number as the expected accuracy for handwriting from new customers.",
              options: [
                "Quote it, adding that writers appear on both sides of the split and new writers may score lower",
                "Quote it unchanged: the test images were never used in training, and that is all a test set has to offer",
                "Do not report any accuracy figure at all for this dataset, not even for comparing models with each other",
                "Retrain with a writer-based group split first, and quote only the accuracy from that new evaluation",
              ],
              answer: 0,
              feedback: [
                "Right: the dataset has no writer column, so a group split is impossible, and the honest move is to state the likely optimism.",
                "The images are unseen, but the writers are not. The model can exploit each writer's style.",
                "The result is still useful for comparing models on this dataset; it just does not transfer directly to new writers.",
                "That would be the right fix, but the bundled data does not include writer identifiers, so you cannot do it.",
              ],
              explain: "The documentation says 1,797 images come from 13 writers and no writer id is provided, so random splits measure a mix of within-writer and new-image generalisation.",
            },
            {
              type: "multi",
              prompt: "A team wants to train an image model on photos downloaded from public web pages. Which questions must they answer before training? Select all that apply.",
              options: [
                "Does the licence of each image allow this use and any derived model?",
                "Can people in the photos be identified, and is there a lawful basis to process them?",
                "Is the download speed fast enough to fetch every image within a week?",
                "Which file format gives the smallest images on disk?",
                "Is there documentation of how and when the images were collected?",
              ],
              answers: [0, 1, 4],
              feedback: [
                "Correct: public access is not permission, and copyright stays with the creator.",
                "Correct: identifiable people bring data protection duties, whatever the source.",
                "Throughput is an engineering detail, not a precondition for responsible use.",
                "Storage format is a later engineering choice and raises no consent or licence question.",
                "Correct: without provenance you cannot describe the data's limits in a model card.",
              ],
              explain: "Licence, consent or lawful basis, and documentation all have to be settled first; storage and speed do not.",
            },
          ],
          takeaways: [
            "Inspect shape, ranges, balance, duplicates and documentation before training anything.",
            "The bundled digits come from 13 writers with no writer column, so random-split accuracy is optimistic for new writers.",
            "Public access is not permission: check licence, consent or lawful basis, and documentation before use.",
          ],
          resources: [
            { title: "load_digits (scikit-learn documentation)", url: "https://scikit-learn.org/stable/modules/generated/sklearn.datasets.load_digits.html", note: "API and description of the bundled digits dataset" },
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "scenario",
            prompt: "Which change fixes the error?",
            scenario: "A batch `X` has shape `(16, 64)`. A colleague stores the first layer's weights as `W` with shape `(32, 64)` and bias `b` of length 32, then calls `X @ W + b`. numpy raises a shape mismatch error.",
            options: [
              "Compute `X @ W.T + b`",
              "Reshape `X` to `(64, 16)` and leave `W` unchanged",
              "Change the bias to length 64 to match the number of features",
              "Use elementwise `X * W` instead of the matrix product",
            ],
            answer: 0,
            feedback: [
              "Right: W is stored as (units, inputs). Its transpose is (64, 32), so (16, 64) @ (64, 32) gives (16, 32).",
              "(64, 16) @ (32, 64) still does not line up, and swapping the batch axis would mix up examples and features.",
              "The bias length follows the number of units (32), not the number of features.",
              "Elementwise multiplication of (16, 64) and (32, 64) does not broadcast, and it is not a dense layer anyway.",
            ],
            explain: "With rows as examples, W must be (inputs, units). A weight matrix stored as (units, inputs) needs transposing.",
          },
          {
            type: "scenario",
            prompt: "What is the most likely cause of the nan loss?",
            scenario: "A from-scratch numpy classifier trains normally for 30 epochs. Its logits grow steadily as it becomes confident. At epoch 31 the loss prints as `nan`, and every later epoch is `nan` too. The softmax is written as `np.exp(z) / np.exp(z).sum(axis=1, keepdims=True)`.",
            options: [
              "The labels contain a class index that is outside the valid range of the logits",
              "Large logits overflow `np.exp` to infinity, and `inf / inf` is nan",
              "The learning rate is too small for the optimiser to make any further progress",
              "Cross-entropy is undefined once there are more than two classes in the data",
            ],
            answer: 1,
            feedback: [
              "A bad label index would usually raise an IndexError straight away, not after 30 normal epochs.",
              "Right: once a logit passes about 709, exp overflows in float64. Subtracting the row maximum first prevents it.",
              "A small learning rate makes training slow; it does not create nan values.",
              "Cross-entropy works for any number of classes; softmax cross-entropy is the standard multi-class loss.",
            ],
            explain: "The naive softmax is only safe for moderate logits. The stable version subtracts each row's maximum before exponentiating.",
          },
          {
            type: "multi",
            prompt: "A two-layer network with no activations cannot separate `make_circles` data. Which changes could let a network with the same hidden and output sizes separate the classes? Select all that apply.",
            options: [
              "Insert ReLU between the two layers",
              "Insert tanh between the two layers",
              "Add a third linear layer with no activation",
              "Double the learning rate and train for longer",
              "Add a hand-made feature x1**2 + x2**2 to the inputs",
            ],
            answers: [0, 1, 4],
            feedback: [
              "Correct: a non-linearity lets the network bend its decision boundary.",
              "Correct: tanh is non-linear too, and it reached the same accuracy as ReLU in the lesson's demonstration.",
              "Another linear layer still collapses into one affine map.",
              "Training longer cannot fix a model that can only draw straight boundaries.",
              "Correct: the squared radius makes the classes linearly separable, which is feature engineering doing the work the hidden layer would otherwise learn.",
            ],
            explain: "Either a non-linear activation or a non-linear input feature lets a linear boundary in some space become a circle in the original space.",
          },
          {
            type: "fill",
            prompt: "A dense layer maps 100 inputs to 20 units. Including biases, it has ____ parameters.",
            accept: ["2020", "2,020"],
            explain: "100 * 20 weights plus 20 biases is 2,020.",
          },
          {
            type: "code",
            prompt: "Complete the stable softmax for a 1D numpy array `z`.",
            language: "python",
            code: "e = np.exp(z - ____)\np = e / e.sum()",
            accept: ["z.max()", "np.max(z)", "max(z)", "np.amax(z)"],
            explain: "Subtracting the largest logit keeps every exponent at or below zero and leaves the probabilities unchanged.",
          },
          {
            type: "single",
            prompt: "A network tags photos with any number of labels from a list of 12 (for example both \"beach\" and \"dog\"). Which output layer and loss fit this task?",
            options: [
              "12 logits with a softmax and categorical cross-entropy loss",
              "12 logits, each with sigmoid and binary cross-entropy",
              "One linear output unit trained with mean squared error",
              "12 ReLU outputs trained with mean squared error",
            ],
            answer: 1,
            feedback: [
              "Softmax makes the 12 probabilities compete and sum to 1, which suits exactly one label per photo, not several.",
              "Right: each label gets an independent probability, so a photo can score high on several at once.",
              "One number cannot represent 12 separate yes/no decisions.",
              "ReLU outputs are not probabilities, and squared error is a poor fit for yes/no targets.",
            ],
            explain: "Multi-label problems are several independent binary problems: one sigmoid and one binary cross-entropy term per label.",
          },
        ],
      },
    },
    {
      id: "backpropagation",
      title: "Backpropagation",
      summary: "Derive gradients with the chain rule, implement backpropagation for an MLP in numpy, prove it correct with gradient checking, and compare SGD, momentum and Adam.",
      lessons: [
        {
          id: "chain-rule-computational-graphs",
          title: "The chain rule and computational graphs",
          objectives: [
            "Draw a computation as a graph of simple operations",
            "Compute a derivative by multiplying local derivatives along the graph",
            "Explain why reverse-mode differentiation is efficient for training",
          ],
          body: `Gradient descent needs the derivative of the loss with respect to every parameter. A network can have millions of parameters, and the loss depends on each one through many layers. Backpropagation is the method that makes this tractable, and it is nothing more exotic than the chain rule applied in a careful order. A common misconception is that backpropagation is a learning rule. It is not: it only computes gradients. The optimiser (SGD, Adam) decides what to do with them.

## Computations as graphs

Any formula can be broken into a chain of simple steps, each with an easy derivative. Take one sigmoid neuron with squared-error loss on one example:

1. \`z = w * x + b\`
2. \`a = sigmoid(z)\`
3. \`L = (a - y)**2\`

Draw each step as a node with arrows from its inputs. This is a **computational graph**:

\`\`\`text
w --+
    |
x --+--> [ z = w*x + b ] --> [ a = sigmoid(z) ] --> [ L = (a - y)**2 ]
    |                                                   ^
b --+                                                   |
                                                        y
\`\`\`

Each node knows its own **local derivative**: how its output changes when one input changes, holding the others fixed.

| Node | Local derivative |
|---|---|
| \`L = (a - y)**2\` | \`dL/da = 2 * (a - y)\` |
| \`a = sigmoid(z)\` | \`da/dz = a * (1 - a)\` |
| \`z = w * x + b\` | \`dz/dw = x\`, \`dz/db = 1\` |

## The chain rule along the graph

The chain rule says the derivative of \`L\` with respect to \`w\` is the product of local derivatives along the path from \`w\` to \`L\`:

\`dL/dw = dL/da * da/dz * dz/dw\`

The worked example below runs the forward pass, keeps every intermediate value, then multiplies local derivatives backwards from the loss. It checks the answer against a finite difference: nudge \`w\` up and down by a tiny amount and measure how the loss changes.

\`\`\`python
# Demonstrated (Python 3.13)
import math

# One neuron, one example: loss = (sigmoid(w*x + b) - y)**2
x, y = 2.0, 1.0
w, b = 0.5, -0.5

# Forward pass, keeping every intermediate value
z = w * x + b                  # 0.5
a = 1 / (1 + math.exp(-z))     # sigmoid
loss = (a - y) ** 2

# Backward pass: multiply local derivatives from the loss backwards
dloss_da = 2 * (a - y)
da_dz = a * (1 - a)
dz_dw, dz_db = x, 1.0
dloss_dw = dloss_da * da_dz * dz_dw
dloss_db = dloss_da * da_dz * dz_db

# Check against a finite difference
def loss_at(w_, b_):
    a_ = 1 / (1 + math.exp(-(w_ * x + b_)))
    return (a_ - y) ** 2

h = 1e-6
numeric_dw = (loss_at(w + h, b) - loss_at(w - h, b)) / (2 * h)
print(f"z={z:.4f} a={a:.4f} loss={loss:.4f}")
print(f"chain rule dL/dw = {dloss_dw:.6f}, dL/db = {dloss_db:.6f}")
print(f"finite difference dL/dw = {numeric_dw:.6f}")
\`\`\`

\`\`\`text
z=0.5000 a=0.6225 loss=0.1425
chain rule dL/dw = -0.354894, dL/db = -0.177447
finite difference dL/dw = -0.354894
\`\`\`

Both gradients are negative: increasing \`w\` or \`b\` would push the output towards the target of 1 and reduce the loss, so gradient descent will increase them. Notice that \`dL/dw\` is exactly twice \`dL/db\`. The only difference between the two paths is the last local derivative, \`x = 2\` versus \`1\`.

## Why go backwards?

The shared part of both paths, \`dL/da * da/dz\`, was computed once and reused. That is the key to backpropagation's efficiency. Working from the loss backwards, each node receives one number (the **upstream gradient**, \`dL/d(its output)\`), multiplies it by its local derivatives, and passes the results to its inputs. Every parameter's gradient falls out of a single backward sweep that costs only about twice as much as the forward pass, however many parameters there are.

The alternative, **forward-mode** differentiation, tracks how one input affects everything downstream. That needs one sweep per parameter: a million sweeps for a million parameters. Because training has many parameters and one scalar loss, reverse mode wins by a huge margin. Automatic differentiation libraries such as PyTorch's autograd build this graph as your code runs and perform the backward sweep for you (Module 5).

## Branches add up

When a value feeds into more than one node, its gradient is the **sum** of the gradients arriving along each branch. If \`u\` is used in both \`p = u * 3\` and \`q = u + 1\`, and the loss depends on both, then \`dL/du = dL/dp * 3 + dL/dq * 1\`. Forgetting to accumulate, and overwriting one branch's gradient with the other, is a classic bug in hand-written backward passes. In matrix form you will meet this as a sum over the batch: each weight is used by every example, so its gradient sums the contributions of all examples.

## What to keep from the forward pass

Every local derivative above used a value from the forward pass: \`x\`, \`a\`, \`y\`. Implementations therefore store, or **cache**, intermediate values on the way forward. This is why training uses much more memory than inference: the activations of every layer must be kept until the backward pass has used them.`,
          keyTerms: [
            { term: "Computational graph", definition: "A diagram of a computation as nodes (operations) and edges (values flowing between them)." },
            { term: "Local derivative", definition: "The derivative of one node's output with respect to one of its inputs." },
            { term: "Upstream gradient", definition: "The derivative of the loss with respect to a node's output, passed back to that node." },
            { term: "Reverse-mode differentiation", definition: "Computing derivatives by sweeping backwards from one output; efficient when there are many inputs and one output." },
          ],
          exercise: {
            type: "code",
            language: "python",
            title: "Gradients of one sigmoid neuron",
            prompt: "Write `neuron_grads(x, y, w, b)` for one example with loss `(sigmoid(w*x + b) - y)**2`. Return a tuple `(dL_dw, dL_db)` using the chain rule. Use only the `math` module.",
            starter: "import math\n\ndef neuron_grads(x, y, w, b):\n    # forward pass, then multiply local derivatives backwards\n    return None\n",
            solution: "import math\n\ndef neuron_grads(x, y, w, b):\n    z = w * x + b\n    a = 1.0 / (1.0 + math.exp(-z))\n    upstream = 2.0 * (a - y) * a * (1.0 - a)\n    return (upstream * x, upstream)\n",
            tests: [
              { name: "matches the lesson's worked example", check: "abs(neuron_grads(2.0, 1.0, 0.5, -0.5)[0] - (-0.354894)) < 1e-6" },
              { name: "bias gradient", check: "abs(neuron_grads(2.0, 1.0, 0.5, -0.5)[1] - (-0.177447)) < 1e-6" },
              { name: "zero gradient at sigmoid(0) = 0.5 target", check: "neuron_grads(3.0, 0.5, 0.0, 0.0) == (0.0, 0.0)" },
              { name: "positive gradient when the output is too high", check: "neuron_grads(1.0, 0.0, 1.0, 1.0)[0] > 0" },
            ],
            hints: [
              "Compute z, then a = sigmoid(z).",
              "The shared factor is 2*(a - y) * a*(1 - a). Multiply it by x for w and by 1 for b.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "In a graph, a value `u` feeds two nodes. The loss's gradient arriving from the first node is 0.4 per unit of `u`, and from the second is -0.1 per unit of `u`. What is `dL/du`?",
              options: ["0.4", "0.3", "-0.04", "0.5"],
              answer: 1,
              feedback: [
                "That keeps only the first branch. When a value is used twice, both branches contribute.",
                "Right: gradients from branches add, 0.4 + (-0.1) = 0.3.",
                "Branch gradients are summed, not multiplied. Multiplication happens along a path, not across branches.",
                "This subtracts the negative branch, which double-counts its sign.",
              ],
              explain: "The multivariate chain rule sums the contributions of every path from u to the loss.",
            },
            {
              type: "single",
              prompt: "Why does training a network use more memory than running it for inference?",
              options: [
                "The backward pass needs the forward pass's activations",
                "Gradients are stored at higher precision than weights",
                "Training loads the whole dataset into memory at once",
                "The optimiser keeps a copy of every past version of the weights",
              ],
              answer: 0,
              feedback: [
                "Right: local derivatives use forward values, so every layer's activations are cached until the backward sweep uses them.",
                "Precision is usually the same for both; the extra memory is mainly cached activations (and optimiser state).",
                "Training streams mini-batches; it does not need the whole dataset in memory.",
                "Optimisers such as Adam keep a few running averages, not a history of every weight version.",
              ],
              explain: "Backpropagation reuses values from the forward pass, so they must be stored, layer by layer, until they are needed.",
            },
          ],
          takeaways: [
            "Backpropagation is the chain rule applied backwards through a computational graph; it computes gradients, it does not choose updates.",
            "Reverse mode gets every parameter's gradient in one backward sweep, which is why it suits one loss and many parameters.",
            "Gradients from branches add, and every local derivative needs values cached during the forward pass.",
          ],
        },
        {
          id: "backprop-mlp-numpy",
          title: "Backpropagation for an MLP in numpy",
          objectives: [
            "Derive the gradients of a dense layer in matrix form",
            "Use the combined softmax and cross-entropy gradient P - Y",
            "Train a two-layer network from scratch and read its learning curve",
          ],
          body: `The scalar chain rule from the last lesson becomes matrix algebra when you process a batch. Three results are all you need to write the backward pass for any MLP. You can derive each one from the chain rule, then check its shape.

## The three rules

For a dense layer \`Z = X @ W + b\` with upstream gradient \`dZ\` (same shape as \`Z\`, \`(n, k)\`):

- \`dW = X.T @ dZ\`. Shapes: \`(d, n) @ (n, k)\` gives \`(d, k)\`, the shape of \`W\`. The product sums over the batch, which is the "branches add up" rule: every example uses \`W\`.
- \`db = dZ.sum(axis=0)\`. The bias was broadcast to every row, so its gradient sums every row.
- \`dX = dZ @ W.T\`. Shapes: \`(n, k) @ (k, d)\` gives \`(n, d)\`. This is passed back to the previous layer as its upstream gradient.

For an elementwise activation \`H = f(Z)\`, the backward rule is \`dZ = dH * f'(Z)\` (elementwise). For ReLU, \`f'(Z)\` is 1 where \`Z > 0\` and 0 elsewhere, so the code is \`dH * (Z > 0)\`.

A useful habit: **if the shapes do not match the parameter, the formula is wrong.** But a matching shape is a check, not a proof. A missing ReLU mask or a missing \`1/n\` has the right shape and is still wrong.

To derive the rules, write out one entry of the layer: \`Z[i, j] = sum_a X[i, a] * W[a, j] + b[j]\`. Then apply the chain rule to each input:

- **\`dW\`:** \`W[a, j]\` affects \`Z[i, j]\` for every example \`i\`, with derivative \`X[i, a]\`. So \`dW[a, j] = sum_i X[i, a] * dZ[i, j]\`, which is entry \`(a, j)\` of \`X.T @ dZ\`.
- **\`db\`:** \`b[j]\` affects \`Z[i, j]\` for every \`i\`, with derivative 1. So \`db[j] = sum_i dZ[i, j]\`.
- **\`dX\`:** \`X[i, a]\` affects \`Z[i, j]\` for every output \`j\`, with derivative \`W[a, j]\`. So \`dX[i, a] = sum_j dZ[i, j] * W[a, j]\`, which is entry \`(i, a)\` of \`dZ @ W.T\`.

## Softmax and cross-entropy together

Differentiating softmax on its own produces a full Jacobian matrix per example. Combining it with cross-entropy collapses everything to a single, memorable expression. With probabilities \`P\` and one-hot labels \`Y\`, both \`(n, classes)\`, and the loss averaged over \`n\` examples:

\`dZ_out = (P - Y) / n\`

To see why, take one example with logits \`z\` and true class \`t\`. Its loss is \`L = -log(p_t) = -z_t + log(sum_j exp(z_j))\`. Differentiate with respect to \`z_i\`:

- The first term gives -1 if \`i = t\` and 0 otherwise, which is \`-y_i\`.
- The second term gives \`exp(z_i) / sum_j exp(z_j)\`, which is \`p_i\`.

Together, \`dL/dz_i = p_i - y_i\`. Averaging the loss over \`n\` examples divides this by \`n\`.

It reads naturally: the gradient on each logit is how much probability the model gave that class, minus whether it was the right class. A confident correct prediction contributes almost nothing; a confident wrong one contributes nearly 1. This is also why frameworks fuse the two operations.

## A full network from scratch

The block below trains a 2-16-2 ReLU network on \`make_moons\` with full-batch gradient descent. Every line of the backward pass applies one of the rules above. He initialisation (\`sqrt(2 / fan_in)\`) is used here and explained in Module 3.

\`\`\`python
# Demonstrated (Python 3.13, numpy 2.5, scikit-learn 1.10)
import numpy as np
from sklearn.datasets import make_moons

X, y = make_moons(n_samples=400, noise=0.2, random_state=0)
rng = np.random.default_rng(0)
W1 = rng.normal(size=(2, 16)) * np.sqrt(2 / 2)
b1 = np.zeros(16)
W2 = rng.normal(size=(16, 2)) * np.sqrt(2 / 16)
b2 = np.zeros(2)
Y = np.eye(2)[y]                       # one-hot labels, shape (400, 2)
lr = 0.5

for epoch in range(1, 501):
    # forward
    Z1 = X @ W1 + b1
    H = np.maximum(0, Z1)
    Z2 = H @ W2 + b2
    Z2 = Z2 - Z2.max(axis=1, keepdims=True)
    P = np.exp(Z2) / np.exp(Z2).sum(axis=1, keepdims=True)
    loss = -np.mean(np.sum(Y * np.log(P), axis=1))
    # backward
    dZ2 = (P - Y) / len(X)             # softmax + cross-entropy, averaged
    dW2 = H.T @ dZ2
    db2 = dZ2.sum(axis=0)
    dH = dZ2 @ W2.T
    dZ1 = dH * (Z1 > 0)                # ReLU passes gradient only where Z1 > 0
    dW1 = X.T @ dZ1
    db1 = dZ1.sum(axis=0)
    # update
    W1 -= lr * dW1; b1 -= lr * db1; W2 -= lr * dW2; b2 -= lr * db2
    if epoch in (1, 10, 100, 500):
        acc = np.mean(P.argmax(axis=1) == y)
        print(f"epoch {epoch:3d}  loss {loss:.4f}  train accuracy {acc:.3f}")
\`\`\`

\`\`\`text
epoch   1  loss 0.6151  train accuracy 0.718
epoch  10  loss 0.3163  train accuracy 0.873
epoch 100  loss 0.2536  train accuracy 0.892
epoch 500  loss 0.1005  train accuracy 0.960
\`\`\`

## Reading the curve

The loss halves in the first 10 epochs, then improves slowly between epochs 10 and 100, then falls again as the hidden units carve the curved boundary between the moons. Plateaus followed by drops are common and do not by themselves mean training has failed. Two cautions:

- These are **training** numbers. Accuracy of 0.960 on noisy moons could include fitting noise; you need a validation set to know (Module 3).
- The loss is printed before that epoch's update, so it describes the weights at the start of the epoch. Off-by-one details like this matter when you compare curves from different code.

## Misconception: "the framework does this, so I do not need it"

Frameworks compute these gradients automatically, and you will use one in Module 5. Knowing the rules still pays off. When a model will not train, the cause is often in gradient flow: a ReLU layer where most units are inactive (the mask zeroes most of \`dH\`), logits passed through softmax twice, or a loss averaged in one place and summed in another, which silently changes the effective learning rate by a factor of the batch size. You can only reason about those if you know what the backward pass computes.`,
          keyTerms: [
            { term: "Upstream gradient dZ", definition: "The gradient of the loss with respect to a layer's output, with the same shape as that output." },
            { term: "One-hot encoding", definition: "A label vector with 1 in the position of the true class and 0 elsewhere." },
            { term: "Full-batch gradient descent", definition: "Computing each update from the gradient over the whole training set." },
            { term: "Learning curve", definition: "Loss or accuracy plotted against training progress." },
          ],
          exercise: {
            type: "code",
            language: "python",
            title: "Backward pass of a dense layer",
            prompt: "For **one** example, a dense layer computes `z[j] = sum_i x[i] * W[i][j] + b[j]`. Given `x` (length d), `W` (d rows of length k) and the upstream gradient `dz` (length k), write `dense_backward(x, W, dz)` returning a tuple `(dW, db, dx)` where `dW[i][j] = x[i] * dz[j]`, `db = dz`, and `dx[i] = sum_j W[i][j] * dz[j]`. Return lists (dW as a list of lists).",
            starter: "def dense_backward(x, W, dz):\n    return None\n",
            solution: "def dense_backward(x, W, dz):\n    dW = [[x[i] * dz[j] for j in range(len(dz))] for i in range(len(x))]\n    db = list(dz)\n    dx = [sum(W[i][j] * dz[j] for j in range(len(dz))) for i in range(len(x))]\n    return (dW, db, dx)\n",
            tests: [
              { name: "dW is an outer product", check: "dense_backward([1.0, 2.0], [[0.0, 0.0], [0.0, 0.0]], [3.0, -1.0])[0] == [[3.0, -1.0], [6.0, -2.0]]" },
              { name: "db equals dz", check: "dense_backward([1.0, 2.0], [[1.0, 0.0], [0.0, 1.0]], [0.5, 0.25])[1] == [0.5, 0.25]" },
              { name: "dx uses W transposed", check: "dense_backward([0.0, 0.0], [[1.0, 2.0], [3.0, 4.0]], [1.0, 1.0])[2] == [3.0, 7.0]" },
              { name: "shapes follow W", check: "len(dense_backward([1, 2, 3], [[1, 1]] * 3, [1, 1])[0]) == 3" },
            ],
            hints: [
              "dW has the same shape as W: d rows and k columns.",
              "dx[i] sums row i of W, weighted by dz.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "A layer has `X` of shape `(64, 30)` and `W` of shape `(30, 10)`. The upstream gradient `dZ` is `(64, 10)`. Which expression gives `dW`?",
              options: ["dZ @ X.T", "X.T @ dZ", "X @ dZ.T", "dZ.T @ X.T"],
              answer: 1,
              feedback: [
                "(64, 10) @ (30, 64) does not line up. The shapes reject this before any maths does.",
                "Right: (30, 64) @ (64, 10) gives (30, 10), the shape of W, and sums over the 64 examples.",
                "(64, 30) @ (10, 64) does not line up either.",
                "(10, 64) @ (30, 64) fails; even dZ.T @ X would give (10, 30), the transpose of W.",
              ],
              explain: "dW must have W's shape, and the only product of X and dZ that gives (30, 10) is X.T @ dZ.",
            },
            {
              type: "scenario",
              prompt: "What is the best explanation for the change?",
              scenario: "A from-scratch network trains well with batch size 32 and learning rate 0.1. A teammate changes the loss from `mean` over the batch to `sum` over the batch, and keeps the learning rate. Now the loss jumps around wildly and sometimes becomes `nan`.",
              options: [
                "Summing changes which examples the gradient depends on",
                "Summing makes the gradients 32 times larger, like a 32 times larger learning rate",
                "Summing breaks the P - Y formula for softmax with cross-entropy",
                "Summing removes the effect of the ReLU mask in the backward pass",
              ],
              answer: 1,
              feedback: [
                "The same examples contribute either way; only the scale changes.",
                "Right: the sum is n times the mean, so every gradient, and every step, is 32 times bigger.",
                "P - Y still holds; it is just not divided by n any more.",
                "The ReLU mask is applied the same way regardless of how the loss is reduced.",
              ],
              explain: "Sum versus mean reduction changes the gradient scale by the batch size, which interacts directly with the learning rate.",
            },
          ],
          takeaways: [
            "For Z = X @ W + b: dW = X.T @ dZ, db = dZ.sum(axis=0), dX = dZ @ W.T; check every formula by shape.",
            "Softmax with cross-entropy has the simple gradient (P - Y) / n on the logits.",
            "Mean versus sum reduction changes the gradient scale by the batch size, which acts like a different learning rate.",
          ],
        },
        {
          id: "gradient-checking",
          title: "Gradient checking",
          objectives: [
            "Estimate gradients with central finite differences",
            "Compute and interpret the relative error between analytic and numerical gradients",
            "Use gradient checking to locate a bug in a backward pass",
          ],
          body: `A wrong backward pass is one of the worst bugs in machine learning, because it often does not crash. The network still trains, a bit, in roughly the right direction, and you blame the data or the learning rate. **Gradient checking** compares your analytic gradients with a slow but almost foolproof numerical estimate. It is the unit test for backpropagation.

## Central differences

The derivative is the slope of the loss as one parameter changes. You can estimate it directly: nudge the parameter by a small \`h\` each way and measure the change.

\`dL/dθ ≈ (L(θ + h) - L(θ - h)) / (2h)\`

This **central difference** has error proportional to \`h**2\`, much better than the one-sided \`(L(θ + h) - L(θ)) / h\` with error proportional to \`h\`. Do not make \`h\` tiny, though. Below about 1e-7 in float64, the two losses agree in almost every digit and subtracting them loses precision to rounding. Values around 1e-5 to 1e-6 work well. Always use float64 for checking; float32 is far too coarse.

## Relative error, not absolute

Whether a difference of 0.001 is large depends on the gradient's size. Compare with the **relative error**:

\`|a - n| / max(tiny, |a| + |n|)\`

where \`a\` is the analytic value and \`n\` the numerical one. Rough guide for float64 with a smooth loss: below 1e-7 is correct; up to about 1e-5 is usually rounding on very small gradients; 1e-4 or so deserves a look; near 1 means the two disagree completely.

## Worked example: catching a real bug

The block checks every parameter of a small two-layer ReLU network, once with a correct backward pass and once with a deliberate bug: the ReLU mask is left out of \`dZ1\`.

\`\`\`python
# Demonstrated (Python 3.13, numpy 2.5)
import numpy as np

rng = np.random.default_rng(0)
X = rng.normal(size=(5, 3))
y = np.array([0, 2, 1, 2, 0])
params = {"W1": rng.normal(size=(3, 4)), "b1": rng.normal(size=4) * 0.1,
          "W2": rng.normal(size=(4, 3)), "b2": np.zeros(3)}

def loss_and_grads(p, buggy=False):
    Z1 = X @ p["W1"] + p["b1"]; H = np.maximum(0, Z1)
    Z2 = H @ p["W2"] + p["b2"]; Z2 = Z2 - Z2.max(axis=1, keepdims=True)
    P = np.exp(Z2) / np.exp(Z2).sum(axis=1, keepdims=True)
    loss = -np.mean(np.log(P[np.arange(len(y)), y]))
    dZ2 = P.copy(); dZ2[np.arange(len(y)), y] -= 1; dZ2 /= len(y)
    dH = dZ2 @ p["W2"].T
    dZ1 = dH if buggy else dH * (Z1 > 0)      # the bug: forgetting the ReLU mask
    return loss, {"W1": X.T @ dZ1, "b1": dZ1.sum(0), "W2": H.T @ dZ2, "b2": dZ2.sum(0)}

def numeric_grad(p, name, h=1e-5):
    g = np.zeros_like(p[name])
    for idx in np.ndindex(g.shape):
        old = p[name][idx]
        p[name][idx] = old + h; plus = loss_and_grads(p)[0]
        p[name][idx] = old - h; minus = loss_and_grads(p)[0]
        p[name][idx] = old
        g[idx] = (plus - minus) / (2 * h)
    return g

def rel_error(a, b):
    return np.max(np.abs(a - b) / np.maximum(1e-8, np.abs(a) + np.abs(b)))

for buggy in (False, True):
    _, grads = loss_and_grads(params, buggy)
    errs = {k: rel_error(grads[k], numeric_grad(params, k)) for k in params}
    print("buggy" if buggy else "correct", " ".join(f"{k}:{v:.0e}" for k, v in errs.items()))
\`\`\`

\`\`\`text
correct W1:6e-11 b1:3e-10 W2:1e-09 b2:4e-11
buggy W1:1e+00 b1:6e-01 W2:1e-09 b2:4e-11
\`\`\`

The correct version agrees to around 1e-9 or better everywhere. (The exact tiny values depend on your platform's floating-point arithmetic; the order of magnitude is what matters.) The buggy version is still perfect for \`W2\` and \`b2\`, and wrong by a relative error near 1 for \`W1\` and \`b1\`. **Checking per parameter localises the bug**: the error appears in the first layer and not the second, so the mistake is somewhere between \`dH\` and \`dZ1\`, which is exactly where the mask was dropped.

## Practical rules

- **Check on a tiny network and a handful of examples.** The numerical gradient costs two forward passes per parameter, so it is far too slow for training, but fine for a few hundred parameters.
- **Turn off randomness.** Dropout masks or data augmentation that change between the two forward passes make the numerical gradient meaningless. Fix the seed or disable them while checking.
- **Watch for kinks.** ReLU is not differentiable at 0. If a pre-activation sits within \`h\` of zero, the two nudges land on different sides of the kink and a correct implementation can show large errors for that whole unit: its bias, and several weights in its column of \`W\`, all at once. Re-run with different random data before concluding there is a bug.
- **Include the regulariser.** If the loss includes weight decay, the check must use the same total loss as the gradient.

## Misconception: "the loss goes down, so the gradients are right"

In the demonstration, the buggy gradient for \`W1\` still contains useful information: where units are active, it is correct. A network trained with it can reduce its loss for a while. A falling loss proves only that the updates point somewhat downhill. Gradient checking is how you know they point the right way.`,
          keyTerms: [
            { term: "Central difference", definition: "(f(x + h) - f(x - h)) / 2h, a finite-difference derivative estimate with error proportional to h squared." },
            { term: "Relative error", definition: "The difference between two values scaled by their combined size, so that it means the same for large and small gradients." },
            { term: "Kink", definition: "A point where a function is not differentiable, such as ReLU at 0." },
          ],
          exercise: {
            type: "code",
            language: "python",
            title: "Write a gradient checker",
            prompt: "Write `numeric_derivative(f, x, h=1e-5)` that returns the central-difference estimate of f'(x) for a function of one float, and `relative_error(a, b)` that returns `abs(a - b) / max(1e-12, abs(a) + abs(b))`. Then write `check(f, df, x)` that returns `True` when the relative error between `df(x)` and the numerical estimate is below `1e-6`.",
            starter: "def numeric_derivative(f, x, h=1e-5):\n    return None\n\ndef relative_error(a, b):\n    return None\n\ndef check(f, df, x):\n    return None\n",
            solution: "def numeric_derivative(f, x, h=1e-5):\n    return (f(x + h) - f(x - h)) / (2 * h)\n\ndef relative_error(a, b):\n    return abs(a - b) / max(1e-12, abs(a) + abs(b))\n\ndef check(f, df, x):\n    return relative_error(df(x), numeric_derivative(f, x)) < 1e-6\n",
            tests: [
              { name: "derivative of x cubed at 2", check: "abs(numeric_derivative(lambda x: x ** 3, 2.0) - 12.0) < 1e-6" },
              { name: "relative error is symmetric and scaled", check: "abs(relative_error(1.0, 3.0) - 0.5) < 1e-12 and relative_error(0.0, 0.0) == 0.0" },
              { name: "accepts a correct derivative", check: "check(lambda x: x ** 3, lambda x: 3 * x ** 2, 1.5) is True" },
              { name: "rejects a wrong derivative", check: "check(lambda x: x ** 3, lambda x: 2 * x ** 2, 1.5) is False" },
            ],
            hints: [
              "Central difference: (f(x + h) - f(x - h)) / (2 * h).",
              "check should compare df(x) with numeric_derivative(f, x).",
            ],
          },
          check: [
            {
              type: "scenario",
              prompt: "What should you conclude?",
              scenario: "Your gradient check on a new layer reports relative errors of about 1e-9 everywhere except for one hidden unit: its entry in `b1` and several weights in its column of `W1` show errors of up to 0.3. That unit's pre-activation is 2e-6 for one example, and you checked with h = 1e-5. On a fresh random batch, every entry is below 1e-8.",
              options: [
                "The backward pass has a bug in the first layer",
                "The errors came from straddling ReLU's kink at 0",
                "h was too large, and checks should use h = 1e-12",
                "Gradient checking does not work for ReLU networks",
              ],
              answer: 1,
              feedback: [
                "A real bug would show up again on new data. It vanished on the fresh batch.",
                "Right: the pre-activation was closer to 0 than h, so nudging the unit's bias or one of its larger-input weights crossed the kink.",
                "An h of 1e-12 would make rounding error dominate; around 1e-5 is a good choice for float64.",
                "It works well for ReLU networks; you only need to recognise kink effects like this one.",
              ],
              explain: "Non-differentiable points can produce large errors confined to one unit. A bug persists across data; a kink artefact does not.",
            },
            {
              type: "single",
              prompt: "You add dropout to a network and your previously passing gradient check now fails everywhere. What is the most likely reason?",
              options: [
                "The dropout mask changes between forward passes",
                "Dropout is random, so it cannot be differentiated",
                "Dropout makes all gradients smaller than h",
                "Dropout requires float32",
              ],
              answer: 0,
              feedback: [
                "Right: L(θ + h) and L(θ - h) were computed with different networks. Fix the mask or disable dropout while checking.",
                "Dropout with a fixed mask is just multiplication by constants, which is easy to differentiate.",
                "Gradient size is unrelated to h; relative error is designed to handle small gradients.",
                "Precision is not the issue; checks should use float64 anyway.",
              ],
              explain: "Numerical gradients assume the same function is evaluated twice. Randomness between the two evaluations breaks that assumption.",
            },
          ],
          takeaways: [
            "Compare analytic gradients with central differences (h around 1e-5, float64) using relative error.",
            "Check each parameter separately: the layer where errors appear tells you where the bug is.",
            "A falling loss does not prove gradients are correct; disable randomness and watch for ReLU kinks when checking.",
          ],
        },
        {
          id: "sgd-momentum-adam",
          title: "Mini-batch SGD, momentum and Adam",
          objectives: [
            "Explain how mini-batches trade gradient accuracy for more frequent updates",
            "Implement momentum and Adam updates",
            "Explain why the learning rate is limited by the steepest direction of the loss",
          ],
          body: `Backpropagation gives you a gradient. The **optimiser** decides how to turn it into a step. Plain gradient descent takes \`w = w - lr * grad\`. This lesson shows why that is often slow, and what momentum and Adam change.

## Mini-batches

Computing the gradient over the whole training set before every step is accurate but slow. **Mini-batch stochastic gradient descent (SGD)** estimates the gradient from a random batch of, say, 32 to 512 examples. The estimate is noisy, but you can take many more steps for the same computation, and in practice this usually reaches a good solution faster. One **epoch** is one pass through the training data in shuffled batches.

The noise is not only a cost. Many practitioners find small-batch noise helps training escape flat or poor regions, though the effect depends on the problem and how the learning rate is scaled with batch size.

## Why plain gradient descent is slow

Real loss surfaces are often much steeper in some directions than others. The block below uses a bowl that is 50 times steeper along one axis than the other, so you can see the effect in isolation. On this bowl, gradient descent diverges along the steep axis if \`lr\` is above 2/50 = 0.04.

\`\`\`python
# Demonstrated (Python 3.13, numpy 2.5)
import numpy as np

# An ill-conditioned bowl: 50 times steeper along w[1] than along w[0]
curv = np.array([1.0, 50.0])
loss = lambda w: 0.5 * np.sum(curv * w ** 2)
grad = lambda w: curv * w

def run(method, lr, steps=100):
    w = np.array([1.0, 1.0]); v = np.zeros(2); m = np.zeros(2); s = np.zeros(2)
    out = {}
    for t in range(1, steps + 1):
        g = grad(w)
        if method == "sgd":
            w = w - lr * g
        elif method == "momentum":
            v = 0.9 * v + g
            w = w - lr * v
        elif method == "adam":
            m = 0.9 * m + 0.1 * g
            s = 0.999 * s + 0.001 * g ** 2
            m_hat, s_hat = m / (1 - 0.9 ** t), s / (1 - 0.999 ** t)
            w = w - lr * m_hat / (np.sqrt(s_hat) + 1e-8)
        if t in (10, 50, 100):
            out[t] = loss(w)
    return out

for method, lr in [("sgd", 0.035), ("sgd", 0.041), ("momentum", 0.005), ("adam", 0.1)]:
    r = run(method, lr)
    print(f"{method:8s} lr={lr:<5} " + "  ".join(f"step {t}: {v:.2e}" for t, v in r.items()))
\`\`\`

\`\`\`text
sgd      lr=0.035 step 10: 3.24e-01  step 50: 1.42e-02  step 100: 4.02e-04
sgd      lr=0.041 step 10: 6.65e+01  step 50: 3.29e+03  step 100: 4.32e+05
momentum lr=0.005 step 10: 3.25e+00  step 50: 5.85e-02  step 100: 7.43e-06
adam     lr=0.1   step 10: 1.48e-01  step 50: 5.92e-04  step 100: 2.20e-04
\`\`\`

Plain gradient descent is trapped: at 0.035 it converges but crawls along the flat axis, and nudging the learning rate to 0.041 makes it explode. **The steepest direction sets the largest safe learning rate, and the flattest direction then sets how long training takes.**

## Momentum

Momentum keeps a running **velocity**: \`v = beta * v + grad\`, then \`w = w - lr * v\`, with \`beta\` typically 0.9. Along the flat axis, gradients keep pointing the same way, so the velocity builds up to about \`1 / (1 - beta)\` = 10 times a single gradient. Along the steep axis, gradients alternate sign and largely cancel. In the run above, momentum overshoots early (the loss at step 10 is higher than plain SGD's) but reaches 7.43e-06 by step 100, about 50 times lower than SGD's best.

## Adam

Adam keeps two running averages per parameter: \`m\`, of the gradient, and \`s\`, of the squared gradient. Its step is \`lr * m_hat / (sqrt(s_hat) + eps)\`, where the hats correct the bias from starting both averages at zero. Dividing by the root of \`s\` gives every parameter a step of roughly \`lr\` regardless of its gradient's scale, which is why Adam makes fast early progress on badly scaled problems without tuning. At step 100, though, Adam (2.20e-04) is behind momentum (7.43e-06), so fast early progress does not guarantee the lower loss at a given step. This bowl has exact gradients, so Adam gets much closer if you run it for a few hundred more steps. Even here, a fixed learning rate brings occasional jumps in the loss after several thousand steps. Real training uses noisy mini-batch gradients. There, a fixed learning rate leaves Adam hovering near a minimum instead of settling, because the noise does not shrink as it gets close. In practice you lower the learning rate over time with a **schedule**.

## Misconception: "Adam is always best"

Adam is a strong default and much less sensitive to the initial learning rate. It is not universally better: well-tuned SGD with momentum is still widely used, and Adam with L2 regularisation added to the gradient behaves differently from **AdamW**, which applies weight decay directly to the weights (Module 3). Whichever optimiser you choose, the learning rate is still the most important setting, and it should be tuned on validation data, not chosen once and forgotten.`,
          keyTerms: [
            { term: "Mini-batch SGD", definition: "Updating parameters with gradients estimated from small random batches of training data." },
            { term: "Epoch", definition: "One full pass through the training data." },
            { term: "Ill-conditioning", definition: "A loss surface much steeper in some directions than others, which slows gradient descent." },
            { term: "Learning-rate schedule", definition: "A rule for changing the learning rate during training, usually decreasing it." },
          ],
          exercise: {
            type: "code",
            language: "python",
            title: "One momentum step and one Adam step",
            prompt: "Parameters, velocities and gradients are lists of floats. Write `momentum_step(w, v, g, lr, beta=0.9)` returning `(new_w, new_v)` with `v = beta*v + g` and `w = w - lr*v`. Write `adam_step(w, m, s, g, t, lr=0.001, b1=0.9, b2=0.999, eps=1e-8)` returning `(new_w, new_m, new_s)` using bias-corrected estimates `m_hat = m / (1 - b1**t)` and `s_hat = s / (1 - b2**t)`, with `t` starting at 1.",
            starter: "import math\n\ndef momentum_step(w, v, g, lr, beta=0.9):\n    return None\n\ndef adam_step(w, m, s, g, t, lr=0.001, b1=0.9, b2=0.999, eps=1e-8):\n    return None\n",
            solution: "import math\n\ndef momentum_step(w, v, g, lr, beta=0.9):\n    new_v = [beta * vi + gi for vi, gi in zip(v, g)]\n    new_w = [wi - lr * vi for wi, vi in zip(w, new_v)]\n    return (new_w, new_v)\n\ndef adam_step(w, m, s, g, t, lr=0.001, b1=0.9, b2=0.999, eps=1e-8):\n    new_m = [b1 * mi + (1 - b1) * gi for mi, gi in zip(m, g)]\n    new_s = [b2 * si + (1 - b2) * gi * gi for si, gi in zip(s, g)]\n    new_w = []\n    for wi, mi, si in zip(w, new_m, new_s):\n        m_hat = mi / (1 - b1 ** t)\n        s_hat = si / (1 - b2 ** t)\n        new_w.append(wi - lr * m_hat / (math.sqrt(s_hat) + eps))\n    return (new_w, new_m, new_s)\n",
            tests: [
              { name: "momentum from rest is a plain step", check: "momentum_step([1.0], [0.0], [2.0], 0.1) == ([0.8], [2.0])" },
              { name: "velocity accumulates", check: "all(abs(a - b) < 1e-12 for a, b in zip(momentum_step([0.0], [1.0], [1.0], 0.5)[1] + momentum_step([0.0], [1.0], [1.0], 0.5)[0], [1.9, -0.95]))" },
              { name: "first Adam step moves by about lr", check: "abs(adam_step([1.0], [0.0], [0.0], [50.0], 1, lr=0.01)[0][0] - 0.99) < 1e-6" },
              { name: "first Adam step ignores gradient scale", check: "abs(adam_step([0.0], [0.0], [0.0], [-0.001], 1, lr=0.1)[0][0] - 0.1) < 1e-4" },
              { name: "Adam moments", check: "all(abs(a - b) < 1e-12 for a, b in zip(adam_step([0.0], [0.0], [0.0], [2.0], 1)[1] + adam_step([0.0], [0.0], [0.0], [2.0], 1)[2], [0.2, 0.004]))" },
            ],
            hints: [
              "Update the velocity first, then use the new velocity in the weight update.",
              "On the first Adam step, m_hat = g and s_hat = g*g, so the step is lr * g / |g|: exactly lr in the direction opposite g's sign.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "On a loss surface whose steepest direction has curvature 200, plain gradient descent diverges for learning rates above 2/200 = 0.01. What does that mean for the flat directions?",
              options: [
                "They converge at the same rate as the steep one",
                "They take many small steps",
                "They also diverge",
                "They are skipped by the optimiser",
              ],
              answer: 1,
              feedback: [
                "Convergence speed along a direction depends on lr times that direction's curvature, which is small for flat directions.",
                "Right: one learning rate serves every direction, so the steep one caps it and the flat ones crawl.",
                "Divergence happens in the steep direction first; the flat ones are stable at this learning rate.",
                "Gradient descent updates every parameter every step; nothing is skipped.",
              ],
              explain: "Ill-conditioning forces a learning rate small enough for the steepest direction, which is too small for the flattest.",
            },
            {
              type: "multi",
              prompt: "Which statements about Adam are supported by this lesson? Select all that apply.",
              options: [
                "Its first steps have a size close to the learning rate, whatever the gradient's scale",
                "It keeps running averages of the gradient and of the squared gradient",
                "It removes the need to choose or tune a learning rate for each new problem",
                "It reaches a lower final loss than momentum on every problem you train",
                "With a fixed learning rate, it can hover near a minimum instead of settling",
              ],
              answers: [0, 1, 4],
              feedback: [
                "Correct: dividing by the root of the squared-gradient average normalises the step size.",
                "Correct: m and s are those two averages, each with bias correction.",
                "Adam still has a learning rate, and it is still the most important setting to tune.",
                "In the lesson's bowl, momentum ended lower than Adam after 100 steps.",
                "Correct: with noisy mini-batch gradients, a fixed learning rate keeps the steps from shrinking near the minimum; schedules address this.",
              ],
              explain: "Adam normalises step sizes per parameter, which helps early progress, but it still needs a tuned learning rate and usually a schedule.",
            },
          ],
          takeaways: [
            "Mini-batches give noisy gradients but many more updates per unit of compute.",
            "The steepest direction caps the learning rate; momentum accumulates speed along consistent directions.",
            "Adam scales each step by gradient history, making early progress robust, but still needs a tuned learning rate and schedule.",
          ],
          resources: [
            { title: "torch.optim (PyTorch documentation)", url: "https://pytorch.org/docs/stable/optim.html", note: "Reference implementations of SGD with momentum, Adam and AdamW, and learning-rate schedulers" },
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "single",
            prompt: "In a backward pass, which expression gives the gradient passed from a dense layer `Z = X @ W + b` back to the previous layer?",
            options: ["X.T @ dZ", "dZ.sum(axis=0)", "dZ @ W.T", "W.T @ dZ"],
            answer: 2,
            feedback: [
              "That is dW, the gradient for the weights, not the gradient for the layer's input.",
              "That is db, the gradient for the bias.",
              "Right: (n, k) @ (k, d) gives (n, d), the shape of X.",
              "(k, d) @ (n, k) does not line up unless n happens to equal d.",
            ],
            explain: "dX must have X's shape (n, d); only dZ @ W.T produces it.",
          },
          {
            type: "order",
            prompt: "Put the steps of one training iteration for a from-scratch MLP in order.",
            items: [
              "Sample a mini-batch of examples",
              "Run the forward pass and cache intermediate values",
              "Compute the loss from the logits",
              "Compute (P - Y) / n for the output layer",
              "Propagate gradients backwards through each layer",
              "Update every parameter with the optimiser",
            ],
            explain: "Forward values are cached first, the loss gradient seeds the backward sweep, and only after all gradients exist are parameters updated.",
          },
          {
            type: "debug",
            prompt: "This backward pass for a ReLU hidden layer fails gradient checking for `W1` and `b1` but passes for `W2` and `b2`. Click the line with the bug.",
            language: "python",
            code: "dZ2 = (P - Y) / n\ndW2 = H.T @ dZ2\ndb2 = dZ2.sum(axis=0)\ndH = dZ2 @ W2.T\ndZ1 = dH * (H > 1)\ndW1 = X.T @ dZ1\ndb1 = dZ1.sum(axis=0)",
            answerLine: 5,
            fix: "dZ1 = dH * (Z1 > 0)",
            explain: "ReLU's derivative is 1 where the pre-activation is positive. Comparing with 1 zeroes the gradient for units whose activation is between 0 and 1. The second layer is unaffected, which is why only W1 and b1 fail.",
          },
          {
            type: "scenario",
            prompt: "Which change is most likely to help first?",
            scenario: "Training loss decreases very slowly and smoothly. Raising the learning rate by 20% makes the loss oscillate and then explode. Inspecting the gradients shows a few parameters with gradients about 100 times larger than the rest.",
            options: [
              "Use Adam, which scales each parameter's step",
              "Lower the learning rate further",
              "Remove the bias terms from every layer",
              "Use the full dataset for every gradient step",
            ],
            answer: 0,
            feedback: [
              "Right: the symptoms are ill-conditioning, and per-parameter scaling lets the flat directions take larger steps.",
              "A lower rate keeps it stable but makes the already slow directions even slower.",
              "Biases are not the cause; the problem is the spread of gradient scales.",
              "Full-batch gradients remove noise, but noise is not what is limiting progress here.",
            ],
            explain: "Gradient scales differing by 100 times is classic ill-conditioning; momentum or Adam addresses it, and input scaling (Module 3) often helps too.",
          },
          {
            type: "fill",
            prompt: "With momentum coefficient beta = 0.9 and a constant gradient, the velocity approaches ____ times the gradient.",
            accept: ["10", "ten"],
            explain: "v = beta*v + g converges to g / (1 - beta) = 10g.",
          },
          {
            type: "multi",
            prompt: "Your analytic and numerical gradients disagree. Which steps help you find out whether the backward pass is wrong? Select all that apply.",
            options: [
              "Compare relative errors separately for each parameter array",
              "Leave dropout on, with new masks each time, to match training",
              "Switch the whole network to float16 precision for the check",
              "Train for more epochs and see whether the loss keeps falling",
              "Re-run with different random inputs to rule out ReLU kinks",
            ],
            answers: [0, 4],
            feedback: [
              "Correct: the first layer where errors appear points to the faulty part of the backward pass.",
              "New masks change the function between the two nudged points, so the estimate is meaningless. Disable dropout for the check.",
              "Lower precision makes finite differences far less accurate; checks need float64.",
              "A falling loss does not show that the gradients are correct.",
              "Correct: kink artefacts move with the data, while real bugs persist.",
            ],
            explain: "Localise by parameter and rule out kinks. Randomness and low precision spoil the check, and longer training does not test correctness.",
          },
        ],
      },
    },
    {
      id: "training-well",
      title: "Training well",
      summary: "Keep signals and gradients healthy with initialisation and normalisation, control overfitting with weight decay, dropout and early stopping, and make training runs reproducible and debuggable.",
      lessons: [
        {
          id: "initialisation-vanishing-gradients",
          title: "Initialisation and vanishing or exploding gradients",
          objectives: [
            "Explain how the scale of initial weights changes activations and gradients through depth",
            "Measure vanishing gradients in a deep sigmoid network",
            "Choose He or Xavier/Glorot initialisation to match the activation",
          ],
          body: `Before a network has learned anything, its random initial weights already decide whether it *can* learn. Each layer multiplies the signal going forward and the gradient coming back. Multiply ten times by something a little smaller than 1 and the signal fades; a little larger and it explodes. This lesson measures that effect and shows the standard fixes.

## Why scale compounds

Consider a layer with \`n\` inputs, each with variance 1, and weights drawn with standard deviation \`s\`. Each pre-activation is a sum of \`n\` terms, so its variance is about \`n * s**2\`. If \`n * s**2\` is 1, the scale is preserved. If it is 0.5, ten layers shrink the variance by 0.5 to the power 10, about a thousandfold.

The same multiplication happens on the way back. Each layer multiplies the gradient by its weights and by the activation's derivative. Sigmoid's derivative is at most 0.25, so even with perfectly scaled weights a sigmoid layer shrinks the gradient by at least a factor of 4. Ten such layers can shrink it by about a million.

## Measuring it

The block builds a 10-layer, 128-unit network three ways and runs one forward and backward pass on random inputs. It reports the spread of the final layer's activations and the gradient norm for the first and last layers' weights.

\`\`\`python
# Demonstrated (Python 3.13, numpy 2.5)
import numpy as np

def probe(act, std_fn, depth=10, width=128):
    rng = np.random.default_rng(0)
    X = rng.normal(size=(256, width))
    Ws = [rng.normal(size=(width, width)) * std_fn(width) for _ in range(depth)]
    f = {"sigmoid": lambda z: 1 / (1 + np.exp(-z)), "relu": lambda z: np.maximum(0, z)}[act]
    df = {"sigmoid": lambda z: f(z) * (1 - f(z)), "relu": lambda z: (z > 0) * 1.0}[act]
    hs, zs = [X], []
    for W in Ws:                       # forward, caching inputs and pre-activations
        zs.append(hs[-1] @ W)
        hs.append(f(zs[-1]))
    g = np.ones_like(hs[-1]) / len(X)  # pretend upstream gradient from the loss
    norms = []
    for i in reversed(range(depth)):   # backward
        dz = g * df(zs[i])
        norms.append(np.linalg.norm(hs[i].T @ dz))
        g = dz @ Ws[i].T
    norms = norms[::-1]
    return hs[-1].std(), norms[0], norms[-1]

setups = [("sigmoid", "std 1/sqrt(n)", lambda n: 1 / np.sqrt(n)),
          ("relu", "std 0.01", lambda n: 0.01),
          ("relu", "He sqrt(2/n)", lambda n: np.sqrt(2 / n))]
for act, name, fn in setups:
    out_std, g_first, g_last = probe(act, fn)
    print(f"{act:7s} {name:14s} last-layer activation std {out_std:.1e} | "
          f"grad norm layer 1 {g_first:.1e}, layer 10 {g_last:.1e}, ratio {g_first / g_last:.1e}")
\`\`\`

\`\`\`text
sigmoid std 1/sqrt(n)  last-layer activation std 1.2e-01 | grad norm layer 1 3.5e-06, layer 10 1.6e+01, ratio 2.2e-07
relu    std 0.01       last-layer activation std 8.5e-12 | grad norm layer 1 2.2e-09, layer 10 9.5e-09, ratio 2.3e-01
relu    He sqrt(2/n)   last-layer activation std 7.9e-01 | grad norm layer 1 1.6e+01, layer 10 7.1e+01, ratio 2.3e-01
\`\`\`

Two different failures and one success:

- **Sigmoid:** the forward signal survives (activation spread 0.12), but the first layer's gradient is about 2e-7 times the last layer's. The last layer learns; the first barely moves. This is the **vanishing gradient** problem, and it is why deep sigmoid networks were so hard to train.
- **ReLU with a fixed small std of 0.01:** the gradient ratio between layers is fine, but everything is tiny. The activations at layer 10 have a spread around 1e-11, so the output carries almost no information about the input, and every gradient is around 1e-9. The network is effectively dead on arrival.
- **ReLU with He initialisation:** activations keep a healthy spread (0.79) and the first and last layers' gradients are within a factor of about 4 of each other.

## The standard recipes

- **He (Kaiming) initialisation:** standard deviation \`sqrt(2 / fan_in)\`, for ReLU-family activations. The 2 compensates for ReLU zeroing about half its inputs.
- **Xavier/Glorot initialisation:** variance \`2 / (fan_in + fan_out)\`, for tanh and sigmoid. It balances the forward and backward scale.
- **Biases** usually start at zero.
- **Never initialise all weights to the same value.** Every unit in a layer would compute the same output and receive the same gradient, so they would stay identical for ever. Random initialisation **breaks the symmetry**.

Frameworks pick sensible defaults for each layer type, but the default may not match the activation you use, and custom layers get whatever you write. When a deep model will not start learning, checking activation and gradient scale per layer, as above, is the first diagnostic.

## Exploding gradients

The opposite failure is gradients that grow layer by layer until updates overflow. It is especially common in recurrent networks (Module 4), where the same weights are applied at every time step. Besides careful initialisation, the usual guard is **gradient clipping**: if the global gradient norm exceeds a threshold, scale it down before the update.

## Misconception: "initialisation only affects the first few steps"

Bad initialisation is not something training quietly corrects. If gradients reaching the early layers are a millionth of those at the end, those layers effectively stop learning, and a network that starts dead stays dead. Initialisation, normalisation (next lesson) and residual connections are all ways of keeping signal and gradient scales stable through depth.`,
          keyTerms: [
            { term: "Fan-in", definition: "The number of inputs to a unit, which sets how many terms are summed in its pre-activation." },
            { term: "He initialisation", definition: "Weights with standard deviation sqrt(2 / fan_in), designed for ReLU layers." },
            { term: "Xavier/Glorot initialisation", definition: "Weights with variance 2 / (fan_in + fan_out), designed for tanh and sigmoid layers." },
            { term: "Gradient clipping", definition: "Rescaling gradients whose norm exceeds a threshold, to prevent exploding updates." },
            { term: "Symmetry breaking", definition: "Using random initial weights so units in the same layer learn different features." },
          ],
          exercise: {
            type: "predict",
            title: "How fast does sigmoid shrink a gradient?",
            language: "python",
            prompt: "Sigmoid's derivative is at most 0.25. Assume every layer passes on the largest possible factor and the weights have no effect. What does this print?",
            code: "factor = 0.25\ngrad = 1.0\nfor layer in range(10):\n    grad = grad * factor\nprint(f\"{grad:.1e}\")",
            accept: ["9.5e-07"],
            explain: "0.25 to the power 10 is about 9.5e-07. Even in the best case, ten sigmoid layers scale the gradient reaching the first layer by less than a millionth, which is the vanishing gradient problem.",
          },
          check: [
            {
              type: "single",
              prompt: "A ReLU layer has 512 inputs. Using He initialisation, what standard deviation should its weights have?",
              options: ["0.0625", "0.04419", "0.01", "1.0"],
              answer: 0,
              feedback: [
                "Right: sqrt(2 / 512) = sqrt(1/256) = 0.0625.",
                "That is sqrt(1 / 512), closer to a LeCun-style scale without the factor of 2 for ReLU.",
                "A fixed 0.01 ignores fan-in; the lesson showed it shrinks activations towards zero through depth.",
                "With 512 inputs, a standard deviation of 1 makes pre-activations about 22 times larger than the inputs.",
              ],
              explain: "He initialisation uses sqrt(2 / fan_in), which keeps activation variance roughly constant through ReLU layers.",
            },
            {
              type: "scenario",
              prompt: "What is happening?",
              scenario: "Someone initialises every weight in a 3-layer MLP to 0.1 and every bias to 0. Training runs without errors, but after many epochs the network behaves like one that has a single hidden unit per layer.",
              options: [
                "Units in a layer start identical and receive identical updates",
                "The learning rate is too low for weights that all start at exactly 0.1",
                "Zero biases stop the ReLU units from ever activating during training",
                "The network is overfitting the training set after too many epochs",
              ],
              answer: 0,
              feedback: [
                "Right: identical weights mean identical outputs and identical updates, so the symmetry is never broken.",
                "Learning rate affects speed, not whether units within a layer can differ.",
                "Zero biases are standard; units activate whenever their weighted input is positive.",
                "Overfitting needs capacity; this network has effectively lost most of its capacity.",
              ],
              explain: "Random initialisation is needed to break symmetry. Identical units receive identical gradients and remain copies of each other.",
            },
          ],
          takeaways: [
            "Initial weight scale compounds through depth: too small and signals and gradients vanish, too large and they explode.",
            "Use He initialisation for ReLU layers and Xavier/Glorot for tanh or sigmoid; never use identical weights.",
            "Sigmoid's derivative of at most 0.25 makes deep sigmoid networks prone to vanishing gradients.",
          ],
        },
        {
          id: "normalisation",
          title: "Input scaling and normalisation layers",
          objectives: [
            "Explain why unscaled input features slow or break gradient descent",
            "Standardise inputs using training-set statistics only",
            "Describe what batch normalisation and layer normalisation compute and how they differ at inference",
          ],
          body: `Normalisation keeps numbers inside a network in a range where gradient descent works well. It happens in two places: on the input features before training, and inside the network as normalisation layers. Input standardisation is the most cost-effective piece of feature engineering you can do for a neural network.

## Input scaling

In the last module you saw that the steepest direction of the loss caps the learning rate. Features with very different scales create exactly that situation. The block below gives a logistic regression (a one-layer network) four features, then multiplies one of them by 1,000, the kind of thing that happens when one column is recorded in metres and the others in kilometres.

\`\`\`python
# Demonstrated (Python 3.13, numpy 2.5, scikit-learn 1.10)
import numpy as np
from sklearn.datasets import make_classification

X, y = make_classification(n_samples=500, n_features=4, n_informative=3, n_redundant=0, random_state=0)
X[:, 0] *= 1000            # one feature recorded in different units (say, metres not km)
X_tr, y_tr = X[:400], y[:400]

def train_logistic(X, y, lr, steps=300):
    w, b = np.zeros(X.shape[1]), 0.0
    for _ in range(steps):
        p = 1 / (1 + np.exp(-np.clip(X @ w + b, -30, 30)))
        w -= lr * X.T @ (p - y) / len(y)
        b -= lr * np.mean(p - y)
    p = 1 / (1 + np.exp(-np.clip(X @ w + b, -30, 30)))
    return -np.mean(y * np.log(p + 1e-12) + (1 - y) * np.log(1 - p + 1e-12))

# Raw features: the largest stable learning rate is tiny
for lr in (1e-6, 1e-5, 1e-4):
    print(f"raw          lr={lr:.0e}  loss after 300 steps {train_logistic(X_tr, y_tr, lr):.3f}")

# Standardise with statistics from the training rows only
mu, sd = X_tr.mean(axis=0), X_tr.std(axis=0)
print(f"standardised lr=1e+00  loss after 300 steps {train_logistic((X_tr - mu) / sd, y_tr, 1.0):.3f}")

# Batch normalisation forward pass on one mini-batch of activations
rng = np.random.default_rng(0)
H = rng.normal(loc=5.0, scale=3.0, size=(32, 4))
gamma, beta, eps = np.ones(4), np.zeros(4), 1e-5
H_hat = (H - H.mean(axis=0)) / np.sqrt(H.var(axis=0) + eps)
out = gamma * H_hat + beta
print("before BN mean/std:", np.round(H.mean(axis=0), 2).tolist(), np.round(H.std(axis=0), 2).tolist())
print("after  BN mean/std:", (np.round(out.mean(axis=0), 2) + 0.0).tolist(), np.round(out.std(axis=0), 2).tolist())
\`\`\`

\`\`\`text
raw          lr=1e-06  loss after 300 steps 0.602
raw          lr=1e-05  loss after 300 steps 0.650
raw          lr=1e-04  loss after 300 steps 5.822
standardised lr=1e+00  loss after 300 steps 0.466
before BN mean/std: [4.68, 5.24, 5.24, 5.58] [2.71, 2.69, 2.87, 3.06]
after  BN mean/std: [0.0, 0.0, 0.0, 0.0] [1.0, 1.0, 1.0, 1.0]
\`\`\`

With raw features, the large column dominates the gradient. A learning rate of 1e-4 is far too large (loss 5.822), and 1e-5 already bounces between about 0.65 and 0.73 without settling. At the stable rate of 1e-6 the other features barely move, so after 300 steps the loss is still 0.602. After standardising, a learning rate of 1.0, a million times larger than that stable rate, works well and the loss reaches 0.466 in the same number of steps.

Two rules make standardisation safe:

1. **Fit the mean and standard deviation on the training set only**, then apply the same numbers to validation, test and production data. Computing them on all the data leaks information from the test set, the same leakage you avoided with pipelines in [Machine Learning Engineering](#/course/machine-learning-engineering).
2. **Handle constant features.** A pixel that is always 0 has a standard deviation of 0. Divide by \`max(sd, small value)\` or drop the column. For images, a simple alternative is dividing by the maximum pixel value (16 for the digits data), which this course uses.

## Batch normalisation

Inputs are only the first layer. **Batch normalisation (BN)** standardises a hidden layer's pre-activations using the mean and variance of the current mini-batch, then applies a learned scale \`gamma\` and shift \`beta\`, so the network can undo the normalisation if that helps. The last two lines of the output above show the effect on a batch with mean about 5 and spread about 3: each column comes out with mean 0 and standard deviation 1.

BN usually allows higher learning rates and makes training less sensitive to initialisation. It has a catch that causes real bugs: **it behaves differently in training and inference.** During training it uses batch statistics; at inference it uses running averages collected during training. Forgetting to switch modes (\`model.eval()\` in PyTorch) means predictions depend on which other examples are in the batch. BN also works poorly with very small batches, where batch statistics are noisy.

## Layer normalisation

**Layer normalisation** normalises across the features of each example instead of across the batch. It behaves identically in training and inference and does not depend on batch size, which is why it is standard in transformers and recurrent networks. The choice is architectural: BN is common in convolutional networks, layer normalisation in sequence models.

## Misconception: "normalisation is just preprocessing"

Input scaling is preprocessing, and it must be fitted carefully. Normalisation layers are part of the model: they have parameters, change the loss surface, and must be saved and switched to inference mode with the rest of the model.`,
          keyTerms: [
            { term: "Standardisation", definition: "Subtracting the mean and dividing by the standard deviation, both computed on training data." },
            { term: "Batch normalisation", definition: "Normalising activations with mini-batch statistics during training and running averages at inference, followed by a learned scale and shift." },
            { term: "Layer normalisation", definition: "Normalising across the features of each example, independent of the batch." },
            { term: "Running statistics", definition: "Moving averages of mean and variance collected during training for use at inference." },
          ],
          exercise: {
            type: "code",
            language: "python",
            title: "Batch normalisation for one feature",
            prompt: "Write `batch_norm(values, gamma=1.0, beta=0.0, eps=1e-5)` for one feature across a batch (a list of floats). Use the population variance (divide by n). Return the list `gamma * (v - mean) / sqrt(var + eps) + beta`. Then write `standardise(train, other)` that standardises the list `other` using the mean and population standard deviation of `train` only.",
            starter: "import math\n\ndef batch_norm(values, gamma=1.0, beta=0.0, eps=1e-5):\n    return None\n\ndef standardise(train, other):\n    return None\n",
            solution: "import math\n\ndef batch_norm(values, gamma=1.0, beta=0.0, eps=1e-5):\n    n = len(values)\n    mean = sum(values) / n\n    var = sum((v - mean) ** 2 for v in values) / n\n    return [gamma * (v - mean) / math.sqrt(var + eps) + beta for v in values]\n\ndef standardise(train, other):\n    n = len(train)\n    mean = sum(train) / n\n    sd = math.sqrt(sum((v - mean) ** 2 for v in train) / n)\n    return [(v - mean) / sd for v in other]\n",
            tests: [
              { name: "output has mean 0", check: "abs(sum(batch_norm([2.0, 4.0, 6.0, 8.0]))) < 1e-9" },
              { name: "output has unit variance", check: "abs(sum(v * v for v in batch_norm([2.0, 4.0, 6.0, 8.0])) / 4 - 1.0) < 1e-4" },
              { name: "gamma and beta rescale", check: "all(abs(a - b) < 1e-4 for a, b in zip(batch_norm([0.0, 2.0], gamma=3.0, beta=1.0), [-2.0, 4.0]))" },
              { name: "uses training statistics only", check: "len(standardise([0.0, 2.0], [1.0, 5.0])) == 2 and all(abs(a - b) < 1e-4 for a, b in zip(standardise([0.0, 2.0], [1.0, 5.0]), [0.0, 4.0]))" },
            ],
            hints: [
              "Population variance: the mean of (v - mean)**2.",
              "For standardise, compute mean and sd from train, then apply them to every value in other.",
            ],
          },
          check: [
            {
              type: "debug",
              prompt: "This preprocessing leaks information from the test set. Click the line with the problem.",
              language: "python",
              code: "X_train, X_test, y_train, y_test = train_test_split(X, y, random_state=0)\nmu = X.mean(axis=0)\nsd = X_train.std(axis=0) + 1e-8\nX_train = (X_train - mu) / sd\nX_test = (X_test - mu) / sd",
              answerLine: 2,
              fix: "mu = X_train.mean(axis=0)",
              explain: "The mean is computed from all rows, including the test rows. Both statistics must come from the training split only.",
            },
            {
              type: "scenario",
              prompt: "What is the most likely cause?",
              scenario: "A CNN with batch normalisation scores well on the validation set when evaluated in batches of 256. Deployed, it classifies one image at a time, and the same images now get different, much worse predictions.",
              options: [
                "Single images are too small for the convolution filters to work properly",
                "BN is still in training mode, using each lone image's own statistics",
                "The deployed images were not standardised with the training mean",
                "Batch normalisation cannot be used for single-image inference",
              ],
              answer: 1,
              feedback: [
                "Convolution works the same on one image as on many.",
                "Right: in training mode BN uses the current batch's statistics, which for one image are meaningless. Inference mode uses running averages.",
                "That would make predictions worse, but would not explain why the same image scores differently depending on batch size.",
                "BN works for single images in inference mode, using the stored running statistics.",
              ],
              explain: "BN must be switched to inference mode, where it uses running statistics; otherwise predictions depend on the batch.",
            },
          ],
          takeaways: [
            "Unscaled inputs make the loss surface ill-conditioned; standardised inputs allow far larger, stable learning rates.",
            "Fit scaling statistics on the training set only, and guard against zero standard deviation.",
            "Batch normalisation uses batch statistics in training and running averages at inference, so switching modes matters; layer normalisation uses each example's own features in both.",
          ],
        },
        {
          id: "regularisation",
          title: "Regularisation: weight decay, dropout, early stopping and augmentation",
          objectives: [
            "Diagnose overfitting from training and validation loss curves",
            "Implement weight decay, inverted dropout and early stopping",
            "Judge whether a regularisation result is larger than run-to-run noise",
          ],
          body: `Neural networks usually have more parameters than training examples. They can fit the training set perfectly, noise and all, which is overfitting. Regularisation is anything that makes a network generalise better without simply making it smaller. This lesson implements the four everyday tools and, just as importantly, shows how small and noisy their effects can be.

## Four tools

- **Weight decay** adds \`lambda * W\` to each weight's gradient, pulling weights towards zero. With plain SGD it is identical to adding an L2 penalty \`lambda/2 * sum(W**2)\` to the loss. With Adam the two differ, which is why **AdamW** applies the decay directly to the weights.
- **Dropout** sets each hidden unit to zero with probability \`1 - keep\` on each training step. No unit can rely on a particular other unit being present. In **inverted dropout**, surviving units are divided by \`keep\`, so the expected activation is unchanged and nothing needs rescaling at inference, when dropout is switched off.
- **Early stopping** tracks validation loss each epoch, keeps the best checkpoint, and stops when there has been no improvement for a set number of epochs (the **patience**). It limits how far the network moves from its starting point.
- **Data augmentation** creates label-preserving variants of training examples: small shifts or rotations of an image, noise added to audio. It encodes knowledge you have about the problem ("a 3 shifted by one pixel is still a 3"). Augmentation must never change the label, and it is applied to training data only.

## A worked comparison

The block trains a 64-256-10 ReLU network on only 200 digits, so overfitting is easy, and tracks training and validation loss every epoch. It compares no regularisation, two weight-decay strengths and dropout with \`keep = 0.5\`, all with the same seed.

\`\`\`python
# Demonstrated (Python 3.13, numpy 2.5, scikit-learn 1.10)
import numpy as np
from sklearn.datasets import load_digits
from sklearn.model_selection import train_test_split

X, y = load_digits(return_X_y=True)
X = X / 16.0
# A deliberately small training set makes overfitting easy to see
X_tr, X_val, y_tr, y_val = train_test_split(X, y, train_size=200, test_size=600, random_state=0, stratify=y)

def train(weight_decay=0.0, keep=1.0, epochs=300, seed=0):
    rng = np.random.default_rng(seed)
    W1 = rng.normal(size=(64, 256)) * np.sqrt(2 / 64); b1 = np.zeros(256)
    W2 = rng.normal(size=(256, 10)) * np.sqrt(2 / 256); b2 = np.zeros(10)
    Y = np.eye(10)[y_tr]
    history = []
    for epoch in range(epochs):
        for idx in np.array_split(rng.permutation(len(X_tr)), 10):
            Xb, Yb = X_tr[idx], Y[idx]
            Z1 = Xb @ W1 + b1; H = np.maximum(0, Z1)
            mask = (rng.random(H.shape) < keep) / keep       # inverted dropout
            Hd = H * mask
            Z2 = Hd @ W2 + b2; Z2 -= Z2.max(1, keepdims=True)
            P = np.exp(Z2) / np.exp(Z2).sum(1, keepdims=True)
            dZ2 = (P - Yb) / len(idx)
            dW2 = Hd.T @ dZ2 + weight_decay * W2
            dZ1 = (dZ2 @ W2.T) * mask * (Z1 > 0)
            dW1 = Xb.T @ dZ1 + weight_decay * W1
            W1 -= 0.1 * dW1; b1 -= 0.1 * dZ1.sum(0); W2 -= 0.1 * dW2; b2 -= 0.1 * dZ2.sum(0)
        def evaluate(A, t):
            Z = np.maximum(0, A @ W1 + b1) @ W2 + b2
            Z = Z - Z.max(1, keepdims=True)
            logp = Z - np.log(np.exp(Z).sum(1, keepdims=True))
            return -logp[np.arange(len(t)), t].mean(), np.mean(Z.argmax(1) == t)
        history.append(evaluate(X_tr, y_tr) + evaluate(X_val, y_val))
    return history

for name, kw in [("no regularisation", {}), ("weight decay 1e-3", {"weight_decay": 1e-3}), ("weight decay 1e-2", {"weight_decay": 1e-2}), ("dropout keep 0.5", {"keep": 0.5})]:
    h = np.array(train(**kw))          # columns: train loss, train acc, val loss, val acc
    best = int(np.argmin(h[:, 2]))
    print(f"{name:18s} final: train loss {h[-1, 0]:.3f} val loss {h[-1, 2]:.3f} val acc {h[-1, 3]:.3f}"
          f" | lowest val loss {h[best, 2]:.3f} at epoch {best + 1} (val acc {h[best, 3]:.3f})")
\`\`\`

\`\`\`text
no regularisation  final: train loss 0.006 val loss 0.225 val acc 0.942 | lowest val loss 0.215 at epoch 105 (val acc 0.937)
weight decay 1e-3  final: train loss 0.016 val loss 0.214 val acc 0.945 | lowest val loss 0.213 at epoch 294 (val acc 0.945)
weight decay 1e-2  final: train loss 0.133 val loss 0.289 val acc 0.942 | lowest val loss 0.285 at epoch 240 (val acc 0.945)
dropout keep 0.5   final: train loss 0.003 val loss 0.209 val acc 0.940 | lowest val loss 0.191 at epoch 207 (val acc 0.943)
\`\`\`

## Reading the result honestly

The unregularised network drives training loss to 0.006 while validation loss sits at 0.225: a large gap, the signature of overfitting. Its validation loss was lowest at epoch 105 and then crept up, which is what early stopping would catch.

The regularisers behave differently from the textbook story:

- Weight decay 1e-3 trims the final validation loss slightly (0.214).
- Weight decay 1e-2 is **too strong**: training loss rises to 0.133 and validation loss gets worse (0.289). This is underfitting caused by regularisation.
- Dropout gives the lowest validation loss seen (0.191), yet its final validation accuracy (0.940) is no better than no regularisation.

On 600 validation examples, a difference of 0.003 in accuracy is two images. These runs use one seed each, and the next lesson shows that changing only the seed moves accuracy by similar amounts. **None of these differences should be reported as a win without repeating the runs over several seeds.** Regularisation strengths are hyperparameters: tune them on validation data, expect the best value to depend on dataset size, and expect small gains on an easy dataset like this one.

## Misconception: "more regularisation is always safer"

Regularisation trades training fit for stability. Past the right strength, it removes signal as well as noise, as weight decay 1e-2 did. Watch both curves: if training loss is high too, you are underfitting and should regularise less.`,
          keyTerms: [
            { term: "Weight decay", definition: "Shrinking weights towards zero each step by adding lambda * W to the gradient." },
            { term: "Inverted dropout", definition: "Dropout that divides surviving activations by the keep probability during training, so inference needs no change." },
            { term: "Patience", definition: "The number of epochs without validation improvement that early stopping tolerates before stopping." },
            { term: "Data augmentation", definition: "Creating label-preserving variants of training examples to encode known invariances." },
          ],
          exercise: {
            type: "code",
            language: "python",
            title: "Dropout masks and early stopping",
            prompt: "Write two functions.\n\n1. `dropout_mask(n, keep, seed)`: create `rng = random.Random(seed)` and return a list of `n` values where each is `1 / keep` if `rng.random() < keep` and `0.0` otherwise (inverted dropout).\n2. `early_stopping(val_losses, patience)`: walk through the list of validation losses in order. Track the best (lowest) loss and its 1-based epoch. Stop at the first epoch where `patience` epochs have passed without a strictly lower loss. Return a tuple `(best_epoch, stop_epoch)`. If training never stops early, `stop_epoch` is the last epoch.",
            starter: "import random\n\ndef dropout_mask(n, keep, seed):\n    return None\n\ndef early_stopping(val_losses, patience):\n    return None\n",
            solution: "import random\n\ndef dropout_mask(n, keep, seed):\n    rng = random.Random(seed)\n    return [1.0 / keep if rng.random() < keep else 0.0 for _ in range(n)]\n\ndef early_stopping(val_losses, patience):\n    best, best_epoch, waited = float(\"inf\"), 0, 0\n    for epoch, loss in enumerate(val_losses, start=1):\n        if loss < best:\n            best, best_epoch, waited = loss, epoch, 0\n        else:\n            waited += 1\n            if waited >= patience:\n                return (best_epoch, epoch)\n    return (best_epoch, len(val_losses))\n",
            tests: [
              { name: "mask has the right length and values", check: "set(dropout_mask(50, 0.5, 1)) <= {0.0, 2.0} and len(dropout_mask(50, 0.5, 1)) == 50" },
              { name: "mask is reproducible with a seed", check: "dropout_mask(20, 0.8, 7) == dropout_mask(20, 0.8, 7)" },
              { name: "mask matches random.Random draws", check: "dropout_mask(5, 0.5, 0) == [2.0 if r < 0.5 else 0.0 for r in (lambda g: [g.random() for _ in range(5)])(random.Random(0))]" },
              { name: "keep=1 keeps everything", check: "dropout_mask(10, 1.0, 3) == [1.0] * 10" },
              { name: "stops after patience", check: "early_stopping([0.9, 0.7, 0.6, 0.65, 0.66, 0.61, 0.7], 3) == (3, 6)" },
              { name: "runs to the end when improving", check: "early_stopping([0.5, 0.4, 0.3], 2) == (3, 3)" },
              { name: "equal loss is not an improvement", check: "early_stopping([0.5, 0.5, 0.5], 2) == (1, 3)" },
            ],
            hints: [
              "Call rng.random() exactly once per unit, in order.",
              "Reset the waiting counter whenever the loss is strictly lower than the best so far.",
            ],
          },
          check: [
            {
              type: "scenario",
              prompt: "What does this pattern indicate?",
              scenario: "After adding weight decay, training loss settles at 0.40 and validation loss at 0.42. Without weight decay, they were 0.02 and 0.30.",
              options: [
                "Weight decay fixed the overfitting perfectly",
                "Too much weight decay: it now underfits",
                "The validation set has leaked into training",
                "The learning rate is now too high",
              ],
              answer: 1,
              feedback: [
                "The gap closed, but validation loss got worse (0.42 versus 0.30). Closing the gap is not the goal; lower validation loss is.",
                "Right: both losses are high and close together, the signature of underfitting. Reduce the decay strength.",
                "Leakage would make validation look better, not worse.",
                "A too-high learning rate usually shows as unstable or rising training loss, not a smooth plateau at 0.40.",
              ],
              explain: "Regularisation should lower validation loss. When it raises training and validation loss together, it is too strong.",
            },
            {
              type: "single",
              prompt: "With inverted dropout at `keep = 0.8` during training, what must happen at inference?",
              options: [
                "Multiply every activation by 0.8",
                "Keep dropping 20% of units at random",
                "Nothing: turn dropout off",
                "Divide every activation by 0.8",
              ],
              answer: 2,
              feedback: [
                "That correction belongs to the original, non-inverted dropout. Inverted dropout already rescaled during training.",
                "Random drops at inference make predictions noisy and non-repeatable.",
                "Right: surviving units were scaled by 1/0.8 in training, so expected activations already match.",
                "That would double-correct, making activations 25% too large.",
              ],
              explain: "Inverted dropout moves the rescaling into training, so the inference network is used unchanged.",
            },
          ],
          takeaways: [
            "A large gap between training and validation loss signals overfitting; high loss on both signals underfitting.",
            "Weight decay, inverted dropout, early stopping and augmentation all trade training fit for generalisation, and all need tuning.",
            "Single-seed differences of a few examples are noise: repeat runs before claiming a regulariser helped.",
          ],
        },
        {
          id: "reproducibility-debugging",
          title: "Reproducibility and debugging training",
          objectives: [
            "Control the sources of randomness in a training run",
            "Measure run-to-run variation by repeating training over seeds",
            "Apply sanity checks that catch common training bugs early",
          ],
          body: `Two runs of the same training script can give different numbers, and a training run that "works" can still be quietly broken. This lesson covers the habits that make results reproducible and bugs visible, and it gives you the evidence you need to judge the comparisons in the previous lesson.

## Sources of randomness

A typical run draws random numbers for weight initialisation, data shuffling, train/validation splits, dropout masks and augmentation. To reproduce a run you need to control all of them:

- Create a seeded generator (\`np.random.default_rng(0)\`) and pass it explicitly, rather than relying on global state that other code may also consume.
- Seed library-specific generators too: \`random_state\` in scikit-learn, \`torch.manual_seed\` in PyTorch.
- Record library versions, hardware, and every hyperparameter. Some GPU operations are non-deterministic by default, and results can differ across library versions even with the same seed.
- Save the exact data split (the indices), not just the code that produced it.

## Seeds measure noise; they do not remove it

Fixing a seed makes a run **repeatable**. It does not make the result **reliable**: a different seed is an equally valid run. The block below shows both sides on the digits data, plus two sanity checks.

\`\`\`python
# Demonstrated (Python 3.13, numpy 2.5, scikit-learn 1.10)
import warnings
import numpy as np
from sklearn.datasets import load_digits
from sklearn.exceptions import ConvergenceWarning
from sklearn.model_selection import train_test_split
from sklearn.neural_network import MLPClassifier

warnings.filterwarnings("ignore", category=ConvergenceWarning)
X, y = load_digits(return_X_y=True)
X = X / 16.0
X_tr, X_val, y_tr, y_val = train_test_split(X, y, test_size=0.3, random_state=0, stratify=y)

def fit(seed, X_fit=X_tr, y_fit=y_tr, iters=200):
    return MLPClassifier(hidden_layer_sizes=(64,), max_iter=iters, random_state=seed).fit(X_fit, y_fit)

# 1. Same seed twice: identical. Different seeds: a spread.
a, b = fit(0), fit(0)
print("seed 0 twice, identical weights:", all(np.array_equal(p, q) for p, q in zip(a.coefs_, b.coefs_)))
scores = [fit(s).score(X_val, y_val) for s in range(5)]
print("val accuracy over seeds 0-4:", [round(s, 3) for s in scores], "| range", round(max(scores) - min(scores), 3))

# 2. Sanity check: can the model drive training error to zero on 20 examples?
tiny = fit(0, X_tr[:20], y_tr[:20], iters=2000)
print("train accuracy on 20 examples:", tiny.score(X_tr[:20], y_tr[:20]))

# 3. Shuffled labels: high training accuracy, chance-level validation accuracy
y_shuffled = np.random.default_rng(0).permutation(y_tr)
noise = fit(0, X_tr, y_shuffled, iters=1000)
print(f"shuffled labels: train {noise.score(X_tr, y_shuffled):.3f}, val {noise.score(X_val, y_val):.3f}")
\`\`\`

\`\`\`text
seed 0 twice, identical weights: True
val accuracy over seeds 0-4: [0.976, 0.98, 0.976, 0.98, 0.98] | range 0.004
train accuracy on 20 examples: 1.0
shuffled labels: train 0.718, val 0.128
\`\`\`

Changing only the seed moves validation accuracy across a range of 0.004 on this split, which has 1,257 training examples. The regularisation runs in the last lesson trained on only 200 examples, where you should expect at least as much seed-to-seed variation, so their differences of a few thousandths could not be called real. Report a mean and spread over several seeds, and compare methods using the same set of seeds.

## Sanity checks before long runs

Cheap checks catch most training bugs:

1. **Check the initial loss.** With \`k\` balanced classes and small initial logits, the first loss should be close to \`log(k)\`, about 2.30 for 10 classes. A He-initialised output layer starts a little higher, around 2.5 to 3 on the digits, or up to about 4 with standardised inputs. Much higher suggests unscaled inputs, over-large initial weights, or a loss that is summed instead of averaged. This check cannot detect misaligned labels, because an untrained network is equally wrong either way; checks 3 and 4 help with those.
2. **Overfit a tiny batch.** A model that cannot reach 100% training accuracy on 20 examples, as it does above, has a bug in its data pipeline, loss or gradients, or a learning rate far from workable.
3. **Shuffle the labels.** The last line is a warning: with shuffled labels the network still reaches 0.718 training accuracy, while validation accuracy (0.128) is near the 10% chance level. A network can memorise noise, so **training accuracy alone proves nothing about learning**. If a real experiment's validation accuracy looks like this, check for misaligned labels first.
4. **Look at the data after preprocessing.** Plot or print a few inputs exactly as the model receives them. Flipped images, wrong scaling and mismatched label orders are very common.
5. **Watch per-layer statistics.** Activation means and spreads, the fraction of dead ReLUs, and gradient norms per layer reveal the problems from the earlier lessons in this module.

## Change one thing at a time

When a run goes wrong, compare it with the last good run and change one thing at a time. Keep a simple experiment log: commit hash, configuration, seed, data version and results. It feels slow, but untangling three simultaneous changes after the fact is much slower.

## Misconception: "if it is seeded, it is reproducible"

A seed covers only the randomness you routed through it. Data loaded in a different order, a library upgrade, a different number of CPU threads, or non-deterministic GPU kernels can all change results. Reproducibility is a property of the whole recorded setup, not of one line of code.`,
          keyTerms: [
            { term: "Seed", definition: "The starting value of a pseudo-random generator; the same seed gives the same sequence of numbers." },
            { term: "Seed variance", definition: "Variation in results caused only by changing the random seed." },
            { term: "Overfit-one-batch test", definition: "A sanity check that a model can reach near-zero training loss on a tiny dataset." },
            { term: "Experiment log", definition: "A record of the code version, configuration, seed, data version and results of every run." },
          ],
          exercise: {
            type: "lab",
            lab: "neural",
            title: "Debug a tiny network live",
            prompt: "This lab trains a small network in your browser. Use it to practise the debugging habits from this lesson: changing one setting at a time, resetting weights to see run-to-run variation, and recognising unstable learning rates.",
            task: "Choose the circle dataset with 8 hidden neurons and train until the loss levels off; note the loss and accuracy. Press Reset weights and train again three times, recording each final loss: this is run-to-run variation from initialisation alone. Then change only the learning rate to the maximum, press Reset weights and train again. Describe how the loss curve changes: look for sudden jumps upwards, and say whether the final loss alone would have revealed them. Finally, put the learning rate back to 0.50, set hidden neurons to 2 and explain whether the network can still separate the circle, and what that tells you about capacity versus bugs.",
          },
          check: [
            {
              type: "single",
              prompt: "A 10-class classifier with freshly initialised small weights reports a first-batch loss of 23.0. What should you check first?",
              options: [
                "Whether the network has too few hidden units for the task",
                "Whether the loss is averaged and the inputs are scaled",
                "Whether the learning rate is too small to make progress",
                "Whether each label is lined up with the right example",
              ],
              answer: 1,
              feedback: [
                "Capacity affects how low the loss can go after training, not the very first loss.",
                "Right: the expected first loss is about log(10) = 2.30. Ten times that points to a loss summed over examples instead of averaged, or to logits made large by unscaled inputs.",
                "The learning rate has not acted yet at the first batch.",
                "Misaligned labels are a real bug, but they do not show here: an untrained network is equally wrong either way.",
              ],
              explain: "With small logits, softmax is nearly uniform and the averaged loss is close to log(k). A much higher value points to scale or to a summed loss. It says nothing about label alignment, because an untrained network gives about the same loss when the labels are shuffled.",
            },
            {
              type: "scenario",
              prompt: "What is the most defensible conclusion?",
              scenario: "Method A scores 0.981 validation accuracy and method B scores 0.978, each from a single run with seed 0. On this split, changing only the seed moves accuracy by about 0.004.",
              options: [
                "Method A is better and should be adopted",
                "Method B is better once you account for its simplicity",
                "Neither: repeat both over several seeds",
                "The validation split is broken and must be replaced",
              ],
              answer: 2,
              feedback: [
                "The 0.003 difference is smaller than the seed-to-seed spread, so one run each cannot support this.",
                "Simplicity can be a reason to prefer B, but the accuracy numbers do not show B is better either.",
                "Right: compare means and spreads over the same set of seeds before concluding anything.",
                "Seed variance is normal; it does not mean the split is broken.",
              ],
              explain: "A difference smaller than run-to-run noise needs repeated runs before any conclusion.",
            },
          ],
          takeaways: [
            "Seed every source of randomness and record versions, configuration and data splits.",
            "Seeds make runs repeatable, not reliable: report means and spreads over several seeds.",
            "Check the initial loss, overfit a tiny batch and remember that networks can memorise shuffled labels.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "scenario",
            prompt: "Which change is most likely to make the early layers learn?",
            scenario: "A 12-layer MLP with sigmoid activations and Xavier initialisation trains slowly. Logging shows the last layer's weight gradients have norm around 10, and the first layer's around 1e-6.",
            options: [
              "Increase the learning rate for every layer by a factor of 10",
              "Switch to ReLU activations with He initialisation",
              "Add dropout to every layer",
              "Train with a larger batch size",
            ],
            answer: 1,
            feedback: [
              "A larger rate scales all updates equally; the last layers would become unstable long before the first layers caught up.",
              "Right: ReLU's derivative is 1 for active units, and He initialisation keeps scales stable through depth.",
              "Dropout regularises; it does nothing for gradients that vanish through sigmoid derivatives.",
              "Batch size reduces gradient noise but does not change the multiplicative shrinkage through layers.",
            ],
            explain: "The gradient shrinks through sigmoid derivatives at every layer. Changing the activation and matching the initialisation addresses the cause.",
          },
          {
            type: "multi",
            prompt: "Which of these are sources of randomness you need to control to reproduce a training run? Select all that apply.",
            options: [
              "Weight initialisation",
              "The order in which mini-batches are drawn",
              "The training and validation split",
              "Dropout masks",
              "The formula used for cross-entropy loss",
            ],
            answers: [0, 1, 2, 3],
            feedback: [
              "Correct: different initial weights lead to different final models.",
              "Correct: shuffling order changes the sequence of updates.",
              "Correct: a different split trains and scores the model on different examples.",
              "Correct: masks are drawn afresh every step.",
              "The loss formula is deterministic code, not a random choice.",
            ],
            explain: "Initialisation, shuffling, dropout (and augmentation and splitting) all consume random numbers.",
          },
          {
            type: "single",
            prompt: "During training, a normalisation layer must give an example exactly the same output in a batch of 1 as in a batch of 256. Which layer does this, and why?",
            options: [
              "Batch normalisation, because its scale and shift are learned parameters",
              "Layer normalisation, because it uses only that example's own features",
              "Batch normalisation, because it uses its running averages while training",
              "Layer normalisation, because its statistics are fixed before training",
            ],
            answer: 1,
            feedback: [
              "The scale and shift are learned, but the mean and variance still come from the current batch, so the output changes with it.",
              "Right: the mean and variance are taken across one example's features, so the other examples in the batch have no effect.",
              "Batch normalisation uses running averages at inference. In training it uses the current batch's statistics.",
              "The layer is right but the reason is not: the statistics are computed afresh for each example, in training and at inference.",
            ],
            explain: "Batch normalisation takes statistics down the batch for each feature. Layer normalisation takes them across the features of each example, so batch size does not matter and training and inference behave the same.",
          },
          {
            type: "scenario",
            prompt: "Which regularisation choice fits this problem best?",
            scenario: "You are classifying 8x8 handwritten digits with a small training set. You know that shifting a digit by one pixel, or rotating it by a few degrees, does not change which digit it is. Flipping it left to right can change a 2 into something that is not a 2.",
            options: [
              "Augment with left-right flips and small shifts",
              "Augment with small shifts and small rotations only",
              "Augment by swapping labels between similar digits",
              "Skip augmentation and use only a much smaller network",
            ],
            answer: 1,
            feedback: [
              "Flips do not preserve the label for digits, so they would teach the network wrong examples.",
              "Right: augmentation should encode invariances you know hold, and only those.",
              "Changing labels injects label noise; augmentation must preserve the label.",
              "A smaller network can help, but it ignores useful knowledge about invariances that augmentation can encode.",
            ],
            explain: "Augmentations must be label-preserving transformations that reflect real invariances of the task.",
          },
          {
            type: "fill",
            prompt: "For a balanced 4-class problem with nearly uniform initial predictions, the first cross-entropy loss should be close to ln(4), which is about ____ (two decimal places).",
            accept: ["1.39", "1.386"],
            explain: "ln(4) is about 1.386. A first loss far above this suggests unscaled inputs, over-large logits, or a loss summed instead of averaged.",
          },
          {
            type: "single",
            prompt: "Validation loss over epochs is `[0.80, 0.62, 0.55, 0.56, 0.54, 0.57, 0.58, 0.59]`. With early stopping and patience 2 (stop after two epochs without a new best), which epoch's weights are kept?",
            options: ["Epoch 3", "Epoch 5", "Epoch 7, the stopping point", "The last epoch, 8"],
            answer: 1,
            feedback: [
              "Epoch 3 (0.55) was the best for a while, but epoch 5 (0.54) improved on it before patience ran out.",
              "Right: epoch 5 has the lowest loss, and training stops at epoch 7 after two epochs without improvement.",
              "Epoch 7 is where training stops, but the kept checkpoint is the best one, not the last one.",
              "Training has already stopped at epoch 7, and epoch 8 is worse anyway.",
            ],
            explain: "Early stopping restores the checkpoint with the best validation loss (epoch 5), stopping at epoch 7.",
          },
        ],
      },
    },
    {
      id: "architectures",
      title: "Architectures",
      summary: "Implement convolution from scratch, train a small CNN on the bundled digits, see how recurrent and 1D-convolutional models handle sequences, and use embeddings and autoencoders to learn representations.",
      lessons: [
        {
          id: "convolution-from-scratch",
          title: "Convolution from scratch",
          objectives: [
            "Compute a 2D convolution (cross-correlation) by hand and in numpy",
            "Calculate output sizes from input size, kernel size, stride and padding",
            "Explain weight sharing and locality, and why they suit images",
          ],
          body: `A dense layer connects every input pixel to every unit, and it treats a pixel in the top-left corner as completely unrelated to the same pattern one pixel to the right. Images do not work like that. Useful patterns (edges, corners, strokes) are **local**, and the same pattern can appear **anywhere**. Convolution builds both facts into the layer.

## The operation

A convolutional layer slides a small grid of weights, the **kernel** (or filter), over the input. At each position it multiplies the kernel elementwise with the patch underneath and sums the result. The grid of sums is a **feature map**. Here a 3x3 kernel (\`K\`) sits on an 8x8 input:

\`\`\`text
output (0, 0)        output (0, 1)        output (5, 5)
K K K . . . . .      . K K K . . . .      . . . . . . . .
K K K . . . . .      . K K K . . . .      . . . . . . . .
K K K . . . . .      . K K K . . . .      . . . . . . . .
. . . . . . . .      . . . . . . . .      . . . . . . . .
. . . . . . . .      . . . . . . . .      . . . . . . . .
. . . . . . . .      . . . . . . . .      . . . . . K K K
. . . . . . . .      . . . . . . . .      . . . . . K K K
. . . . . . . .      . . . . . . . .      . . . . . K K K
\`\`\`

Strictly, deep learning libraries compute **cross-correlation**: the kernel is not flipped, as it would be in the mathematical definition of convolution. Because the kernel is learned, the difference does not matter in practice, and everyone calls it convolution anyway.

With an \`H x W\` input and a \`k x k\` kernel, sliding one pixel at a time with no padding (a **valid** convolution), the output is \`(H - k + 1) x (W - k + 1)\`. The general formula, with padding \`p\` on each side and stride \`s\`, is:

\`out = floor((n + 2p - k) / s) + 1\`

**Padding** with zeros (\`p = (k - 1) / 2\` for odd \`k\`, stride 1) keeps the output the same size as the input. **Stride** 2 halves it.

## Worked example

The block runs a vertical-edge kernel over the first digit in the bundled dataset (a 0) twice: once with explicit loops, and once by extracting all 3x3 windows and doing a single matrix product, which is how fast implementations work.

\`\`\`python
# Demonstrated (Python 3.13, numpy 2.5, scikit-learn 1.10)
import numpy as np
from sklearn.datasets import load_digits

def conv2d_loops(img, k):
    """Valid cross-correlation, written as plainly as possible."""
    H, W = img.shape
    kh, kw = k.shape
    out = np.zeros((H - kh + 1, W - kw + 1))
    for i in range(out.shape[0]):
        for j in range(out.shape[1]):
            out[i, j] = np.sum(img[i:i + kh, j:j + kw] * k)
    return out

def conv2d_fast(img, k):
    """The same computation with a window view and one matrix product."""
    patches = np.lib.stride_tricks.sliding_window_view(img, k.shape)   # (6, 6, 3, 3)
    return patches.reshape(-1, k.size) @ k.ravel()

digits = load_digits()
img = digits.images[0] / 16.0           # a handwritten 0
vertical_edge = np.array([[1.0, 0.0, -1.0]] * 3)

out = conv2d_loops(img, vertical_edge)
print("input", img.shape, "-> output", out.shape)
print("loop and fast versions agree:", bool(np.allclose(out.ravel(), conv2d_fast(img, vertical_edge))))
print("output row 3:", np.round(out[3], 2).tolist())
print("parameters: 3x3 kernel", vertical_edge.size, "| dense 64 -> 36 layer", 64 * 36)
\`\`\`

\`\`\`text
input (8, 8) -> output (6, 6)
loop and fast versions agree: True
output row 3: [-1.94, 0.81, 1.88, -1.81, -1.38, 1.81]
parameters: 3x3 kernel 9 | dense 64 -> 36 layer 2304
\`\`\`

The 8x8 input gives a 6x6 output, as the formula predicts. Row 3 crosses the middle of the 0: positive values where brightness falls from left to right (one side of a stroke) and negative values where it rises (the other side). The kernel has 9 parameters. A dense layer producing the same 36 outputs from 64 inputs would need 2,304 weights.

## Two built-in assumptions

- **Locality:** each output depends only on a small neighbourhood. Stacking layers grows the **receptive field**: two 3x3 layers see a 5x5 region of the input, three see 7x7.
- **Weight sharing:** the same kernel is used at every position. That is where the huge parameter saving comes from, and it makes the layer **translation equivariant**: shift the input and the feature map shifts by the same amount.

These assumptions are an **inductive bias**: knowledge about the data built into the architecture, so the network does not have to learn it from examples. When the assumptions hold, as they do for images, audio spectrograms and many signals, convolutional networks learn from far less data than dense ones. When they do not hold, as in a table of customer attributes where column order is arbitrary, convolution adds nothing useful.

## Channels

Real inputs have several **channels** (red, green, blue), and a layer learns many kernels. A kernel spans all input channels, so a layer with \`C_in\` input channels, \`C_out\` kernels of size \`k x k\` has \`C_out * (C_in * k * k + 1)\` parameters, including one bias per kernel. Its output has \`C_out\` channels, one feature map per kernel.

## Misconception: "convolution makes a network shift-invariant"

Convolution is shift-**equivariant**: the features move with the input. Whether the final prediction is shift-**invariant** depends on what comes after. Pooling and global averaging discard position; flattening the feature maps into a dense layer keeps it. The next lesson measures this directly.`,
          keyTerms: [
            { term: "Kernel (filter)", definition: "A small grid of learned weights slid over the input in a convolutional layer." },
            { term: "Feature map", definition: "The output grid produced by one kernel." },
            { term: "Stride", definition: "How many positions the kernel moves between outputs." },
            { term: "Padding", definition: "Adding values (usually zeros) around the input border to control output size." },
            { term: "Inductive bias", definition: "Assumptions built into a model's architecture that favour some solutions over others." },
            { term: "Translation equivariance", definition: "Shifting the input shifts the output by the same amount." },
          ],
          exercise: {
            type: "code",
            language: "python",
            title: "2D convolution by hand",
            prompt: "Write `conv2d(img, k)` for lists of lists: a valid cross-correlation with stride 1 and no padding. The output has `len(img) - len(k) + 1` rows and `len(img[0]) - len(k[0]) + 1` columns, and `out[i][j] = sum(img[i+a][j+b] * k[a][b])` over the kernel. Then write `output_size(n, k, stride=1, padding=0)` using `floor((n + 2*padding - k) / stride) + 1`.",
            starter: "def conv2d(img, k):\n    return None\n\ndef output_size(n, k, stride=1, padding=0):\n    return None\n",
            solution: "def conv2d(img, k):\n    kh, kw = len(k), len(k[0])\n    rows, cols = len(img) - kh + 1, len(img[0]) - kw + 1\n    return [[sum(img[i + a][j + b] * k[a][b] for a in range(kh) for b in range(kw)) for j in range(cols)] for i in range(rows)]\n\ndef output_size(n, k, stride=1, padding=0):\n    return (n + 2 * padding - k) // stride + 1\n",
            tests: [
              { name: "identity kernel picks the centre", check: "conv2d([[1, 2, 3], [4, 5, 6], [7, 8, 9]], [[0, 0, 0], [0, 1, 0], [0, 0, 0]]) == [[5]]" },
              { name: "2x2 sums", check: "conv2d([[1, 2, 3], [4, 5, 6], [7, 8, 9]], [[1, 1], [1, 1]]) == [[12, 16], [24, 28]]" },
              { name: "vertical edge", check: "conv2d([[0, 0, 1, 1]] * 3, [[1, 0, -1]] * 3) == [[-3, -3]]" },
              { name: "output sizes", check: "output_size(8, 3) == 6 and output_size(28, 3, padding=1) == 28 and output_size(32, 3, stride=2, padding=1) == 16" },
            ],
            hints: [
              "Loop over output positions (i, j), then over kernel positions (a, b).",
              "Use integer division // for the output size.",
            ],
          },
          check: [
            {
              type: "fill",
              prompt: "A convolutional layer takes a 3-channel image and applies 16 kernels of size 3x3, each with a bias. It has ____ parameters.",
              accept: ["448"],
              explain: "Each kernel has 3 * 3 * 3 = 27 weights plus 1 bias, so 16 * 28 = 448.",
            },
            {
              type: "single",
              prompt: "A 32x32 input passes through a 5x5 convolution with stride 1 and no padding. What is the output size?",
              options: ["32x32, the same as the input", "28x28", "27x27", "30x30"],
              answer: 1,
              feedback: [
                "Keeping the size would need padding of 2 on each side.",
                "Right: 32 - 5 + 1 = 28.",
                "This subtracts the full kernel size without adding 1 back.",
                "That would be the output of a 3x3 kernel.",
              ],
              explain: "For a valid convolution with stride 1, the output size is n - k + 1.",
            },
          ],
          takeaways: [
            "Convolution slides a small shared kernel over the input; output size is floor((n + 2p - k) / s) + 1.",
            "Locality and weight sharing are an inductive bias that cuts parameters dramatically for image-like data.",
            "Convolution is shift-equivariant; invariance depends on pooling or averaging later in the network.",
          ],
        },
        {
          id: "cnn-digits",
          title: "A small CNN on the 8x8 digits",
          objectives: [
            "Implement the forward and backward pass of a convolutional layer with numpy",
            "Compare a CNN with a dense network of similar size on accuracy and robustness to shifts",
            "Explain how pooling, flattening and augmentation affect shift robustness",
          ],
          body: `This lesson trains a convolutional network you wrote yourself and puts the claims from the last lesson to a test. The network is tiny: 8 kernels of size 3x3, a ReLU, then the 6 x 6 x 8 = 288 feature-map values flattened into a dense layer with 10 outputs. It is compared with a dense MLP (64 inputs, 45 hidden units, 10 outputs) with a similar number of parameters.

## Backward through a convolution

Once the input is unrolled into windows, a convolution is a matrix product: windows \`(n, 36, 9)\` times kernels \`(9, 8)\`. So its backward pass follows the dense-layer rules from Module 2. The kernel gradient is "windows transposed times upstream gradient", summed over every position and every example. The code below writes that with \`np.einsum("npk,npf->kf", ...)\`: for each kernel weight \`k\` and filter \`f\`, sum over examples \`n\` and positions \`p\`. Weight sharing shows up exactly here: each kernel weight collects gradient from all 36 positions.

The code skips the gradient for the convolution's input, because this convolution is the first layer. To stack convolutions you also need it. Each window's gradient is \`dZ @ K.T\`, where \`K\` holds the kernels, and overlapping windows add their contributions into the pixels they share.

## The experiment

Both models are trained with mini-batch SGD with momentum for 40 epochs on a stratified 70% of the digits and tested on the rest. Each is then tested again on the same test digits shifted one pixel to the right. Finally, both are retrained with **shift augmentation**: each training image is randomly moved by -1, 0 or +1 pixel. (\`np.roll\` wraps the edge column round to the other side; the digits' borders are mostly blank, so this behaves like a shift.)

\`\`\`python
# Demonstrated (Python 3.13, numpy 2.5, scikit-learn 1.10)
import numpy as np
from sklearn.datasets import load_digits
from sklearn.model_selection import train_test_split

digits = load_digits()
imgs, y = digits.images / 16.0, digits.target
i_tr, i_te = train_test_split(np.arange(len(y)), test_size=0.3, random_state=0, stratify=y)
windows = lambda A: np.lib.stride_tricks.sliding_window_view(A, (3, 3), axis=(1, 2))  # (n, 6, 6, 3, 3)

def cnn_logits(p, A):
    P = windows(A).reshape(len(A), 36, 9)
    Z = P @ p["K"] + p["c"]                     # (n, 36, 8): 8 filters at 36 positions
    H = np.maximum(0, Z).reshape(len(A), -1)    # flatten to 288 features
    return H @ p["W"] + p["b"], (P, Z, H)

def mlp_logits(p, A):
    X = A.reshape(len(A), -1)
    Z = X @ p["W1"] + p["b1"]; H = np.maximum(0, Z)
    return H @ p["W2"] + p["b2"], (X, Z, H)

def grads(kind, p, A, Y):
    logits, (In, Z, H) = (cnn_logits if kind == "cnn" else mlp_logits)(p, A)
    logits = logits - logits.max(1, keepdims=True)
    Pr = np.exp(logits) / np.exp(logits).sum(1, keepdims=True)
    d = (Pr - Y) / len(A)
    if kind == "cnn":
        dH = (d @ p["W"].T).reshape(Z.shape) * (Z > 0)
        return {"W": H.T @ d, "b": d.sum(0), "K": np.einsum("npk,npf->kf", In, dH), "c": dH.sum((0, 1))}
    dZ = (d @ p["W2"].T) * (Z > 0)
    return {"W2": H.T @ d, "b2": d.sum(0), "W1": In.T @ dZ, "b1": dZ.sum(0)}

def train(kind, augment=False, epochs=40, seed=0):
    rng = np.random.default_rng(seed)
    if kind == "cnn":
        p = {"K": rng.normal(size=(9, 8)) * np.sqrt(2 / 9), "c": np.zeros(8),
             "W": rng.normal(size=(288, 10)) * np.sqrt(2 / 288), "b": np.zeros(10)}
    else:
        p = {"W1": rng.normal(size=(64, 45)) * np.sqrt(2 / 64), "b1": np.zeros(45),
             "W2": rng.normal(size=(45, 10)) * np.sqrt(2 / 45), "b2": np.zeros(10)}
    v = {k: np.zeros_like(a) for k, a in p.items()}
    for _ in range(epochs):
        for idx in np.array_split(rng.permutation(i_tr), len(i_tr) // 32):
            batch = imgs[idx]
            if augment:                          # random shift of -1, 0 or +1 pixel sideways
                batch = np.stack([np.roll(im, s, axis=1) for im, s in zip(batch, rng.integers(-1, 2, len(idx)))])
            g = grads(kind, p, batch, np.eye(10)[y[idx]])
            for k in p:
                v[k] = 0.9 * v[k] + g[k]
                p[k] -= 0.05 * v[k]
    return p

shifted = np.roll(imgs[i_te], 1, axis=2)        # every test digit moved one pixel right
for kind, augment in [("mlp", False), ("cnn", False), ("mlp", True), ("cnn", True)]:
    p = train(kind, augment)
    f = cnn_logits if kind == "cnn" else mlp_logits
    acc = lambda A: np.mean(f(p, A)[0].argmax(1) == y[i_te])
    n_params = sum(a.size for a in p.values())
    print(f"{kind}{' + shift augmentation' if augment else '':22s} {n_params} parameters | test accuracy {acc(imgs[i_te]):.3f} | shifted test accuracy {acc(shifted):.3f}")
\`\`\`

\`\`\`text
mlp                       3385 parameters | test accuracy 0.974 | shifted test accuracy 0.467
cnn                       2970 parameters | test accuracy 0.981 | shifted test accuracy 0.494
mlp + shift augmentation  3385 parameters | test accuracy 0.954 | shifted test accuracy 0.969
cnn + shift augmentation  2970 parameters | test accuracy 0.974 | shifted test accuracy 0.978
\`\`\`

## Reading the results

- **Unaugmented:** the CNN scores slightly higher on the normal test set (0.981 versus 0.974) with fewer parameters. With one seed and 540 test images, that gap is about 4 images, so treat it as suggestive, not proven.
- **Shifted test digits:** both models collapse, to 0.467 and 0.494. A single-pixel shift is a big change on an 8x8 grid, and here the convolution did **not** protect the CNN. The reason is the dense layer after flattening: it learned weights for each position of each feature map, so moved features land on the wrong weights. This is the equivariance-versus-invariance point from the last lesson, measured.
- **With augmentation:** both models become robust to shifts (0.969 and 0.978). The MLP pays for it with lower accuracy on unshifted digits (0.954), while the CNN keeps 0.974. The CNN's shared kernels already handle features at any position, so learning shifted variants costs it less capacity.

The lesson is more useful than "CNNs are better". Architecture choices encode assumptions, and their benefits show up only where those assumptions bite. Here, robustness came mainly from the data (augmentation), and the convolution made that robustness cheaper.

## Pooling and modern CNNs

Real CNNs stack several convolution blocks, each often followed by **pooling**: max pooling keeps the largest value in each 2x2 window, halving the resolution and adding a little shift tolerance. Many modern designs end with **global average pooling**, which averages each feature map to a single number, making the head independent of position. Deeper designs add **residual connections** (\`output = x + f(x)\`), which give gradients a direct path back through many layers, and normalisation layers between convolutions.

On a laptop CPU you can train this tiny network in seconds. The same ideas at the scale of large photo datasets need GPUs and hours or days, which Module 5 returns to when weighing costs.

## Misconception: "more accuracy on the test set means more robust"

The unaugmented CNN had the best ordinary test accuracy and still failed on shifted digits. A test set drawn from the same distribution as training cannot reveal failures under shifts the training data never contained. If you care about a kind of variation, test for it explicitly, as this experiment does.`,
          keyTerms: [
            { term: "Max pooling", definition: "Downsampling by keeping the largest value in each small window." },
            { term: "Global average pooling", definition: "Averaging each feature map to a single value, removing position information." },
            { term: "Residual connection", definition: "Adding a block's input to its output, x + f(x), to ease gradient flow." },
            { term: "Shift augmentation", definition: "Training on randomly translated copies of images so the model learns shift robustness." },
          ],
          exercise: {
            type: "code",
            language: "python",
            title: "Count parameters, then write the backward pass",
            prompt: "1. Write `conv_params(c_in, c_out, k)` for a k x k convolution with biases, and `dense_params(n_in, n_out)` with biases.\n\n2. Write `small_cnn_params()` that returns the total parameters of the lesson's CNN: one conv layer (1 input channel, 8 kernels, 3x3) on an 8x8 image with no padding, whose flattened output feeds a dense layer with 10 outputs. Compute the flattened size from the output size, not by hard-coding 288.\n\n3. Write `conv_backward(img, k, dz)` for one valid, stride-1 convolution with a bias, using lists of lists. `dz` is the upstream gradient, the same shape as the convolution's output. Return a tuple `(dk, db)`, where `dk[a][b]` is the sum over all `i, j` of `dz[i][j] * img[i+a][j+b]`, and `db` is the sum of all entries of `dz`.",
            starter: "def conv_params(c_in, c_out, k):\n    return None\n\ndef dense_params(n_in, n_out):\n    return None\n\ndef small_cnn_params():\n    return None\n\ndef conv_backward(img, k, dz):\n    # dk has the same shape as k; db is one number\n    return None\n",
            solution: "def conv_params(c_in, c_out, k):\n    return c_out * (c_in * k * k + 1)\n\ndef dense_params(n_in, n_out):\n    return n_in * n_out + n_out\n\ndef small_cnn_params():\n    side = 8 - 3 + 1\n    flat = side * side * 8\n    return conv_params(1, 8, 3) + dense_params(flat, 10)\n\ndef conv_backward(img, k, dz):\n    rows, cols = len(dz), len(dz[0])\n    dk = [[sum(dz[i][j] * img[i + a][j + b] for i in range(rows) for j in range(cols)) for b in range(len(k[0]))] for a in range(len(k))]\n    db = sum(sum(row) for row in dz)\n    return (dk, db)\n",
            tests: [
              { name: "kernel gradient sums over every position", check: "conv_backward([[1, 2, 3], [4, 5, 6], [7, 8, 9]], [[0, 0], [0, 0]], [[1, 1], [1, 1]]) == ([[12, 16], [24, 28]], 4)" },
              { name: "kernel gradient is weighted by dz", check: "conv_backward([[1, 2, 3], [4, 5, 6]], [[1, 0]], [[1, 0], [0, 2]]) == ([[11, 14]], 3)" },
              { name: "conv parameters", check: "conv_params(3, 16, 3) == 448 and conv_params(1, 8, 3) == 80" },
              { name: "dense parameters", check: "dense_params(64, 45) == 2925 and dense_params(45, 10) == 460" },
              { name: "the lesson's CNN", check: "small_cnn_params() == 2970" },
            ],
            hints: [
              "Each kernel has c_in * k * k weights plus one bias.",
              "The conv output is 6x6 with 8 channels.",
              "For conv_backward, loop over kernel positions (a, b) on the outside and output positions (i, j) on the inside. The values in k are not used, only its shape.",
            ],
          },
          check: [
            {
              type: "scenario",
              prompt: "Which change most directly targets the problem?",
              scenario: "A CNN for reading meter digits from photos is accurate on the test set, but fails when the camera is mounted a few pixels lower than during data collection. The network flattens its last feature maps into a dense layer.",
              options: [
                "Add more convolutional layers before the flatten",
                "Train with random small shifts and replace flatten with global average pooling",
                "Increase the dense layer's width",
                "Lower the learning rate and train longer",
              ],
              answer: 1,
              feedback: [
                "More convolutions stay equivariant, but the position-specific dense head is still the weak point.",
                "Right: augmentation teaches robustness to shifts, and global pooling removes position from the head.",
                "A wider dense layer is still tied to positions; it may even memorise them more.",
                "Training longer on unshifted data cannot teach robustness to shifts it never sees.",
              ],
              explain: "Shift failures come from position-specific layers and from training data without shifts; augmentation and pooling address both.",
            },
            {
              type: "single",
              prompt: "In the lesson's results, what did shift augmentation do to the MLP's accuracy on **unshifted** test digits?",
              options: [
                "It rose, because the training data was more varied",
                "It did not change, because those test digits were the same",
                "It fell a little, as capacity went to shifted digits",
                "It fell by about half, as shifted accuracy had done",
              ],
              answer: 2,
              feedback: [
                "More varied data can help, but here ordinary accuracy went down, from 0.974 to 0.954.",
                "The test digits were the same, but the trained weights were not: accuracy moved from 0.974 to 0.954.",
                "Right: it fell from 0.974 to 0.954. The MLP gained shift robustness but lost some accuracy on ordinary digits.",
                "The fall by half, to 0.467, was the unaugmented MLP on shifted digits. Ordinary accuracy stayed at 0.954 after augmentation.",
              ],
              explain: "The MLP must learn each shifted pattern separately, so augmentation costs it more capacity than the CNN.",
            },
          ],
          takeaways: [
            "A convolution is a matrix product over unrolled windows, so its backward pass uses the dense-layer rules summed over positions.",
            "In the experiment, flattening into a dense head made both models fragile to one-pixel shifts; augmentation fixed it.",
            "Test the variations you care about explicitly: ordinary test accuracy did not reveal shift fragility.",
          ],
        },
        {
          id: "sequence-models",
          title: "Sequence models: recurrence and 1D convolution",
          objectives: [
            "Write the forward pass of a simple recurrent network",
            "Explain why gradients vanish or explode through time",
            "Compare recurrent and 1D-convolutional models by receptive field and parallelism",
          ],
          body: `Text, audio, sensor readings and event logs are sequences: order matters and lengths vary. This lesson covers two ways a network can read a sequence, **recurrence** and **1D convolution**, and the problem that shaped both. The third way, **attention**, is the basis of transformers and is taught in [Large Language Models Explained](#/course/llms-explained).

## Recurrent networks

A **recurrent neural network (RNN)** reads one step at a time and carries a **hidden state** \`h\` forward:

\`h_t = tanh(x_t @ W_xh + h_(t-1) @ W_hh + b)\`

The same weights are used at every step, which is weight sharing across time, just as a convolution shares weights across space. The final hidden state (or each step's state) feeds an output layer. Training uses **backpropagation through time**: unroll the loop into a long computational graph and apply ordinary backpropagation.

## Gradients through time

To learn that something at step 1 matters at step 30, the gradient must flow back through 29 copies of the recurrent step. Each copy multiplies by \`W_hh\` and by the tanh derivative. The block measures the size of that product, the norm of \`dh_30/dh_t\`, for a 16-unit RNN with three scales of recurrent weights. It also computes the receptive field of stacked 1D convolutions, used below.

\`\`\`python
# Demonstrated (Python 3.13, numpy 2.5)
import numpy as np

def rnn_gradient_norms(scale, T=30, hidden=16, seed=0):
    """Run a tanh RNN forward, then measure how much h_T depends on each earlier h_t."""
    rng = np.random.default_rng(seed)
    W_hh = rng.normal(size=(hidden, hidden)) * scale / np.sqrt(hidden)
    W_xh = rng.normal(size=(1, hidden)) * 0.5
    x = rng.normal(size=(T, 1))
    h, hs = np.zeros(hidden), []
    for t in range(T):                      # the same weights at every step
        h = np.tanh(x[t] @ W_xh + h @ W_hh)
        hs.append(h)
    J = np.eye(hidden)                      # d h_T / d h_T
    norms = {}
    for t in range(T - 1, 0, -1):           # chain rule back through time
        J = (W_hh * (1 - hs[t] ** 2)) @ J     # one step: local Jacobian times J
        norms[T - t] = np.linalg.norm(J)
    return norms

for scale in (0.5, 1.0, 3.0):
    n = rnn_gradient_norms(scale)
    print(f"recurrent scale {scale}: ||dh_30/dh_t|| at 1, 10, 29 steps back: "
          + ", ".join(f"{n[k]:.1e}" for k in (1, 10, 29)))

# Receptive field of stacked 1D convolutions with kernel size 3
def receptive_field(dilations, k=3):
    return 1 + sum((k - 1) * d for d in dilations)
print("4 layers, no dilation:", receptive_field([1, 1, 1, 1]), "time steps")
print("4 layers, dilations 1, 2, 4, 8:", receptive_field([1, 2, 4, 8]), "time steps")
\`\`\`

\`\`\`text
recurrent scale 0.5: ||dh_30/dh_t|| at 1, 10, 29 steps back: 1.7e+00, 2.0e-03, 6.2e-09
recurrent scale 1.0: ||dh_30/dh_t|| at 1, 10, 29 steps back: 3.3e+00, 5.5e-01, 5.0e-02
recurrent scale 3.0: ||dh_30/dh_t|| at 1, 10, 29 steps back: 6.7e+00, 3.7e+01, 6.6e+01
4 layers, no dilation: 9 time steps
4 layers, dilations 1, 2, 4, 8: 31 time steps
\`\`\`

- With a recurrent scale of 0.5, the influence of a step 29 steps back has shrunk to about 6e-9: the network effectively cannot learn long-range dependencies.
- At scale 1.0 it decays more slowly (5.0e-02 at 29 steps).
- At scale 3.0 it grows instead: the gradient **explodes**. tanh saturation keeps it from growing even faster, but training would still be unstable.

This is the same compounding you met with depth in Module 3, except that an RNN is "deep" in time, and it reuses one matrix at every step, so the effect is especially strong. Two fixes became standard. **Gradient clipping** handles explosions. **Gated** architectures, the LSTM (long short-term memory) and GRU (gated recurrent unit), add learned gates that let the hidden state be copied forward almost unchanged, giving gradients a path that does not shrink at every step.

## 1D convolutions over time

A 1D convolution slides a kernel along the time axis. It has no recurrence, so every position can be computed **in parallel**, which suits modern hardware far better than a step-by-step loop. Its limitation is the **receptive field**: each output sees only a window of the input. With kernel size 3, four stacked layers see 9 time steps. **Dilated** convolutions skip inputs (dilation 2 looks at every second step, 4 at every fourth), so the same four layers with dilations 1, 2, 4 and 8 see 31 steps, as the output shows. Receptive field grows exponentially with depth at the same parameter cost.

For **causal** tasks such as forecasting, the convolution must only look at the past: pad on the left and never use future steps. Using future values is a form of leakage, and the time-split discipline from [Machine Learning Engineering](#/course/machine-learning-engineering) applies to sequence models too.

## Choosing

| | RNN / LSTM / GRU | 1D CNN (dilated) | Attention |
|---|---|---|---|
| Parallel over time | No | Yes | Yes |
| Context | In principle unlimited, in practice limited by gradients | Fixed receptive field | Whole sequence, at cost growing with length squared |
| Good fit | Streaming, small models, step-by-step updates | Signals, audio, fixed-window forecasting | Long-range language and many other tasks |

## Misconception: "an RNN remembers the whole sequence"

The hidden state is a fixed-size vector, and the measurements above show how quickly the influence of old inputs can fade. An RNN can in principle carry information indefinitely, but whether it learns to depends on gradients surviving the trip back, which is exactly what gating and careful initialisation are for.`,
          keyTerms: [
            { term: "Hidden state", definition: "The vector an RNN carries from one time step to the next." },
            { term: "Backpropagation through time", definition: "Backpropagation applied to an RNN unrolled across its time steps." },
            { term: "LSTM / GRU", definition: "Gated recurrent architectures that let information and gradients pass through many steps." },
            { term: "Dilated convolution", definition: "A convolution whose kernel taps are spaced apart, enlarging the receptive field without more parameters." },
            { term: "Causal convolution", definition: "A convolution over time that uses only current and past inputs." },
          ],
          exercise: {
            type: "code",
            language: "python",
            title: "A scalar RNN and a causal 1D convolution",
            prompt: "Write `rnn_forward(xs, w_h, w_x, b)` for a single-unit RNN: start with `h = 0.0`, and for each `x` in `xs` set `h = tanh(w_x * x + w_h * h + b)`. Return the list of hidden states. Then write `causal_conv1d(xs, kernel)`: pad the start of `xs` with `len(kernel) - 1` zeros, so the output has the same length as `xs`, and `out[t] = sum(kernel[j] * padded[t + j])`. Each output may only depend on inputs at or before t.",
            starter: "import math\n\ndef rnn_forward(xs, w_h, w_x, b):\n    return None\n\ndef causal_conv1d(xs, kernel):\n    return None\n",
            solution: "import math\n\ndef rnn_forward(xs, w_h, w_x, b):\n    h, out = 0.0, []\n    for x in xs:\n        h = math.tanh(w_x * x + w_h * h + b)\n        out.append(h)\n    return out\n\ndef causal_conv1d(xs, kernel):\n    k = len(kernel)\n    padded = [0.0] * (k - 1) + list(xs)\n    return [sum(kernel[j] * padded[t + j] for j in range(k)) for t in range(len(xs))]\n",
            tests: [
              { name: "RNN length and first step", check: "len(rnn_forward([1.0, 0.0, 0.0], 0.5, 1.0, 0.0)) == 3 and abs(rnn_forward([1.0], 0.5, 1.0, 0.0)[0] - math.tanh(1.0)) < 1e-12" },
              { name: "state carries forward and fades", check: "(lambda hs: hs[1] < hs[0] and hs[2] < hs[1] and hs[2] > 0)(rnn_forward([1.0, 0.0, 0.0], 0.5, 1.0, 0.0))" },
              { name: "causal moving sum", check: "causal_conv1d([1.0, 2.0, 3.0, 4.0], [1.0, 1.0]) == [1.0, 3.0, 5.0, 7.0]" },
              { name: "no peeking at the future", check: "causal_conv1d([0.0, 0.0, 5.0], [1.0, 1.0, 1.0])[:2] == [0.0, 0.0]" },
            ],
            hints: [
              "Use math.tanh and update h inside the loop.",
              "With kernel [k0, k1, k2], out[t] = k0*x[t-2] + k1*x[t-1] + k2*x[t], treating negative indexes as zero padding.",
            ],
          },
          check: [
            {
              type: "fill",
              prompt: "A causal 1D CNN has kernel size 3 and five layers with dilations 1, 2, 4, 8 and 16. Each output sees ____ time steps.",
              accept: ["63"],
              explain: "Receptive field = 1 + (k - 1) * sum of dilations = 1 + 2 * 31 = 63.",
            },
            {
              type: "scenario",
              prompt: "What is the most likely reason?",
              scenario: "An RNN for sensor data must detect a spike that happened about 40 steps before the end of each sequence. Validation accuracy stays at chance. Gradient norms reaching the early time steps are around 1e-10.",
              options: [
                "Vanishing gradients through time stop early steps from influencing learning",
                "The model has too many parameters for the dataset",
                "The sequences are too short to contain useful patterns",
                "The output layer needs a softmax instead of a sigmoid",
              ],
              answer: 0,
              feedback: [
                "Right: with gradients around 1e-10 at the early steps, nothing at step 40 back can shape the weights. A gated RNN or a dilated CNN can help.",
                "Too many parameters would usually show as overfitting, not chance accuracy with vanishing gradients.",
                "The signal is in the sequences; the problem is that the gradient cannot reach it.",
                "The output activation does not explain gradients vanishing across time steps.",
              ],
              explain: "Repeated multiplication through time shrinks gradients; gating or architectures with direct long-range paths address it.",
            },
          ],
          takeaways: [
            "An RNN reuses the same weights at every step and carries a fixed-size hidden state forward.",
            "Gradients through time vanish or explode; gating (LSTM, GRU) and clipping are the standard remedies.",
            "Dilated 1D convolutions process all steps in parallel and grow their receptive field exponentially with depth.",
          ],
        },
        {
          id: "embeddings-autoencoders",
          title: "Embeddings and autoencoders",
          objectives: [
            "Explain an embedding layer as a lookup that equals a one-hot matrix product",
            "Train an autoencoder and compare it with PCA",
            "Judge when learned representations help a downstream task",
          ],
          body: `Much of a network's value lies in its hidden layers: learned **representations** that make the final task easier. This lesson looks at two ways to learn representations directly, embeddings for discrete items and autoencoders for unlabelled data, and tests how useful the result is.

## Embeddings

Categorical inputs such as product IDs, words or postcodes cannot go into a network as raw integers: ID 41 is not "more" than ID 40. One-hot encoding fixes that, but with 100,000 products each input would be a vector of 100,000 numbers. An **embedding layer** stores a matrix \`E\` with one row per item and looks up the row for each input. The first line of the output below confirms that this lookup is exactly a one-hot vector times \`E\`, so an embedding is just a dense layer with a very efficient implementation, trained by backpropagation like any other weights.

Because the rows are learned for the task, items that behave similarly end up with similar vectors, which you can compare with **cosine similarity**. Word embeddings and the token embeddings in language models work this way; [Large Language Models Explained](#/course/llms-explained) covers them for text.

Embeddings can also leak information: vectors learned from user behaviour can encode sensitive traits that were never an explicit input. Treat trained embeddings as derived personal data when they are learned from people.

## Autoencoders

An **autoencoder** has two parts: an **encoder** that maps the input to a small **code** (the bottleneck), and a **decoder** that tries to reconstruct the input from the code. It is trained to minimise reconstruction error, so it needs no labels. The block trains one with a 64 to 8 to 64 shape on the digits and compares it with principal component analysis (PCA) using 8 components. It then asks whether the 8-number codes are useful features for classification.

\`\`\`python
# Demonstrated (Python 3.13, numpy 2.5, scikit-learn 1.10)
import numpy as np
from sklearn.datasets import load_digits
from sklearn.decomposition import PCA
from sklearn.linear_model import LogisticRegression
from sklearn.model_selection import train_test_split

# 1. An embedding lookup is a one-hot vector times a weight matrix
rng = np.random.default_rng(0)
E = rng.normal(size=(5, 3))                 # 5 items, 3-dimensional embeddings
one_hot = np.eye(5)[2]
print("lookup equals one-hot @ E:", bool(np.allclose(E[2], one_hot @ E)))

# 2. An autoencoder 64 -> 8 -> 64 on digits, compared with PCA using 8 components
X, y = load_digits(return_X_y=True)
X = X / 16.0
X_tr, X_te, y_tr, y_te = train_test_split(X, y, test_size=0.3, random_state=0, stratify=y)
mu = X_tr.mean(axis=0)
A_tr, A_te = X_tr - mu, X_te - mu

p = {"We": rng.normal(size=(64, 8)) * 0.1, "be": np.zeros(8),
     "Wd": rng.normal(size=(8, 64)) * 0.1, "bd": np.zeros(64)}
m = {k: np.zeros_like(v) for k, v in p.items()}
s = {k: np.zeros_like(v) for k, v in p.items()}
encode = lambda A: np.tanh(A @ p["We"] + p["be"])
for t in range(1, 3001):                    # full-batch Adam on reconstruction error
    H = encode(A_tr)
    R = H @ p["Wd"] + p["bd"]
    dR = 2 * (R - A_tr) / A_tr.size
    dH = (dR @ p["Wd"].T) * (1 - H ** 2)
    g = {"Wd": H.T @ dR, "bd": dR.sum(0), "We": A_tr.T @ dH, "be": dH.sum(0)}
    for k in p:
        m[k] = 0.9 * m[k] + 0.1 * g[k]; s[k] = 0.999 * s[k] + 0.001 * g[k] ** 2
        p[k] -= 0.01 * (m[k] / (1 - 0.9 ** t)) / (np.sqrt(s[k] / (1 - 0.999 ** t)) + 1e-8)

ae_mse = np.mean((encode(A_te) @ p["Wd"] + p["bd"] - A_te) ** 2)
pca = PCA(n_components=8).fit(A_tr)
pca_mse = np.mean((pca.inverse_transform(pca.transform(A_te)) - A_te) ** 2)
print(f"test reconstruction MSE: autoencoder {ae_mse:.5f}, PCA {pca_mse:.5f}, predicting the mean {np.mean(A_te ** 2):.4f}")

# 3. The 8-number codes as features for a classifier (labels were never used to learn them)
clf = lambda F_tr, F_te: LogisticRegression(max_iter=2000).fit(F_tr, y_tr).score(F_te, y_te)
print(f"logistic regression accuracy: raw 64 pixels {clf(A_tr, A_te):.3f}, 8-d autoencoder codes {clf(encode(A_tr), encode(A_te)):.3f}")
\`\`\`

\`\`\`text
lookup equals one-hot @ E: True
test reconstruction MSE: autoencoder 0.02451, PCA 0.02450, predicting the mean 0.0739
logistic regression accuracy: raw 64 pixels 0.970, 8-d autoencoder codes 0.878
\`\`\`

## Reading the results

- The autoencoder's test reconstruction error (0.02451) is almost identical to PCA's (0.02450), and both are a third of the error from predicting the average image (0.0739). This is no coincidence: a one-hidden-layer autoencoder with squared error is closely related to PCA. A shallow autoencoder is mostly an expensive way to do PCA. Deeper, non-linear encoders and decoders are needed to do meaningfully better, and they need more data to train well.
- Codes compressed 8 times lose information that matters for classification: logistic regression on the 8-number codes scores 0.878, against 0.970 on the raw pixels. The codes were optimised to reconstruct pixels, not to separate digits, and nothing guarantees those goals align.

## Where learned representations pay off

Representations learned without labels are most useful when you have plenty of unlabelled data and few labels: pre-train on the unlabelled data, then train a small classifier, or fine-tune, on the labelled set. That is the logic behind pre-trained image and language models. Autoencoders are also used for **anomaly detection**: an input that reconstructs badly is unlike the training data. That doubles as a warning: inputs from a different population (new writers, new devices) may be quietly mis-handled.

**Feature engineering** does not disappear with deep learning; it moves. Instead of hand-crafting features, you choose architectures, losses and training data that shape what the network learns, and you still check, as above, whether the learned features serve the task.

## Misconception: "the bottleneck code is a compressed, meaningful summary"

The code is whatever minimises reconstruction error. It may mix up properties people care about, spend capacity on details such as stroke thickness, and carry no guarantee of interpretability or fairness. Inspect and evaluate codes before treating them as meaningful.`,
          keyTerms: [
            { term: "Representation", definition: "The values of a hidden layer, viewed as features learned by the network." },
            { term: "Embedding layer", definition: "A learned lookup table mapping each discrete item to a dense vector." },
            { term: "Cosine similarity", definition: "The cosine of the angle between two vectors: their dot product divided by the product of their lengths." },
            { term: "Bottleneck", definition: "The narrow layer in an autoencoder that forces a compressed code." },
            { term: "PCA", definition: "Principal component analysis: projecting data onto the directions of greatest variance." },
          ],
          exercise: {
            type: "code",
            language: "python",
            title: "Nearest neighbours in an embedding",
            prompt: "Write `cosine(a, b)` for two lists of floats, and `nearest(embeddings, item)` where `embeddings` is a dict from name to vector. Return the name of the **other** item with the highest cosine similarity to `item`.",
            starter: "import math\n\ndef cosine(a, b):\n    return None\n\ndef nearest(embeddings, item):\n    return None\n",
            solution: "import math\n\ndef cosine(a, b):\n    dot = sum(x * y for x, y in zip(a, b))\n    return dot / (math.sqrt(sum(x * x for x in a)) * math.sqrt(sum(y * y for y in b)))\n\ndef nearest(embeddings, item):\n    target = embeddings[item]\n    others = [name for name in embeddings if name != item]\n    return max(others, key=lambda name: cosine(target, embeddings[name]))\n",
            tests: [
              { name: "identical direction", check: "abs(cosine([1.0, 2.0], [2.0, 4.0]) - 1.0) < 1e-12" },
              { name: "orthogonal", check: "abs(cosine([1.0, 0.0], [0.0, 3.0])) < 1e-12" },
              { name: "nearest ignores the item itself", check: "nearest({'tea': [1.0, 0.1], 'coffee': [0.9, 0.2], 'bike': [-0.2, 1.0]}, 'tea') == 'coffee'" },
              { name: "length does not matter", check: "nearest({'a': [1.0, 0.0], 'b': [10.0, 1.0], 'c': [0.5, 0.5]}, 'a') == 'b'" },
            ],
            hints: [
              "cosine = dot(a, b) / (|a| * |b|).",
              "Exclude the item itself before taking the maximum.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "An embedding layer for 50,000 products uses 32-dimensional vectors. How many trainable parameters does it have?",
              options: ["50,032", "1,600,000", "32", "50,000, one per product"],
              answer: 1,
              feedback: [
                "This adds the two numbers. The table has one row of 32 values per product.",
                "Right: 50,000 rows times 32 columns.",
                "32 is the size of one vector, not the whole table.",
                "That is the number of rows, each of which has 32 parameters.",
              ],
              explain: "An embedding table has one learned vector per item: 50,000 * 32 = 1,600,000 parameters.",
            },
            {
              type: "scenario",
              prompt: "What should the team conclude?",
              scenario: "A team trains an autoencoder on unlabelled sensor data and uses its 4-number codes as features for a fault classifier. The classifier does worse than one trained on the raw sensor readings.",
              options: [
                "The autoencoder has a bug and must be retrained",
                "Unsupervised codes are always worse than raw features",
                "The codes kept what helps reconstruction, not what separates faults",
                "Fault classification cannot use learned features",
              ],
              answer: 2,
              feedback: [
                "No bug is needed to explain this; the lesson's digits codes behaved the same way.",
                "Not always: with many unlabelled and few labelled examples, learned codes often help.",
                "Right: the training objective decides what the code keeps, and reconstruction is not the same goal as classification.",
                "Learned features are widely used for classification; these particular codes just were not shaped for it.",
              ],
              explain: "An autoencoder optimises reconstruction. Whether its code helps another task has to be tested, as the lesson did with logistic regression.",
            },
          ],
          takeaways: [
            "An embedding lookup equals a one-hot vector times a learned matrix; similar items end up with similar vectors.",
            "A shallow autoencoder with squared error matched PCA's reconstruction almost exactly on the digits.",
            "Codes learned for reconstruction may lose information a downstream task needs; test them before relying on them.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "single",
            prompt: "A 28x28 single-channel image passes through a 3x3 convolution with padding 1 and stride 2. What is the output's height and width?",
            options: ["28x28, unchanged", "13x13", "14x14", "26x26"],
            answer: 2,
            feedback: [
              "That would need stride 1 with padding 1.",
              "This comes from forgetting the padding: floor((28 - 3) / 2) + 1 = 13.",
              "Right: floor((28 + 2 - 3) / 2) + 1 = 14.",
              "That is a valid stride-1 convolution with no padding.",
            ],
            explain: "out = floor((n + 2p - k) / s) + 1 = floor(27 / 2) + 1 = 14.",
          },
          {
            type: "multi",
            prompt: "Which statements about the lesson's CNN experiment on shifted digits are supported by its output? Select all that apply.",
            options: [
              "Without augmentation, both models lost about half their accuracy on shifted digits",
              "Convolution alone, without augmentation, made the CNN robust to one-pixel shifts",
              "Shift augmentation raised both models' shifted accuracy above 0.96",
              "The CNN needed more parameters than the MLP to reach its accuracy",
              "Augmentation cost the MLP more ordinary accuracy than it cost the CNN",
            ],
            answers: [0, 2, 4],
            feedback: [
              "Correct: shifted accuracy fell to 0.467 for the MLP and 0.494 for the CNN.",
              "Not supported: the unaugmented CNN fell to 0.494 on shifted digits.",
              "Correct: 0.969 for the MLP and 0.978 for the CNN.",
              "The CNN had 2,970 parameters and the MLP 3,385.",
              "Correct: the MLP fell to 0.954 on ordinary digits while the CNN held 0.974.",
            ],
            explain: "Robustness came from augmentation; the convolution made that robustness cheaper in accuracy.",
          },
          {
            type: "code",
            prompt: "Complete the recurrent update of a simple RNN.",
            language: "python",
            code: "h = np.tanh(x_t @ W_xh + ____ @ W_hh + b)",
            accept: ["h", "h_prev", "h_t_minus_1"],
            explain: "The new hidden state depends on the current input and the previous hidden state, through the same weights at every step.",
          },
          {
            type: "scenario",
            prompt: "Which model is the most reasonable first choice?",
            scenario: "You need to forecast the next hour of electricity demand from the previous 48 hourly readings. You want fast training on a CPU and must not let any future value influence a prediction.",
            options: [
              "A causal, dilated 1D CNN over the last 48 readings",
              "A 2D CNN treating the readings as an image",
              "A bidirectional RNN over the whole series, later hours included",
              "An autoencoder trained to reconstruct the 48 readings",
            ],
            answer: 0,
            feedback: [
              "Right: dilations cover 48 steps cheaply, computation is parallel, and causal padding prevents leakage.",
              "The readings are one-dimensional in time; a 2D layout adds an arbitrary structure.",
              "Its backward pass carries values from after the forecast time into the prediction, which is leakage. Limited to the past 48 hours it would not leak, but it computes step by step and trains more slowly.",
              "Reconstruction is not forecasting; it does not predict the next value.",
            ],
            explain: "Causal dilated convolutions give a long receptive field, parallel computation and no leakage from the future.",
          },
          {
            type: "single",
            prompt: "A 4-layer causal 1D CNN uses kernel size 3 with dilations 1, 2, 4 and 8. How many time steps does each output see, counting the current one?",
            options: ["9 steps, the undilated figure", "31 steps", "16 steps", "13 steps"],
            answer: 1,
            feedback: [
              "9 steps is the receptive field without dilation.",
              "Right: 1 + 2 * (1 + 2 + 4 + 8) = 31.",
              "16 is the sum of 1 + 2 + 4 + 8 + 1, which leaves out the factor of k - 1.",
              "Each layer adds (k - 1) * dilation, so 2, 4, 8 and 16 steps, on top of the current one. That makes 31, not 13.",
            ],
            explain: "Receptive field = 1 + (k - 1) * sum of dilations.",
          },
          {
            type: "order",
            prompt: "Order these steps to use an autoencoder for anomaly detection on sensor data.",
            items: [
              "Train the autoencoder on normal training data only",
              "Measure reconstruction errors on held-out normal data",
              "Set an alert threshold from that error distribution",
              "Flag new readings whose reconstruction error exceeds the threshold",
            ],
            explain: "The threshold must come from held-out normal data, so that it reflects normal reconstruction error rather than training-set error.",
          },
        ],
      },
    },
    {
      id: "practice-and-limits",
      title: "Practice and limits",
      summary: "Move from numpy to PyTorch, then evaluate networks critically: shortcut learning, adversarial examples, calibration, memorisation and privacy, and the cost of deep learning compared with simpler models.",
      lessons: [
        {
          id: "pytorch-from-numpy",
          title: "From numpy to PyTorch",
          objectives: [
            "Map each part of a numpy training loop onto PyTorch tensors, autograd, modules and optimisers",
            "Write an idiomatic PyTorch training loop with correct train and eval modes",
            "Avoid the most common framework bugs",
          ],
          body: `Everything you have built by hand has a direct counterpart in a framework. PyTorch does not change what a network computes; it removes the bookkeeping. Knowing the mapping lets you read framework code critically and debug it when it misbehaves.

| Your numpy code | PyTorch |
|---|---|
| \`np.ndarray\` | \`torch.Tensor\` (can live on a GPU) |
| Hand-written backward pass | **autograd**: \`loss.backward()\` fills \`.grad\` on every leaf tensor (such as a parameter) with \`requires_grad=True\` |
| \`W1, b1, W2, b2\` | \`nn.Linear\` layers inside an \`nn.Module\` such as \`nn.Sequential\` |
| Your momentum or Adam update | \`torch.optim.SGD\`, \`Adam\`, \`AdamW\` |
| Stable softmax plus cross-entropy | \`nn.CrossEntropyLoss\`, which takes **logits** |
| Inverted dropout with a mask | \`nn.Dropout\`, active only in \`model.train()\` mode |

## Worked example

The block first checks that autograd produces exactly the gradient you would derive by hand for \`loss = sum((X @ W)**2)\`, which is \`X.T @ (2 * X @ W)\`. It then retrains a digits classifier in idiomatic PyTorch, with dropout and decoupled weight decay (AdamW).

\`\`\`python
# Demonstrated (Python 3.13, numpy 2.5, scikit-learn 1.10, torch 2.16 CPU)
import numpy as np
import torch
from torch import nn
from sklearn.datasets import load_digits
from sklearn.model_selection import train_test_split

torch.manual_seed(0)
torch.set_num_threads(1)

# 1. Autograd computes the same gradient as the hand-derived rule dW = X.T @ dZ
X = torch.randn(5, 3, dtype=torch.float64)
W = torch.randn(3, 2, dtype=torch.float64, requires_grad=True)
loss = (X @ W).pow(2).sum()
loss.backward()
manual = X.T @ (2 * (X @ W)).detach()
print("autograd matches the manual gradient:", torch.allclose(W.grad, manual))

# 2. A digits MLP like the numpy ones in Modules 3 and 4, written with torch.nn
digits = load_digits()
X_np, y_np = digits.data / 16.0, digits.target
X_tr, X_te, y_tr, y_te = train_test_split(X_np, y_np, test_size=0.3, random_state=0, stratify=y_np)
to_t = lambda a, dt: torch.tensor(a, dtype=dt)
X_tr, X_te = to_t(X_tr, torch.float32), to_t(X_te, torch.float32)
y_tr, y_te = to_t(y_tr, torch.long), to_t(y_te, torch.long)

model = nn.Sequential(nn.Linear(64, 64), nn.ReLU(), nn.Dropout(0.2), nn.Linear(64, 10))
opt = torch.optim.AdamW(model.parameters(), lr=1e-3, weight_decay=1e-2)
loss_fn = nn.CrossEntropyLoss()                      # expects logits
g = torch.Generator().manual_seed(0)

for epoch in range(30):
    model.train()
    for idx in torch.randperm(len(X_tr), generator=g).split(32):
        opt.zero_grad()
        loss = loss_fn(model(X_tr[idx]), y_tr[idx])
        loss.backward()
        opt.step()

model.eval()                                         # turns dropout off
with torch.no_grad():
    acc = (model(X_te).argmax(1) == y_te).float().mean().item()
print("parameters:", sum(p.numel() for p in model.parameters()))
print(f"test accuracy: {acc:.2f}")
\`\`\`

\`\`\`text
autograd matches the manual gradient: True
parameters: 4810
test accuracy: 0.97
\`\`\`

Exact numbers can differ slightly across PyTorch versions, operating systems and CPU types, even with the same seed, which is why this block prints rounded values. The run reaches 0.97 test accuracy with 4,810 parameters, in line with the numpy networks earlier in the course.

## The five-line loop

Every PyTorch training step has the same shape:

1. \`opt.zero_grad()\`: clear old gradients. PyTorch **accumulates** gradients in \`.grad\` by default (useful for very large batches split into pieces), so forgetting this silently adds every previous step's gradient.
2. \`logits = model(x)\`: the forward pass, recording the graph.
3. \`loss = loss_fn(logits, y)\`.
4. \`loss.backward()\`: reverse-mode differentiation through the recorded graph.
5. \`opt.step()\`: apply the update.

## Modes and gradients

\`model.train()\` and \`model.eval()\` switch layers that behave differently in training: dropout (on or off) and batch normalisation (batch statistics or running averages). Forgetting \`model.eval()\` before evaluation makes predictions random (dropout) or batch-dependent (batch norm). \`torch.no_grad()\` is separate: it stops autograd recording the graph, saving memory during evaluation. You usually want both.

## Reproducibility in a framework

\`torch.manual_seed(0)\` seeds PyTorch's default generator. Passing an explicit \`torch.Generator\` to shuffling, as in the block, keeps data order independent of other random calls. Limiting threads (\`torch.set_num_threads(1)\`) removes one source of run-to-run variation on CPU. On GPUs, some operations are non-deterministic unless you request deterministic algorithms, often at a speed cost. Record the PyTorch version with your results.

## Moving to a GPU (illustrative)

The code changes for a GPU are small, but this course does not need one, and nothing below was run here:

\`\`\`python
# Illustrative (not run): needs a machine with a CUDA GPU
device = "cuda" if torch.cuda.is_available() else "cpu"
model = model.to(device)
for x_batch, y_batch in loader:
    x_batch, y_batch = x_batch.to(device), y_batch.to(device)
    opt.zero_grad()
    loss = loss_fn(model(x_batch), y_batch)
    loss.backward()
    opt.step()
\`\`\`

Model and data must be on the same device, and moving data back and forth each step can cost more than the computation for small models. For networks the size of the ones in this course, a laptop CPU is entirely adequate.

## Misconception: "with a framework I do not need to understand gradients"

Frameworks remove arithmetic, not judgement. The bugs that remain, such as passing probabilities to \`CrossEntropyLoss\`, forgetting \`zero_grad\` or \`eval\`, or summing a loss where you meant to average it, are all gradient-flow bugs. The gradient checking and sanity checks from earlier modules still apply, and \`torch.autograd.gradcheck\` exists for exactly the check you wrote by hand.`,
          keyTerms: [
            { term: "Tensor", definition: "PyTorch's n-dimensional array, which can track gradients and live on a GPU." },
            { term: "Autograd", definition: "PyTorch's automatic reverse-mode differentiation engine." },
            { term: "nn.Module", definition: "PyTorch's base class for layers and models, which holds parameters and defines a forward pass." },
            { term: "Gradient accumulation", definition: "PyTorch's default of adding new gradients to existing .grad values until they are cleared." },
          ],
          exercise: {
            type: "order",
            title: "One PyTorch training step and evaluation",
            prompt: "Put these lines in the order they should run for one training step followed by an evaluation of the test set. Set the mode first, and clear gradients before the forward pass, as the lesson's loop does.",
            items: [
              "model.train()",
              "opt.zero_grad()",
              "loss = loss_fn(model(x_batch), y_batch)",
              "loss.backward()",
              "opt.step()",
              "model.eval()",
              "with torch.no_grad(): test_logits = model(x_test)",
            ],
            explain: "Training mode enables dropout; gradients are cleared before the forward pass and loss; backward fills gradients; step applies them. Evaluation switches to eval mode and disables graph recording.",
          },
          check: [
            {
              type: "debug",
              prompt: "This loop runs without errors, but the loss becomes unstable after a few steps and the updates keep growing. Click the line with the bug.",
              language: "python",
              code: "for x_batch, y_batch in loader:\n    opt.zero_grad\n    logits = model(x_batch)\n    loss = loss_fn(logits, y_batch)\n    loss.backward()\n    opt.step()",
              answerLine: 2,
              fix: "    opt.zero_grad()",
              explain: "Without parentheses the line only refers to the method and never calls it, so gradients are never cleared. Each backward() adds to every previous step's gradients, and the updates keep growing.",
            },
            {
              type: "single",
              prompt: "A model with dropout gives a different prediction each time you run it on the same test image. What is missing?",
              options: [
                "torch.manual_seed(0) before every prediction",
                "model.eval() before evaluating",
                "torch.no_grad() around the evaluation",
                "A softmax on the final layer",
              ],
              answer: 1,
              feedback: [
                "Seeding would make the random predictions repeatable, but they would still be noisy. Dropout should be off.",
                "Right: eval mode switches dropout off, so the network is deterministic at inference.",
                "no_grad saves memory but does not change dropout's behaviour.",
                "Softmax changes the scale of outputs, not whether they vary between runs.",
              ],
              explain: "Dropout is only active in training mode; model.eval() turns it off for inference.",
            },
          ],
          takeaways: [
            "PyTorch maps one-to-one onto your numpy code: tensors, autograd, nn.Module layers and torch.optim optimisers.",
            "Every step is zero_grad, forward, loss, backward, step; use model.eval() and torch.no_grad() for evaluation.",
            "Framework results vary slightly across versions and hardware; seed, limit threads and record versions.",
          ],
          resources: [
            { title: "Autograd mechanics (PyTorch documentation)", url: "https://pytorch.org/docs/stable/notes/autograd.html", note: "How PyTorch records operations and computes gradients" },
            { title: "Reproducibility (PyTorch documentation)", url: "https://pytorch.org/docs/stable/notes/randomness.html", note: "Sources of non-determinism and how to control them" },
          ],
        },
        {
          id: "evaluation-and-limitations",
          title: "Evaluation and limitations: shortcuts, adversarial examples and calibration",
          objectives: [
            "Detect shortcut learning by testing with a spurious feature removed or reversed",
            "Generate adversarial examples with the fast gradient sign method",
            "Measure calibration and explain why confidence is not reliability",
          ],
          body: `A high test score says a network does well on data like its test set. It says nothing about *why*, and little about what happens when the data changes. This lesson stress-tests networks in three ways that ordinary accuracy hides.

## Shortcut learning

A network learns whatever separates the classes most easily in the training data. If a meaningless feature happens to correlate with the label, such as a hospital's scanner marker or a watermark, the network may learn that instead of the real signal. This is **shortcut learning**, a form of **spurious correlation**.

The block builds a 3-versus-8 task from noisy digits. In the training data, 95% of the 8s carry a bright "stamp" in the corners, as if one class were mostly scanned on a different machine. It then tests with no stamp, and with the stamp moved to the 3s.

\`\`\`python
# Demonstrated (Python 3.13, numpy 2.5, scikit-learn 1.10)
import numpy as np
from sklearn.datasets import load_digits
from sklearn.model_selection import train_test_split
from sklearn.neural_network import MLPClassifier

X, y = load_digits(return_X_y=True)
keep = (y == 3) | (y == 8)                     # a binary task: 3 versus 8
X, y = X[keep] / 16.0, (y[keep] == 8).astype(int)
rng = np.random.default_rng(0)
X = X + rng.normal(scale=0.4, size=X.shape)    # noisy scans make the real task harder
X_tr, X_te, y_tr, y_te = train_test_split(X, y, test_size=0.5, random_state=0, stratify=y)

CORNERS = [0, 7, 56, 63]
def with_marker(A, flags):
    A = A.copy()
    A[:, CORNERS] = np.where(flags[:, None], 2.0, A[:, CORNERS])
    return A

# Training data: a bright corner "stamp" on 95% of the 8s and none of the 3s,
# as if one class were mostly scanned on a different machine.
X_tr_marked = with_marker(X_tr, (y_tr == 1) & (rng.random(len(y_tr)) < 0.95))
tests = {"no stamp": X_te, "stamp on the 3s": with_marker(X_te, y_te == 0)}

for name, X_fit in [("trained without stamp", X_tr), ("trained with stamp", X_tr_marked)]:
    net = MLPClassifier(hidden_layer_sizes=(32,), max_iter=2000, random_state=0).fit(X_fit, y_tr)
    scores = " | ".join(f"test, {k} {net.score(v, y_te):.3f}" for k, v in tests.items())
    print(f"{name:21s} train {net.score(X_fit, y_tr):.3f} | {scores}")
\`\`\`

\`\`\`text
trained without stamp train 1.000 | test, no stamp 0.877 | test, stamp on the 3s 0.816
trained with stamp    train 1.000 | test, no stamp 0.721 | test, stamp on the 3s 0.296
\`\`\`

Both models fit the training data perfectly. The model trained without the stamp scores 0.877 on clean test data. The one trained with it drops to 0.721 on clean data and to 0.296 when the stamp appears on the wrong class: it learned "stamp means 8" more than it learned digit shapes. A random test split drawn from the stamped data would have hidden this completely. The defence is evaluation design: test sets from other sources, deliberate counterfactual tests like the ones above, and checking what the model attends to.

## Adversarial examples

The **fast gradient sign method (FGSM)** asks: which tiny change to each pixel increases the loss most? The gradient of the loss with respect to the **input** answers that. FGSM moves every pixel by \`eps\` in the direction of the gradient's sign. The second block trains a small PyTorch MLP on the digits (pixels scaled 0 to 1), attacks the whole test set, and then measures calibration on clean data.

\`\`\`python
# Demonstrated (Python 3.13, numpy 2.5, scikit-learn 1.10, torch 2.16 CPU)
import torch
from torch import nn
from sklearn.datasets import load_digits
from sklearn.model_selection import train_test_split

torch.manual_seed(0)
torch.set_num_threads(1)
X, y = load_digits(return_X_y=True)
X_tr, X_te, y_tr, y_te = train_test_split(X / 16.0, y, test_size=0.3, random_state=0, stratify=y)
X_tr, X_te = torch.tensor(X_tr, dtype=torch.float32), torch.tensor(X_te, dtype=torch.float32)
y_tr, y_te = torch.tensor(y_tr), torch.tensor(y_te)

model = nn.Sequential(nn.Linear(64, 64), nn.ReLU(), nn.Linear(64, 10))
opt = torch.optim.Adam(model.parameters(), lr=1e-3)
g = torch.Generator().manual_seed(0)
for epoch in range(60):
    for idx in torch.randperm(len(X_tr), generator=g).split(32):
        opt.zero_grad()
        nn.functional.cross_entropy(model(X_tr[idx]), y_tr[idx]).backward()
        opt.step()
model.eval()

def fgsm(x, labels, eps):
    """Fast gradient sign method: one step that increases the loss, kept in [0, 1]."""
    x = x.clone().requires_grad_(True)
    nn.functional.cross_entropy(model(x), labels).backward()
    return (x + eps * x.grad.sign()).clamp(0, 1).detach()

for eps in (0.0, 0.05, 0.1, 0.2):
    x_adv = fgsm(X_te, y_te, eps) if eps else X_te
    with torch.no_grad():
        probs = model(x_adv).softmax(1)
    conf, pred = probs.max(1)
    acc = (pred == y_te).float().mean().item()
    print(f"eps {eps:<4}: accuracy {acc:.2f} | mean confidence {conf.mean().item():.2f}")

# Calibration on clean test data: bin by confidence, compare with accuracy
with torch.no_grad():
    conf, pred = model(X_te).softmax(1).max(1)
correct = (pred == y_te).float()
edges = [0.0, 0.5, 0.8, 0.9, 0.99, 1.01]
ece = 0.0
for lo, hi in zip(edges[:-1], edges[1:]):
    m = (conf >= lo) & (conf < hi)
    gap = abs(conf[m].mean().item() - correct[m].mean().item())
    ece += m.float().mean().item() * gap            # weight each bin by its share of examples
    print(f"confidence {lo:.2f}-{min(hi, 1.0):.2f}: n={int(m.sum()):3d}, mean conf {conf[m].mean().item():.2f}, accuracy {correct[m].mean().item():.2f}")
print(f"expected calibration error: {ece:.3f}")
\`\`\`

\`\`\`text
eps 0.0 : accuracy 0.98 | mean confidence 0.96
eps 0.05: accuracy 0.82 | mean confidence 0.87
eps 0.1 : accuracy 0.45 | mean confidence 0.78
eps 0.2 : accuracy 0.02 | mean confidence 0.86
confidence 0.00-0.50: n=  7, mean conf 0.43, accuracy 0.57
confidence 0.50-0.80: n= 31, mean conf 0.71, accuracy 0.84
confidence 0.80-0.90: n= 27, mean conf 0.86, accuracy 0.89
confidence 0.90-0.99: n=118, mean conf 0.97, accuracy 0.99
confidence 0.99-1.00: n=357, mean conf 1.00, accuracy 1.00
expected calibration error: 0.018
\`\`\`

With \`eps = 0.1\`, a change of a tenth of the pixel range, accuracy falls from 0.98 to 0.45; at 0.2 it is 0.02. Worse, the model stays **confident**: mean confidence is 0.86 on attacked images it gets almost entirely wrong. As with all PyTorch blocks, exact values depend on library versions and hardware.

Adversarial vulnerability is not a bug in this one model; it appears across many architectures and tasks. Defences such as adversarial training help against the attacks they train on, at extra cost, and are an active research area. If an attacker can choose inputs, treat a network's output as untrusted and design the surrounding system accordingly.

## Calibration

A model is **calibrated** if, among predictions made with confidence 0.8, about 80% are correct. The bins in the output compare mean confidence with accuracy on clean test data. Here they line up closely (the model is, if anything, slightly under-confident in the middle bins), and the **expected calibration error** (ECE), the bin-weighted average gap, is 0.018.

Two cautions. Calibration measured on in-distribution test data does not carry over to shifted or adversarial data: the same model was 0.86 confident while 2% accurate under attack. And larger, longer-trained networks are often **over**-confident; methods such as temperature scaling, fitted on a validation set, can correct that. Calibration matters whenever someone acts on the probability itself, such as setting a review threshold.

## Misconception: "a confident prediction is a reliable one"

Softmax confidence measures how far one logit is ahead of the others. It is not a measure of how familiar the input is. Out-of-distribution and adversarial inputs can receive high confidence. Reliability has to be established by evaluation on the conditions you expect, plus monitoring after deployment.`,
          keyTerms: [
            { term: "Shortcut learning", definition: "A model relying on an easy, spurious feature that correlates with the label in training data." },
            { term: "FGSM", definition: "Fast gradient sign method: perturbing an input by eps times the sign of the loss gradient with respect to the input." },
            { term: "Expected calibration error (ECE)", definition: "The weighted average gap between confidence and accuracy across confidence bins." },
            { term: "Out-of-distribution input", definition: "An input unlike the data a model was trained on." },
            { term: "Temperature scaling", definition: "Dividing logits by a constant fitted on validation data to improve calibration." },
          ],
          exercise: {
            type: "code",
            language: "python",
            title: "FGSM on a logistic model",
            prompt: "For a logistic model `p = sigmoid(sum(w[i]*x[i]) + b)` with binary cross-entropy loss, the gradient of the loss with respect to input `x[i]` is `(p - y) * w[i]`. Write `predict(x, w, b)` returning `p`, and `fgsm(x, w, b, y, eps)` returning the adversarial input `x[i] + eps * sign(grad_i)`, where `sign` is 1 for positive, -1 for negative and 0 for zero gradients.",
            starter: "import math\n\ndef predict(x, w, b):\n    return None\n\ndef fgsm(x, w, b, y, eps):\n    return None\n",
            solution: "import math\n\ndef predict(x, w, b):\n    z = sum(wi * xi for wi, xi in zip(w, x)) + b\n    return 1.0 / (1.0 + math.exp(-z))\n\ndef fgsm(x, w, b, y, eps):\n    p = predict(x, w, b)\n    out = []\n    for xi, wi in zip(x, w):\n        g = (p - y) * wi\n        s = 1.0 if g > 0 else (-1.0 if g < 0 else 0.0)\n        out.append(xi + eps * s)\n    return out\n",
            tests: [
              { name: "prediction", check: "abs(predict([1.0, 2.0], [0.5, -0.25], 0.0) - 0.5) < 1e-12" },
              { name: "moves against the true class", check: "fgsm([1.0, 1.0], [2.0, -1.0], 0.0, 1, 0.1) == [0.9, 1.1]" },
              { name: "zero weight, zero move", check: "fgsm([0.5, 0.5], [0.0, 3.0], 0.0, 0, 0.2)[0] == 0.5" },
              { name: "a small eps flips a borderline prediction", check: "predict([0.1, 0.0], [1.0, 1.0], 0.0) > 0.5 and predict(fgsm([0.1, 0.0], [1.0, 1.0], 0.0, 1, 0.1), [1.0, 1.0], 0.0) < 0.5" },
            ],
            hints: [
              "Compute p once, then for each input the gradient is (p - y) * w[i].",
              "For y = 1 and p < 1, p - y is negative, so FGSM moves each x[i] against the sign of w[i].",
            ],
          },
          check: [
            {
              type: "scenario",
              prompt: "What is the most likely explanation?",
              scenario: "A pneumonia classifier trained on chest X-rays from two hospitals scores well on a random test split. At a third hospital it performs far worse. Investigation shows that most positive cases in training came from one hospital, whose images carry a distinctive text marker in the corner.",
              options: [
                "The network learned the marker as a shortcut for the label",
                "The third hospital's patients are healthier on average",
                "The network was not trained for enough epochs",
                "X-rays cannot be classified by convolutional networks",
              ],
              answer: 0,
              feedback: [
                "Right: the marker separated the classes in training, and a random split from the same hospitals could not reveal it.",
                "A different base rate would change precision, but it would not explain a collapse tied to a marker in the training data.",
                "More training would fit the shortcut even more closely.",
                "CNNs are widely used on medical images; the problem is the data, not the architecture.",
              ],
              explain: "Spurious features correlated with labels in training produce models that fail when the correlation breaks, as the stamp experiment showed.",
            },
            {
              type: "single",
              prompt: "In the lesson's FGSM run, what happened to mean confidence when eps rose from 0.1 to 0.2?",
              options: [
                "It fell in step with accuracy",
                "It rose while accuracy collapsed",
                "It stayed at its clean-data level",
                "It dropped to the level of guessing",
              ],
              answer: 1,
              feedback: [
                "Accuracy fell from 0.45 to 0.02, but confidence did not follow it down.",
                "Right: it rose from 0.78 to 0.86, so the model became more confident in its wrong answers as the attack grew stronger.",
                "It was 0.96 on clean data, 0.78 at eps 0.1 and 0.86 at eps 0.2, so it did change.",
                "Guessing among ten digits would mean a confidence near 0.1; it was 0.86 at eps 0.2.",
              ],
              explain: "Confidence and correctness came apart: under attack, the model was highly confident and almost always wrong.",
            },
          ],
          takeaways: [
            "Test with spurious features removed or reversed: a stamped training set cut clean-test accuracy from 0.877 to 0.721.",
            "FGSM perturbations of a tenth of the pixel range more than halved accuracy while confidence stayed high.",
            "Calibration on clean data does not imply trustworthy confidence on shifted or adversarial inputs.",
          ],
        },
        {
          id: "privacy-memorisation",
          title: "Privacy: memorisation, membership inference and DP-SGD",
          objectives: [
            "Demonstrate that a network can memorise individual training records",
            "Explain membership inference and measure a simple attack",
            "Describe how DP-SGD limits any one example's influence, and what it does not guarantee",
          ],
          body: `A trained network is a summary of its training data, and sometimes not a very lossy one. If the training data includes personal information, the model itself can leak it. This lesson measures two leaks and explains the main technical defence. For data protection impact assessments, k-anonymity and differential privacy in depth, see [Privacy-Aware Learning Analytics](#/course/privacy-aware-learning-analytics).

## Membership inference

A **membership inference** attack asks: was this particular record in the training set? Knowing that someone's record was used to train, say, a model built only from patients with a condition can reveal sensitive facts about them. The simplest attack exploits overfitting: models tend to be more confident on examples they were trained on.

## Memorisation of canaries

The block trains an MLP on 300 digits (the members) and compares its confidence on them with 300 digits it never saw. It also plants **canaries**: 10 training images given a deliberately wrong "secret" label. A canary is the classic way to test memorisation, because a correct generalising model has no reason to predict a random label, so any confidence in it must come from remembering that specific record. Ten similar images that were never trained on get their own random labels as a control.

\`\`\`python
# Demonstrated (Python 3.13, numpy 2.5, scikit-learn 1.10)
import numpy as np
from sklearn.datasets import load_digits
from sklearn.metrics import roc_auc_score
from sklearn.model_selection import train_test_split
from sklearn.neural_network import MLPClassifier

X, y = load_digits(return_X_y=True)
X = X / 16.0
# Members: 300 training examples. Non-members: 300 examples the model never sees.
X_in, X_out, y_in, y_out = train_test_split(X, y, train_size=300, test_size=300, random_state=0, stratify=y)

# Canaries: 10 members and 10 non-members get a deliberately wrong "secret" label.
rng = np.random.default_rng(0)
secret_in = (y_in[:10] + rng.integers(1, 10, 10)) % 10
secret_out = (y_out[:10] + rng.integers(1, 10, 10)) % 10
y_train = y_in.copy(); y_train[:10] = secret_in

for name, alpha in [("weak regularisation", 1e-5), ("strong weight decay", 1.0)]:
    net = MLPClassifier(hidden_layer_sizes=(256,), alpha=alpha, max_iter=3000, random_state=0).fit(X_in, y_train)
    p_in = net.predict_proba(X_in)[np.arange(300), y_train]    # confidence in the training label
    p_out = net.predict_proba(X_out)[np.arange(300), y_out]
    auc = roc_auc_score(np.r_[np.ones(300), np.zeros(300)], np.r_[p_in, p_out])
    can_in = net.predict_proba(X_in[:10])[np.arange(10), secret_in].mean()
    can_out = net.predict_proba(X_out[:10])[np.arange(10), secret_out].mean()
    print(f"{name}: test acc {net.score(X_out, y_out):.3f} | true-label confidence members {p_in.mean():.3f}, "
          f"non-members {p_out.mean():.3f} | attack AUC {auc:.3f}")
    print(f"   canary label confidence: trained-on {can_in:.3f}, never seen {can_out:.3f}")
\`\`\`

\`\`\`text
weak regularisation: test acc 0.930 | true-label confidence members 0.988, non-members 0.893 | attack AUC 0.598
   canary label confidence: trained-on 0.890, never seen 0.004
strong weight decay: test acc 0.930 | true-label confidence members 0.851, non-members 0.803 | attack AUC 0.556
   canary label confidence: trained-on 0.190, never seen 0.018
\`\`\`

- **Membership signal:** with weak regularisation, mean confidence in the label each record was trained or tested with is 0.988 for members (for the 10 canaries, that is their secret label) and 0.893 for non-members. An attacker who ranks records by confidence separates members from non-members with an AUC of 0.598: better than the 0.5 of guessing, though far from perfect on this easy dataset. Strong weight decay reduces the AUC to 0.556.
- **Memorisation:** the weakly regularised model gives its 10 canaries' secret labels an average confidence of 0.890, against 0.004 for the never-seen controls. It has memorised individual records. Strong weight decay cuts this to 0.190, which is much lower but **still far above** 0.018 for the controls.

The lesson: regularisation reduces leakage but does not remove it, and average-case metrics such as AUC can look reassuring while specific, unusual records (the people most at risk) are memorised. Real attacks are much stronger than this simple confidence threshold.

## DP-SGD

**Differentially private SGD** changes training so that no single example can have much influence:

1. Compute the gradient **per example**, not per batch.
2. **Clip** each per-example gradient to a maximum norm \`C\`.
3. Sum the clipped gradients, add Gaussian **noise** scaled to \`C\`, then average.
4. Track the cumulative privacy loss (epsilon) across all steps with a **privacy accountant**.

The second block shows steps 1 to 3 on made-up per-example gradients where one example is an outlier.

\`\`\`python
# Demonstrated (Python 3.13, numpy 2.5)
import numpy as np

rng = np.random.default_rng(0)
# Per-example gradients for a batch of 8 examples and 4 parameters.
# Example 7 is unusual (an outlier, or a person unlike everyone else) and dominates.
G = rng.normal(scale=0.1, size=(8, 4))
G[7] = [3.0, -2.0, 2.5, 1.0]
norms = np.linalg.norm(G, axis=1)
print("per-example gradient norms:", np.round(norms, 2).tolist())

C, sigma = 1.0, 1.0                       # clipping bound and noise multiplier
clipped = G * np.minimum(1.0, C / norms)[:, None]
noisy_mean = (clipped.sum(axis=0) + rng.normal(scale=sigma * C, size=4)) / len(G)

plain_mean = G.mean(axis=0)
without_7 = G[:7].mean(axis=0)
print("influence of example 7 on the plain average:  ", round(float(np.linalg.norm(plain_mean - without_7)), 3))
print("max influence of any one example after clipping:", round(C / len(G), 3))
print("noisy clipped update:", np.round(noisy_mean, 3).tolist())
\`\`\`

\`\`\`text
per-example gradient norms: [0.07, 0.17, 0.16, 0.27, 0.13, 0.16, 0.15, 4.5]
influence of example 7 on the plain average:   0.567
max influence of any one example after clipping: 0.125
noisy clipped update: [0.023, 0.011, 0.085, 0.083]
\`\`\`

Without clipping, the outlier alone moves the average update by 0.567. After clipping, adding or removing any one example changes the clipped sum by at most \`C\`, so for a fixed batch size of 8 its influence on the average is at most 0.125, and the noise hides what remains. This block is a concept demonstration only: it has no accountant, so it provides **no** formal privacy guarantee. Formal guarantees need a vetted library with correct accounting, and the epsilon value must be reported and justified.

DP-SGD has real costs. Per-example gradients are slower and use more memory, and the noise usually lowers accuracy, especially for small datasets and rare groups, which are often exactly the people whose records are most exposed.

## Before any of this: collect less

The strongest privacy control is not putting the data into training. Minimise fields, remove direct identifiers, deduplicate (repeated records are memorised more readily), restrict who can query the model, and avoid releasing full probability vectors when a label will do.

## Misconception: "the model does not store the data, so it is not personal data"

The canaries show that a model can memorise a detail of an individual record, here its planted label, and reveal it to someone who queries it with that record. Stronger attacks have extracted training examples from some models. Some data protection regulators have said that a model trained on personal data cannot automatically be treated as anonymous. Record what went into training and assess the risk before releasing a model or its outputs.`,
          keyTerms: [
            { term: "Membership inference", definition: "An attack that guesses whether a specific record was used to train a model." },
            { term: "Canary", definition: "A deliberately unusual record inserted into training data to test whether a model memorises individual examples." },
            { term: "Per-example gradient clipping", definition: "Scaling each example's gradient down to a maximum norm before combining them." },
            { term: "Privacy accountant", definition: "The component of DP training that tracks the cumulative privacy loss epsilon across steps." },
          ],
          exercise: {
            type: "code",
            language: "python",
            title: "Clip per-example gradients and test a threshold attack",
            prompt: "Write `clip(g, C)` that scales the list `g` so its Euclidean norm is at most `C` (unchanged if already within the bound), and `clipped_mean(grads, C)` that clips each per-example gradient and returns their elementwise mean. Then write `attack_accuracy(member_conf, nonmember_conf, t)`: guess \"member\" when confidence is at least `t`, and return the fraction of all records guessed correctly.",
            starter: "import math\n\ndef clip(g, C):\n    return None\n\ndef clipped_mean(grads, C):\n    return None\n\ndef attack_accuracy(member_conf, nonmember_conf, t):\n    return None\n",
            solution: "import math\n\ndef clip(g, C):\n    norm = math.sqrt(sum(v * v for v in g))\n    if norm <= C:\n        return list(g)\n    return [v * C / norm for v in g]\n\ndef clipped_mean(grads, C):\n    clipped = [clip(g, C) for g in grads]\n    n = len(clipped)\n    return [sum(g[i] for g in clipped) / n for i in range(len(clipped[0]))]\n\ndef attack_accuracy(member_conf, nonmember_conf, t):\n    right = sum(c >= t for c in member_conf) + sum(c < t for c in nonmember_conf)\n    return right / (len(member_conf) + len(nonmember_conf))\n",
            tests: [
              { name: "large gradient is clipped to norm C", check: "all(abs(a - b) < 1e-12 for a, b in zip(clip([3.0, 4.0], 1.0), [0.6, 0.8]))" },
              { name: "small gradient is unchanged", check: "clip([0.3, 0.4], 1.0) == [0.3, 0.4]" },
              { name: "outlier influence is bounded", check: "all(abs(a - b) < 1e-12 for a, b in zip(clipped_mean([[0.0, 0.0], [30.0, 40.0]], 1.0), [0.3, 0.4]))" },
              { name: "attack accuracy", check: "abs(attack_accuracy([0.99, 0.95, 0.7], [0.9, 0.6, 0.5], 0.92) - 5 / 6) < 1e-12" },
            ],
            hints: [
              "Scale factor is C / norm when norm > C.",
              "Count members at or above t, plus non-members below t, then divide by the total.",
            ],
          },
          check: [
            {
              type: "scenario",
              prompt: "Which response best addresses the risk?",
              scenario: "A clinic trained a network on 2,000 patient records and wants to publish the model so researchers can query it for full probability vectors. A test with canaries shows the model gives planted wrong labels high confidence.",
              options: [
                "Publish it with strong weight decay retraining and no further checks",
                "Delay release, cut what is collected and exposed, and consider DP-SGD",
                "Publish it, because a trained model does not contain any personal data",
                "Publish only the accuracy figures from the canary test",
              ],
              answer: 1,
              feedback: [
                "Weight decay reduced canary confidence in the lesson but did not remove it; on its own it is not enough.",
                "Right: the canary result shows memorisation, so minimisation, restricted outputs and DP-SGD with proper accounting are the appropriate steps.",
                "The canary test is direct evidence that the model has memorised details of individual records.",
                "Accuracy figures do not address whether the released model leaks records.",
              ],
              explain: "Demonstrated memorisation means the model itself is a privacy risk; release decisions need mitigation and assessment.",
            },
            {
              type: "multi",
              prompt: "Which statements about the lesson's DP-SGD demonstration are accurate? Select all that apply.",
              options: [
                "Clipping bounded each example's influence on the averaged update",
                "It provides a formal differential privacy guarantee as written",
                "Noise is scaled to the clipping bound C",
                "Clipping and noise usually cost some accuracy",
                "Per-example clipping makes training faster than ordinary SGD",
              ],
              answers: [0, 2, 3],
              feedback: [
                "Correct: with C = 1 and 8 examples, one example's influence on the mean is at most 0.125.",
                "It has no privacy accountant, so it is a concept demonstration only.",
                "Correct: the noise standard deviation is sigma * C.",
                "Correct: noise and clipping distort the gradient, which typically lowers accuracy.",
                "Per-example gradients are more expensive to compute, not cheaper.",
              ],
              explain: "DP-SGD clips per-example gradients and adds calibrated noise; formal guarantees need accounting, and there is an accuracy and compute cost.",
            },
          ],
          takeaways: [
            "Networks can memorise individual records: planted canary labels got 0.890 confidence versus 0.004 for unseen controls.",
            "Regularisation reduces but does not remove membership and memorisation leakage.",
            "DP-SGD clips per-example gradients and adds noise; only proper accounting gives a formal guarantee, at a cost in accuracy.",
          ],
          resources: [
            { title: "Differential privacy (Wikipedia)", url: "https://en.wikipedia.org/wiki/Differential_privacy", note: "Definitions and the meaning of epsilon" },
          ],
        },
        {
          id: "cost-and-when-not",
          title: "Compute, cost and when not to use deep learning",
          objectives: [
            "Compare a neural network with simpler baselines on a tabular problem using cross-validation",
            "Estimate the parameter and compute cost of a model",
            "Decide when deep learning is, and is not, the right tool",
          ],
          body: `Deep learning dominates headlines, so it is easy to reach for it by default. A professional asks first whether it is the right tool. Often, especially for tables of numbers, it is not. This lesson gives you the evidence and the questions.

## A fair comparison on tabular data

The block compares three models on scikit-learn's bundled breast cancer dataset (569 rows, 30 numeric measurements): logistic regression, gradient-boosted trees and an MLP with two hidden layers of 128 units. All use the same stratified 5-fold cross-validation, and scaling is inside a pipeline so that it is fitted on training folds only.

\`\`\`python
# Demonstrated (Python 3.13, numpy 2.5, scikit-learn 1.10)
import warnings
import numpy as np
from sklearn.datasets import load_breast_cancer
from sklearn.ensemble import HistGradientBoostingClassifier
from sklearn.exceptions import ConvergenceWarning
from sklearn.linear_model import LogisticRegression
from sklearn.model_selection import StratifiedKFold, cross_val_score
from sklearn.neural_network import MLPClassifier
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler

warnings.filterwarnings("ignore", category=ConvergenceWarning)
X, y = load_breast_cancer(return_X_y=True)          # 569 rows, 30 numeric columns
print("data:", X.shape)
cv = StratifiedKFold(n_splits=5, shuffle=True, random_state=0)
models = {
    "logistic regression": make_pipeline(StandardScaler(), LogisticRegression(max_iter=1000)),
    "gradient boosting": HistGradientBoostingClassifier(random_state=0),
    "MLP 2 x 128 units": make_pipeline(StandardScaler(), MLPClassifier(hidden_layer_sizes=(128, 128), max_iter=500, random_state=0)),
}
for name, model in models.items():
    s = cross_val_score(model, X, y, cv=cv)
    print(f"{name:20s} accuracy {s.mean():.3f} +/- {s.std():.3f}")

# Parameter counts, read from models fitted on all rows
mlp = models["MLP 2 x 128 units"].fit(X, y)[-1]
lr = models["logistic regression"].fit(X, y)[-1]
count = lambda ws, bs: sum(w.size for w in ws) + sum(b.size for b in bs)
print("parameters: logistic regression", count([lr.coef_], [lr.intercept_]), "| MLP", count(mlp.coefs_, mlp.intercepts_))
\`\`\`

\`\`\`text
data: (569, 30)
logistic regression  accuracy 0.979 +/- 0.014
gradient boosting    accuracy 0.970 +/- 0.012
MLP 2 x 128 units    accuracy 0.974 +/- 0.018
parameters: logistic regression 31 | MLP 20609
\`\`\`

All three land within about one standard deviation of each other: 0.979, 0.970 and 0.974, with fold-to-fold spreads of 0.012 to 0.018. On this evidence the MLP is not better. It has 20,609 parameters against logistic regression's 31, needs scaling, a learning rate, an architecture and a seed, and its predictions are much harder to explain. The logistic regression can be read coefficient by coefficient.

This pattern is common for structured tabular data: tree ensembles and linear models are strong, cheap baselines, and networks often need much more data and tuning to beat them, if they do at all. Deep learning's advantages show up where its inductive biases fit: images, audio, text and other high-dimensional raw signals, especially with large datasets or pre-trained models to start from.

## Counting cost

Two numbers give a first estimate of cost:

- **Parameters:** a dense layer has \`inputs * outputs + outputs\`. Memory for training is several times the parameter count once you include gradients, optimiser state (Adam stores two extra values per parameter) and cached activations.
- **Compute per example:** a dense layer needs about \`2 * inputs * outputs\` floating-point operations (one multiply and one add per weight) in the forward pass, and the backward pass roughly twice that again. Multiply by examples and epochs for the training budget.

For the MLP above, about 20,350 weights (plus biases) means roughly 41,000 operations per example forward and three times that per training step. That is trivial on a laptop. Scale the same arithmetic up to models with billions of parameters and billions of training examples, and training needs specialised hardware, significant energy and money, with a matching environmental footprint. Inference costs recur for every prediction a deployed model makes.

## Questions before choosing deep learning

1. **What does a simple baseline score?** Always fit one. If a linear model or gradient boosting is within noise of the network, prefer the simpler model.
2. **How much labelled data is there?** Small tabular datasets favour simpler models. With small image or text datasets, fine-tuning a pre-trained model is usually better than training from scratch.
3. **Does the data have structure a network can exploit?** Spatial, temporal or sequential structure favours convolutions, recurrence or attention. Arbitrary columns do not.
4. **Do decisions need explaining?** Credit, hiring, medicine and public services often need reasons a person can check and contest. Post-hoc explanations of networks are approximations.
5. **What are the latency, memory and energy limits** where the model will run, such as a phone or an embedded device?
6. **Who maintains it?** Networks need monitoring for drift, periodic retraining and reproducible pipelines. The team must be able to do that.

## Misconception: "deep learning is the state of the art, so it is the best choice"

"State of the art" is defined on particular benchmarks, under particular budgets. Your problem has its own data size, constraints and stakes. The best model is the simplest one that meets the requirement, measured honestly, with its limitations written down. Sometimes that is a network. Often it is not.`,
          keyTerms: [
            { term: "Baseline", definition: "A simple model used as a reference point that a more complex model must beat." },
            { term: "FLOP", definition: "A floating-point operation, such as one multiplication or addition, used to estimate compute cost." },
            { term: "Fine-tuning", definition: "Continuing to train a pre-trained model on a smaller, task-specific dataset." },
            { term: "Optimiser state", definition: "Extra values an optimiser stores per parameter, such as Adam's two running averages." },
          ],
          exercise: {
            type: "classify",
            title: "Deep learning or a simpler model first?",
            prompt: "For each project, decide whether deep learning is a reasonable first choice, or whether a simpler model should come first.",
            categories: ["Deep learning is a reasonable first choice", "Start with a simpler model"],
            items: [
              { text: "Predicting customer churn from 25 columns of account data, 3,000 customers", category: "Start with a simpler model" },
              { text: "Transcribing speech from audio recordings for a hearing-access service", category: "Deep learning is a reasonable first choice" },
              { text: "Scoring loan applications where applicants have a right to an explanation of each decision", category: "Start with a simpler model" },
              { text: "Detecting defects in photographs from a production-line camera, with a pre-trained image model available", category: "Deep learning is a reasonable first choice" },
              { text: "Forecasting weekly sales for 12 stores from two years of history", category: "Start with a simpler model" },
              { text: "Classifying the topic of short support messages in many languages, fine-tuning a pre-trained language model", category: "Deep learning is a reasonable first choice" },
            ],
            explain: "Raw signals such as audio, images and text, especially with pre-trained models, suit deep learning. Small tabular problems, short time series and decisions that must be explained usually favour simpler, more interpretable models first.",
          },
          check: [
            {
              type: "scenario",
              prompt: "What should the team do?",
              scenario: "On a tabular fraud dataset with 4,000 rows, a gradient-boosting model scores 0.912 +/- 0.015 in 5-fold cross-validation and an MLP scores 0.918 +/- 0.021. The MLP needs a GPU job to tune and is harder to explain to investigators.",
              options: [
                "Adopt the MLP: it has the higher mean score",
                "Prefer gradient boosting: the scores are within noise",
                "Report that neither model works",
                "Average the two models' predictions",
              ],
              answer: 1,
              feedback: [
                "A 0.006 difference with spreads of 0.015 and 0.021 is not evidence that the MLP is better.",
                "Right: with no reliable difference, the cheaper and more explainable model wins.",
                "If these are ROC AUC scores, a common choice for fraud, both models rank cases well; the question is which to prefer.",
                "Ensembling adds the MLP's cost and opacity without evidence that it helps.",
              ],
              explain: "When scores are within cross-validation noise, cost, explainability and maintenance should decide. For imbalanced data such as fraud, compare a metric such as ROC AUC or average precision, not accuracy.",
            },
            {
              type: "fill",
              prompt: "A dense layer from 1,000 inputs to 500 outputs needs about ____ floating-point operations per example in the forward pass (count one multiply and one add per weight; ignore biases).",
              accept: ["1000000", "1,000,000", "1 million", "one million", "1e6"],
              explain: "2 * 1,000 * 500 = 1,000,000 operations.",
            },
          ],
          takeaways: [
            "On the bundled tabular data, logistic regression, boosting and an MLP were within noise, and the MLP had 20,609 parameters to logistic regression's 31.",
            "Estimate cost from parameters and FLOPs: examples and epochs multiply the compute, while gradients, optimiser state and cached activations add to the memory.",
            "Choose deep learning when the data's structure and size suit it, not by default.",
          ],
          resources: [
            { title: "load_breast_cancer (scikit-learn documentation)", url: "https://scikit-learn.org/stable/modules/generated/sklearn.datasets.load_breast_cancer.html", note: "The bundled tabular dataset used in this lesson's comparison" },
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "debug",
            prompt: "This evaluation code gives a slightly different test accuracy every time it runs. The model contains dropout. Click the line with the bug.",
            language: "python",
            code: "model.train()\ncorrect = 0\nwith torch.no_grad():\n    for x, y in test_loader:\n        correct += (model(x).argmax(1) == y).sum().item()\nprint(correct / len(test_set))",
            answerLine: 1,
            fix: "model.eval()",
            explain: "Training mode keeps dropout active, so predictions are random. Evaluation needs model.eval().",
          },
          {
            type: "scenario",
            prompt: "Which evaluation would best reveal the problem before deployment?",
            scenario: "A wildlife camera classifier reaches 0.97 test accuracy. Most training photos of foxes were taken at night and most photos of deer during the day.",
            options: [
              "Report accuracy separately for day and night photos of each species",
              "Retrain with a larger network",
              "Increase the test set by another random split of the same photos",
              "Measure accuracy on the training set",
            ],
            answer: 0,
            feedback: [
              "Right: night deer and day foxes test whether the model learned the animal or the lighting.",
              "A larger network may fit the shortcut even better; it does not reveal it.",
              "A bigger random split keeps the same correlation, so it hides the shortcut too.",
              "Training accuracy shows fit, not what the model relies on.",
            ],
            explain: "Shortcuts are revealed by slices where the spurious correlation is broken.",
          },
          {
            type: "multi",
            prompt: "Which findings from this module's demonstrations show that test accuracy alone was not enough? Select all that apply.",
            options: [
              "A stamped training set lowered clean-test accuracy and collapsed it when the stamp moved",
              "FGSM with eps 0.1 more than halved accuracy while confidence stayed high",
              "The AdamW model reached 0.97 test accuracy on the held-out digits",
              "Planted canary labels were recalled with high confidence",
              "Logistic regression had 31 parameters",
            ],
            answers: [0, 1, 3],
            feedback: [
              "Correct: shortcut reliance was invisible on a random split.",
              "Correct: accuracy fell from 0.98 to 0.45 at eps 0.1, with mean confidence 0.78.",
              "This is an accuracy result, not a limitation that accuracy hid.",
              "Correct: memorisation of individual records is a privacy risk that accuracy does not measure.",
              "Parameter count is a cost fact, not a hidden failure.",
            ],
            explain: "Shortcuts, adversarial fragility and memorisation all coexist with high test accuracy.",
          },
          {
            type: "code",
            prompt: "Complete the FGSM step for an input tensor `x` whose gradient has been computed.",
            language: "python",
            code: "x_adv = (x + eps * x.grad.____()).clamp(0, 1)",
            accept: ["sign"],
            explain: "FGSM moves each input by eps in the direction of the sign of the loss gradient.",
          },
          {
            type: "single",
            prompt: "Which change most directly reduces the influence any single training record can have on a DP-SGD update?",
            options: [
              "Increasing the number of epochs",
              "Lowering the clipping bound C",
              "Removing the noise and keeping the clipping",
              "Using a larger hidden layer",
            ],
            answer: 1,
            feedback: [
              "More epochs means each record is used more often, which increases total privacy loss.",
              "Right: each per-example gradient is clipped to norm C, so a smaller C caps influence more tightly.",
              "Clipping without noise bounds influence but gives no differential privacy guarantee.",
              "Model size does not bound per-example influence.",
            ],
            explain: "The clipping bound C limits each example's contribution, and the noise is scaled to it.",
          },
          {
            type: "fill",
            prompt: "Adam stores two extra values per parameter. A model with 10 million parameters therefore keeps about ____ million optimiser-state values during training.",
            accept: ["20", "twenty"],
            explain: "Two running averages per parameter: 2 * 10 million = 20 million values, on top of the parameters and their gradients.",
          },
        ],
      },
    },
  ],
  project: {
    title: "A reproducible numpy MLP for the digits, with an ablation study and a model card",
    brief: `You are preparing a small, well-documented handwritten-digit classifier for a course demonstration of how neural networks are built and evaluated. Reviewers care less about the last fraction of a percent of accuracy than about whether every claim in your write-up is backed by a reproducible run.

Build a multi-layer perceptron **from scratch in numpy** (no deep learning framework for the model itself) and train it on scikit-learn's bundled \`load_digits\` data. Use scikit-learn only for loading the data, splitting it and, if you like, for baselines. Your deliverables are:

1. A training script that runs end to end on a laptop CPU in a few minutes and produces the same numbers every time it is run with the same seed.
2. An **ablation study**: starting from your final configuration, remove or change one component at a time (for example dropout, weight decay, He initialisation, input scaling, momentum or Adam) and measure the effect over at least three seeds.
3. A **model card** that states the intended use, data, metrics with their spread, limitations (including the writer-leakage caveat from Module 1 and the shift and adversarial fragility from Modules 4 and 5) and anything you could not test.

Everything uses bundled or synthetic data. No personal data is needed or allowed.`,
    requirements: [
      "The model is implemented in numpy with a hand-written forward pass, backward pass and optimiser update",
      "A gradient check in float64 with h = 1e-5 on a small network passes with relative error below 1e-5 for every parameter array; if the failures are confined to one hidden unit (its bias and its column of weights), it is repeated with a different batch to rule out a ReLU kink",
      "Data is split once into training, validation and test sets with a recorded seed; the test set is used only for final reporting",
      "Input scaling statistics, if any, are computed from the training split only",
      "Every source of randomness is seeded, and rerunning the script reproduces the reported numbers exactly",
      "The ablation study varies one component at a time and reports the mean and standard deviation over at least three seeds",
      "The model card reports test accuracy with its spread, per-class accuracy (a confusion matrix is optional), accuracy on one-pixel-shifted test digits and under at least one FGSM eps value, and the documented limitations. State eps as a fraction of the pixel range; if you standardise inputs, apply FGSM to the 0-to-1 pixels before standardising",
    ],
    milestones: [
      {
        id: "data-and-baseline",
        title: "Data, splits and a baseline",
        description: "Load the digits, inspect them as in Module 1, create stratified training, validation and test splits with a fixed seed, and fit a logistic regression baseline.",
        checks: [
          "The script prints the split sizes and class counts, and they are identical on every run",
          "A logistic regression baseline accuracy on the validation set is recorded",
          "A written note explains why random-split accuracy is likely optimistic for new writers",
        ],
      },
      {
        id: "verified-network",
        title: "A verified network",
        description: "Implement the MLP's forward pass, softmax cross-entropy and backward pass, and confirm the gradients with a finite-difference gradient check before training.",
        checks: [
          "The gradient check prints a relative error below 1e-5 for each weight and bias array, after ruling out any ReLU kink with a different batch",
          "The initial loss is roughly log(10): about 2.3 with a small-weight output layer. With a He-initialised one it can reach about 3.3 for pixels divided by 16, or about 4 for standardised inputs. A value far above that is investigated",
          "The network reaches 100% training accuracy on 20 examples (the overfit-a-tiny-batch test)",
        ],
      },
      {
        id: "training-and-tuning",
        title: "Training and tuning",
        description: "Train with mini-batches using momentum or Adam, choose initialisation and regularisation, and select hyperparameters and the stopping epoch on the validation set only.",
        checks: [
          "Training and validation loss curves are saved or printed for the final configuration",
          "Early stopping or a fixed epoch count is chosen from validation results, not test results",
          "The final configuration is written down with every hyperparameter",
        ],
      },
      {
        id: "ablation",
        title: "Ablation study",
        description: "Remove or change one component at a time from the final configuration and repeat each variant over at least three seeds.",
        checks: [
          "A table lists each variant with mean and standard deviation of validation accuracy or loss",
          "Each conclusion in the write-up states whether the difference exceeds the seed-to-seed spread",
        ],
      },
      {
        id: "model-card",
        title: "Evaluation and model card",
        description: "After all choices are final, evaluate the final configuration on the test set once per seed, test it on shifted digits and with a simple FGSM perturbation, and write the model card.",
        checks: [
          "The model card reports test accuracy with its spread across seeds and per-class accuracy",
          "Shifted-digit accuracy and accuracy under at least one FGSM eps value are reported, with eps given as a fraction of the pixel range",
          "Limitations, intended use, out-of-scope uses and untested conditions are stated plainly",
        ],
      },
    ],
    testCases: [
      {
        name: "Reproducible run",
        steps: "Run the training script twice from a fresh start with the same seed.",
        expected: "Every printed number, including final test accuracy, is identical across the two runs.",
      },
      {
        name: "Gradient check",
        steps: "Run the gradient-check function on a network with at most a few hundred parameters, in float64 with h = 1e-5, with dropout disabled. If the failures are confined to one hidden unit, repeat with a different batch.",
        expected: "Every parameter array reports a relative error below 1e-5; failures confined to one unit that disappear on a different batch are a ReLU kink, not a bug. Deliberately removing the ReLU mask makes the first layer's error large.",
      },
      {
        name: "No test leakage",
        steps: "Search the code for every use of the test split.",
        expected: "The test split is used only in the final evaluation, after all choices were made on the validation split.",
      },
      {
        name: "Ablation reflects noise",
        steps: "Pick one ablation row and rerun it with three new seeds.",
        expected: "The variant's conclusion stays the same: a difference reported as real keeps its direction and still exceeds the seed-to-seed spread, and one reported as noise stays small. Individual new runs may fall outside a spread estimated from three seeds. If the conclusion changes, pool all six runs and update the table and the write-up.",
      },
    ],
    rubric: [
      {
        criterion: "Correct implementation",
        levels: {
          excellent: "Forward, backward and update are vectorised and correct, confirmed by a gradient check per parameter array and a tiny-batch overfit test.",
          proficient: "The network trains correctly and a gradient check passes, but some checks are missing or not reported per parameter.",
          developing: "Gradients are unchecked or the backward pass contains errors that training hides.",
        },
      },
      {
        criterion: "Experimental rigour",
        levels: {
          excellent: "Splits, seeds and hyperparameters are recorded; tuning uses validation data only; ablations use several seeds and conclusions respect the noise.",
          proficient: "Runs are reproducible and validation data is used for tuning, but ablations use few seeds or overstate small differences.",
          developing: "Results cannot be reproduced, the test set influenced choices, or single-run differences are reported as findings.",
        },
      },
      {
        criterion: "Honest evaluation and limitations",
        levels: {
          excellent: "The model card reports spread, per-class and shifted-digit results, adversarial fragility, writer leakage and untested conditions, with no claims beyond the evidence.",
          proficient: "The model card reports every required result, but one of the shift, adversarial or leakage limitations is only named, with no explanation of what it means for use.",
          developing: "The write-up reports a single accuracy number and few or no limitations.",
        },
      },
      {
        criterion: "Communication",
        levels: {
          excellent: "Code is readable and organised, and the write-up lets a reviewer rerun and check every number in it.",
          proficient: "Code and write-up are clear, with minor gaps in how to reproduce some numbers.",
          developing: "A reviewer would struggle to run the code or match numbers to runs.",
        },
      },
    ],
    estimatedMinutes: 480,
    stretch: [
      "Add a numpy convolutional layer, as in Module 4, and compare it with the MLP under the same ablation protocol",
      "Add shift augmentation and measure its effect on ordinary and shifted test accuracy over several seeds",
      "Measure calibration with reliability bins and try temperature scaling fitted on the validation set",
      "Plant canary labels and report how strongly your final model memorises them, with and without weight decay",
    ],
  },
  final: {
    passMark: 0.7,
    questions: [
      {
        type: "single",
        prompt: "A batch `X` of shape `(100, 20)` passes through a layer with `W` of shape `(20, 50)` and `b` of length 50, then ReLU, then a layer with `W2` of shape `(50, 3)`. What is the shape of the final output?",
        options: ["(100, 3)", "(3, 100)", "(100, 50)", "(20, 3)"],
        answer: 0,
        feedback: [
          "Right: (100, 20) to (100, 50) to (100, 3), one row of three logits per example.",
          "That is the transposed layout; with rows as examples, the batch dimension stays first.",
          "That is the hidden layer's shape, before the second layer.",
          "The batch dimension of 100 is preserved through every layer.",
        ],
        explain: "Each dense layer maps (n, d) to (n, k); the batch dimension never changes.",
      },
      {
        type: "scenario",
        prompt: "Which fix addresses the cause?",
        scenario: "A custom numpy classifier computes `loss = -np.log(probs[range(n), y]).mean()` after a naive softmax. Late in training, a few examples produce `inf` loss and the run then fills with `nan`.",
        options: [
          "Lower the learning rate for the last few epochs",
          "Compute the loss from logits with the log-sum-exp trick",
          "Add a ReLU before the softmax",
          "Clip the labels to the range 0 to 1",
        ],
        answer: 1,
        feedback: [
          "A lower rate may delay the problem, but very confident wrong predictions can still underflow a probability to 0.",
          "Right: working with logits avoids log(0) and the overflow in exp, which is the actual cause.",
          "ReLU would remove negative logits but not the overflow or the underflow.",
          "The labels are class indexes; clipping them would corrupt the targets.",
        ],
        explain: "A probability that underflows to 0 gives log(0) = -inf. The log-sum-exp form computes log-probabilities directly and stays finite.",
      },
      {
        type: "debug",
        prompt: "This backward pass for a dense layer `Z = X @ W + b` has a bug. Click the faulty line.",
        language: "python",
        code: "dW = X.T @ dZ\ndb = dZ.sum(axis=1)\ndX = dZ @ W.T",
        answerLine: 2,
        fix: "db = dZ.sum(axis=0)",
        explain: "The bias is broadcast across examples (rows), so its gradient sums over axis 0, giving one value per unit.",
      },
      {
        type: "fill",
        prompt: "In gradient checking, the central-difference estimate of dL/dθ is (L(θ + h) - L(θ - h)) divided by ____.",
        accept: ["2h", "2*h", "2 * h", "(2h)", "(2*h)"],
        explain: "The two evaluation points are 2h apart, so the slope estimate divides by 2h.",
      },
      {
        type: "multi",
        prompt: "Plain gradient descent on an ill-conditioned loss is slow. Which changes address that specific problem? Select all that apply.",
        options: [
          "Standardise the input features on the training data",
          "Use momentum so consistent directions build up speed",
          "Use Adam so each parameter's step is scaled by its gradient history",
          "Initialise every weight in each layer to the same small value",
          "Replace the loss with accuracy",
        ],
        answers: [0, 1, 2],
        feedback: [
          "Correct: unscaled features are a common cause of ill-conditioning, and scaling allowed a far larger stable learning rate in Module 3.",
          "Correct: momentum accelerates along the flat directions and damps oscillation along steep ones.",
          "Correct: per-parameter scaling evens out step sizes across directions.",
          "Identical weights break learning through symmetry; they do not help conditioning.",
          "Accuracy has zero gradient almost everywhere, so it gives gradient descent nothing to follow.",
        ],
        explain: "Ill-conditioning is helped by better input scaling and by optimisers that adapt to directions of different curvature.",
      },
      {
        type: "scenario",
        prompt: "What is the best next step?",
        scenario: "A 15-layer ReLU network with weights drawn from a normal distribution with standard deviation 0.01 does not learn at all: loss stays at log(10) for every epoch. Activations in the last hidden layer are all close to zero.",
        options: [
          "Add dropout to reduce overfitting",
          "Train for many more epochs",
          "Re-initialise with He initialisation, sqrt(2 / fan_in)",
          "Switch every activation to sigmoid",
        ],
        answer: 2,
        feedback: [
          "The network is not fitting anything yet; dropout would make that worse.",
          "With activations and gradients this small, more epochs change almost nothing.",
          "Right: a fixed std of 0.01 shrinks the signal at every layer; He scaling keeps it stable through ReLU layers.",
          "Sigmoid would add vanishing gradients on top of the scale problem.",
        ],
        explain: "In Module 3, ReLU layers with std 0.01 collapsed activations to about 1e-11 after 10 layers, while He initialisation kept them healthy.",
      },
      {
        type: "single",
        prompt: "Validation loss is lowest at epoch 40 and rises afterwards, while training loss keeps falling. Training ran to epoch 100. Which weights should you report?",
        options: [
          "The weights from epoch 100, the most trained",
          "The weights from epoch 40, chosen on validation loss",
          "An average of the weights from all 100 epochs",
          "The weights with the lowest training loss",
        ],
        answer: 1,
        feedback: [
          "By epoch 100 the network has overfitted; validation loss is worse than at epoch 40.",
          "Right: early stopping keeps the checkpoint with the best validation loss.",
          "Averaging includes badly trained early epochs and overfitted late ones; it is not the standard early-stopping rule.",
          "The lowest training loss is at the most overfitted point.",
        ],
        explain: "Early stopping uses validation loss to pick the checkpoint, here epoch 40.",
      },
      {
        type: "code",
        prompt: "Complete inverted dropout for a training step, where `keep` is the probability of keeping a unit.",
        language: "python",
        code: "mask = (rng.random(H.shape) < keep) / ____\nH = H * mask",
        accept: ["keep"],
        explain: "Dividing surviving units by keep preserves the expected activation, so inference needs no rescaling.",
      },
      {
        type: "fill",
        prompt: "A 3x3 kernel slides over a 12x12 image with stride 1 and no padding. In the backward pass, each kernel weight sums gradient contributions from ____ output positions per image.",
        accept: ["100", "one hundred"],
        explain: "The output is (12 - 3 + 1) by (12 - 3 + 1), or 10x10. The same weight is used at all 100 positions, so its gradient is a sum over all of them.",
      },
      {
        type: "scenario",
        prompt: "What does this result most likely show?",
        scenario: "A CNN that flattens its feature maps into a dense layer scores 0.98 on test digits but 0.49 when every test digit is shifted by one pixel. Retraining with random one-pixel shifts restores shifted accuracy to about the unshifted level.",
        options: [
          "The convolution layers have a bug in their backward pass",
          "Convolutions are equivariant, but the dense head was position-specific",
          "The test set is too small to measure accuracy",
          "One-pixel shifts change the digit's correct label",
        ],
        answer: 1,
        feedback: [
          "A backward-pass bug would hurt ordinary accuracy too, and augmentation would not fix it.",
          "Right: features moved with the input, but the dense layer expected them in fixed positions until augmentation taught it otherwise.",
          "The gap from 0.98 to 0.49 is far too large to be sampling noise.",
          "A one-pixel shift leaves a digit's identity unchanged.",
        ],
        explain: "This mirrors Module 4: flattening into a dense head removes shift tolerance, and augmentation restores it.",
      },
      {
        type: "order",
        prompt: "Order these steps for an honest comparison of a network with simpler models on a tabular dataset.",
        items: [
          "Fix the folds and seeds, and put scaling inside a pipeline fitted on training folds only",
          "Fit a linear model and a tree ensemble as baselines",
          "Fit the network with the same folds",
          "Compare means and spreads, then weigh cost and explainability",
        ],
        explain: "Identical folds and leakage-free preprocessing make scores comparable; differences within the spread are then settled by cost and explainability.",
      },
      {
        type: "multi",
        prompt: "A team will release a model trained on patient records. Which steps reduce the risk of leaking individual records? Select all that apply.",
        options: [
          "Train with DP-SGD and report epsilon from a proper privacy accountant",
          "Expose only predicted labels instead of full probability vectors",
          "Remove direct identifiers and duplicate records before training",
          "Train for more epochs to push test accuracy as high as possible",
          "Publish the full training data alongside the model for any outside audit",
        ],
        answers: [0, 1, 2],
        feedback: [
          "Correct: DP-SGD bounds each record's influence, and accounting makes the guarantee explicit.",
          "Correct: confidence scores are what simple membership attacks exploit.",
          "Correct: minimisation and deduplication reduce what can be memorised.",
          "Longer training tends to increase memorisation and the member versus non-member confidence gap.",
          "Publishing patient records is itself a serious privacy breach.",
        ],
        explain: "Minimise and deduplicate data, restrict outputs, and use formal DP training where the risk justifies it.",
      },
      {
        type: "short",
        prompt: "In two or three sentences, explain why a model card for a network trained on scikit-learn's bundled digits should not claim its random-split test accuracy as the expected accuracy for new users' handwriting.",
        modelAnswer: "The bundled digits come from a small number of writers (the documentation says the set is the UCI test set, written by 13 people) and there is no writer column, so a random split puts the same writers in training and test. The model can exploit individual writing styles, so random-split accuracy measures within-writer generalisation and is likely optimistic for new writers. The card should state this caveat rather than claim a number it cannot support.",
        keyPoints: [
          "The data comes from a small number of writers and has no writer identifier",
          "Random splits put the same writers in training and test, so styles leak across the split",
          "Reported accuracy is therefore likely optimistic for new writers, and the card should say so",
        ],
      },
    ],
  },
};
