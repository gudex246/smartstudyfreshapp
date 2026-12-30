import { ExamQuestion } from '../types';

/**
 * Haramaya University - College of Natural and Computational Sciences / HULMS
 * Mathematics for Natural Sciences (Math 1011) - Final Examination (February 24, 2025 / 2017 E.C.)
 * Complete 40-Question Examination (50.0 points exact: 10 True/False × 2 pts + 30 MC × 1 pt)
 * with Official HULMS Answer Keys, Hints, and Step-by-Step Explanations (English Only).
 */
export const MATH_2017_FINAL_QUESTIONS: ExamQuestion[] = [
  // =========================================================================
  // Question 1
  // =========================================================================
  {
    id: 'math-2017-final-q1',
    courseId: 'math-1011',
    courseCode: 'Math 1011',
    year: '2017 Final',
    examType: 'final',
    questionType: 'true_false',
    difficulty: 'easy',
    topic: 'Trigonometric Functions: Monotonicity of Sine',
    points: 2,
    question: 'The function y = sin θ increases from −1 to 0 when θ increases from −3π/2 to −π.',
    options: ['True', 'False'],
    correctAnswer: 1,
    hint: 'Evaluate sin(−3π/2) and sin(−π) using periodicity of 2π.',
    explanation: 'Add 2π to both endpoints to place them in [0, 2π]:\n• sin(−3π/2) = sin(−3π/2 + 2π) = sin(π/2) = +1.\n• sin(−π) = sin(π) = 0.\n\nAs θ increases from −3π/2 to −π (Quadrant II), y = sin θ **decreases** from +1 to 0, rather than increasing from −1 to 0.\n\nCorrect Answer: Option B (False).'
  },

  // =========================================================================
  // Question 2
  // =========================================================================
  {
    id: 'math-2017-final-q2',
    courseId: 'math-1011',
    courseCode: 'Math 1011',
    year: '2017 Final',
    examType: 'final',
    questionType: 'multiple_choice',
    difficulty: 'medium',
    topic: 'Composite Functions: Simplifying and Rationalizing',
    points: 1,
    question: 'If f(x) = (x + 2) / √(x + 2) and g(x) = 1/x − 2, then f(g(x)) is equal to:',
    options: [
      '√x / x',
      '√x + 2',
      '√x − 2',
      '√x'
    ],
    correctAnswer: 0,
    hint: 'First simplify f(x) = √(x + 2) for x > −2, then substitute g(x) = 1/x − 2 and rationalize.',
    explanation: '1. Simplify f(x) (for x + 2 > 0):\n   f(x) = (x + 2) / √(x + 2) = √(x + 2).\n\n2. Compose f with g(x) = 1/x − 2 (requiring x > 0):\n   f(g(x)) = √((1/x − 2) + 2) = √(1/x) = 1 / √x.\n\n3. Rationalize the denominator:\n   1 / √x = √x / x.\n\nCorrect Answer: Option A (√x / x).'
  },

  // =========================================================================
  // Question 3
  // =========================================================================
  {
    id: 'math-2017-final-q3',
    courseId: 'math-1011',
    courseCode: 'Math 1011',
    year: '2017 Final',
    examType: 'final',
    questionType: 'multiple_choice',
    difficulty: 'medium',
    topic: 'Functions: Domain of Radical-Rational Functions',
    points: 1,
    question: 'What is the domain of the function f(x) = √(x / (1 − x))?',
    options: [
      '(−∞, −1)',
      '[0, 1)',
      '[0, ∞)',
      '(−∞, 1) ∪ [0, ∞)'
    ],
    correctAnswer: 1,
    hint: 'Solve the sign inequality x / (1 − x) ≥ 0 and exclude the denominator zero x = 1.',
    explanation: 'We require the radicand to be non-negative and the denominator to be nonzero:\nx / (1 − x) ≥ 0  and  x ≠ 1.\n\nCritical points: x = 0 (included) and x = 1 (excluded).\nTest each interval:\n• For x < 0: (−) / (+) = (−)  [invalid]\n• For 0 ≤ x < 1: (+) / (+) = (+)  [valid]\n• For x > 1: (+) / (−) = (−)  [invalid]\n\nTherefore, the domain is [0, 1).\n\nCorrect Answer: Option B ([0, 1)).'
  },

  // =========================================================================
  // Question 4
  // =========================================================================
  {
    id: 'math-2017-final-q4',
    courseId: 'math-1011',
    courseCode: 'Math 1011',
    year: '2017 Final',
    examType: 'final',
    questionType: 'multiple_choice',
    difficulty: 'easy',
    topic: 'Polynomial Functions: Identification',
    points: 1,
    question: 'Which one of the following is NOT a polynomial function?',
    options: [
      'h(x) = (x⁴ + 2x + 1) / 2',
      'g(x) = 2x + 1',
      'k(x) = π² + 4',
      'f(x) = (x + 1) / (x + 1)'
    ],
    correctAnswer: 3,
    hint: 'A polynomial function must have domain ℝ (all real numbers) and contain no variable in the denominator.',
    explanation: 'Check each function:\n• A: h(x) = ½x⁴ + x + ½ — polynomial of degree 4.\n• B: g(x) = 2x + 1 — polynomial of degree 1.\n• C: k(x) = π² + 4 — constant polynomial (degree 0).\n• D: f(x) = (x + 1) / (x + 1) — a **rational** function that is undefined at x = −1 (its domain is ℝ \\ {−1}, not ℝ), so it is NOT a polynomial function.\n\nCorrect Answer: Option D.'
  },

  // =========================================================================
  // Question 5
  // =========================================================================
  {
    id: 'math-2017-final-q5',
    courseId: 'math-1011',
    courseCode: 'Math 1011',
    year: '2017 Final',
    examType: 'final',
    questionType: 'true_false',
    difficulty: 'easy',
    topic: 'Hyperbolic Functions: Symmetry of cosh(x)',
    points: 2,
    question: 'The graph of the hyperbolic cosine function is symmetric about the origin.',
    options: ['True', 'False'],
    correctAnswer: 1,
    hint: 'Test whether cosh(−x) equals cosh(x) (even / y-axis symmetry) or −cosh(x) (odd / origin symmetry).',
    explanation: 'Evaluate cosh(−x):\ncosh(−x) = (e⁻ˣ + eˣ) / 2 = cosh(x).\n\nThus cosh(x) is an **even** function, so its graph is symmetric about the **y-axis**, NOT about the origin. (By contrast, sinh(x) is odd and symmetric about the origin.)\n\nCorrect Answer: Option B (False).'
  },

  // =========================================================================
  // Question 6
  // =========================================================================
  {
    id: 'math-2017-final-q6',
    courseId: 'math-1011',
    courseCode: 'Math 1011',
    year: '2017 Final',
    examType: 'final',
    questionType: 'multiple_choice',
    difficulty: 'medium',
    topic: 'Polynomial Functions: Factor Theorem',
    points: 1,
    question: 'The values of a and b so that P(x) = x⁴ + 3x² + ax + b is divisible by x² − 1 are equal to:',
    options: [
      'a = −2 and b = −2',
      'a = 0 and b = −4',
      'a = 2 and b = 2',
      'a = −4 and b = 0'
    ],
    correctAnswer: 1,
    hint: 'Since x² − 1 = (x − 1)(x + 1), divisibility requires both P(1) = 0 and P(−1) = 0.',
    explanation: 'By the Factor Theorem, P(x) is divisible by (x − 1)(x + 1) iff P(1) = 0 and P(−1) = 0:\n• P(1) = 1 + 3 + a + b = 0  ⇒  a + b = −4   (Eq. 1)\n• P(−1) = 1 + 3 − a + b = 0  ⇒  −a + b = −4   (Eq. 2)\n\nAdd Eq. 1 and Eq. 2: 2b = −8 ⇒ b = −4.\nSubstitute back into Eq. 1: a − 4 = −4 ⇒ a = 0.\n\nCorrect Answer: Option B (a = 0 and b = −4).'
  },

  // =========================================================================
  // Question 7
  // =========================================================================
  {
    id: 'math-2017-final-q7',
    courseId: 'math-1011',
    courseCode: 'Math 1011',
    year: '2017 Final',
    examType: 'final',
    questionType: 'multiple_choice',
    difficulty: 'easy',
    topic: 'Logarithms: Condensing Logarithmic Expressions',
    points: 1,
    question: 'The simplified form of the expression 4 log a − (1/2) log b + log c is:',
    options: [
      'log((a⁴√b) / c)',
      'log((8ac) / b)',
      'log((a⁴c) / √b)',
      'log((4ac) / √b)'
    ],
    correctAnswer: 2,
    hint: 'Use the power rule k log x = log(x^k), then combine sums as products and differences as quotients.',
    explanation: 'Apply the laws of logarithms:\n4 log a − (1/2) log b + log c\n= log(a⁴) − log(b^(1/2)) + log(c)\n= log(a⁴ · c / √b).\n\nCorrect Answer: Option C.'
  },

  // =========================================================================
  // Question 8
  // =========================================================================
  {
    id: 'math-2017-final-q8',
    courseId: 'math-1011',
    courseCode: 'Math 1011',
    year: '2017 Final',
    examType: 'final',
    questionType: 'multiple_choice',
    difficulty: 'easy',
    topic: 'Composite Functions: Domain from Ordered Pairs',
    points: 1,
    question: 'Let f and g be two functions given by f = {(0, 2), (2, 5), (4, 1), (5, 3), (7, 0)} and g = {(−1, 2), (1, 5), (2, 7), (3, 1), (5, 0)}. Then the domain of f ∘ g is:',
    options: [
      '{−1, 1, 2, 5}',
      '{−1, 1, 2, 3, 5}',
      '{0, 2, 3, 5}',
      '{0, 2, 4, 5}'
    ],
    correctAnswer: 0,
    hint: 'Include each input x of g whose output g(x) appears as an input (first coordinate) in f.',
    explanation: 'Dom(f) = {0, 2, 4, 5, 7}. Check every pair (x, g(x)) in g:\n• x = −1: g(−1) = 2 ∈ Dom(f) ✓\n• x = 1:  g(1) = 5 ∈ Dom(f) ✓\n• x = 2:  g(2) = 7 ∈ Dom(f) ✓\n• x = 3:  g(3) = 1 ∉ Dom(f) ✗\n• x = 5:  g(5) = 0 ∈ Dom(f) ✓\n\nTherefore Dom(f ∘ g) = {−1, 1, 2, 5}.\n\nCorrect Answer: Option A ({−1, 1, 2, 5}).'
  },

  // =========================================================================
  // Question 9
  // =========================================================================
  {
    id: 'math-2017-final-q9',
    courseId: 'math-1011',
    courseCode: 'Math 1011',
    year: '2017 Final',
    examType: 'final',
    questionType: 'true_false',
    difficulty: 'easy',
    topic: 'Inverse Functions: Injectivity Criterion',
    points: 2,
    question: 'If a function is not one-to-one on its domain, then it does not have an inverse function.',
    options: ['False', 'True'],
    correctAnswer: 1,
    hint: 'If f(x₁) = f(x₂) for x₁ ≠ x₂, reversing the ordered pairs would assign one input to two outputs.',
    explanation: 'A function f has an inverse function f⁻¹ if and only if f is one-to-one (injective) on its domain. If f is not one-to-one, then some y corresponds to two distinct inputs x₁ ≠ x₂, so the inverse relation fails the vertical-line test and is not a function.\n\nCorrect Answer: Option B (True).'
  },

  // =========================================================================
  // Question 10
  // =========================================================================
  {
    id: 'math-2017-final-q10',
    courseId: 'math-1011',
    courseCode: 'Math 1011',
    year: '2017 Final',
    examType: 'final',
    questionType: 'multiple_choice',
    difficulty: 'easy',
    topic: 'Analytic Geometry: Circle Tangent to the y-Axis',
    points: 1,
    question: 'The equation of a circle tangent to the y-axis and having center at (1, 1) is:',
    options: [
      'x² + y² + 2x + 4y + 4 = 0',
      'x² + y² − 2x − 2y + 1 = 0',
      'x² + y² − 2x − 4y + 1 = 0',
      'x² + y² + 2x − 2y + 1 = 0'
    ],
    correctAnswer: 1,
    hint: 'The distance from center (1, 1) to the y-axis (x = 0) gives the radius r = |1| = 1.',
    explanation: 'Since the circle is tangent to the y-axis, its radius equals the horizontal distance from center (1, 1) to x = 0: r = 1.\nWrite the standard equation and expand:\n(x − 1)² + (y − 1)² = 1²\n(x² − 2x + 1) + (y² − 2y + 1) = 1\nx² + y² − 2x − 2y + 1 = 0.\n\nCorrect Answer: Option B.'
  },

  // =========================================================================
  // Question 11
  // =========================================================================
  {
    id: 'math-2017-final-q11',
    courseId: 'math-1011',
    courseCode: 'Math 1011',
    year: '2017 Final',
    examType: 'final',
    questionType: 'true_false',
    difficulty: 'easy',
    topic: 'Inverse Functions: Monotonicity',
    points: 2,
    question: 'The inverse function of an increasing function is also increasing.',
    options: ['False', 'True'],
    correctAnswer: 1,
    hint: 'Suppose y₁ < y₂ with y₁ = f(x₁), y₂ = f(x₂). Since f is strictly increasing, how do x₁ and x₂ compare?',
    explanation: 'If f is strictly increasing, then x₁ < x₂ ⇔ f(x₁) < f(x₂). Setting y₁ = f(x₁) and y₂ = f(x₂), whenever y₁ < y₂ we must have f⁻¹(y₁) = x₁ < x₂ = f⁻¹(y₂). Geometrically, reflecting an increasing curve across y = x produces another increasing curve.\n\nCorrect Answer: Option B (True).'
  },

  // =========================================================================
  // Question 12
  // =========================================================================
  {
    id: 'math-2017-final-q12',
    courseId: 'math-1011',
    courseCode: 'Math 1011',
    year: '2017 Final',
    examType: 'final',
    questionType: 'multiple_choice',
    difficulty: 'medium',
    topic: 'Rational Functions: Holes, Asymptotes & Intercepts',
    points: 1,
    question: 'Which one of the following is necessarily true about the graph of the function f(x) = (x³ − 3x² + 2x) / (x³ − 4x)?',
    options: [
      'The graph of f has a hole only at x = 2.',
      'The graph of f intersects its horizontal asymptote.',
      'The vertical asymptotes of the graph are x = 0, x = −2, and x = 2.',
      'The graph of f crosses the x-axis only at x = 1.'
    ],
    correctAnswer: 3,
    hint: 'Factor numerator and denominator completely and cancel common factors.',
    explanation: 'Factor completely:\nf(x) = [x(x − 1)(x − 2)] / [x(x − 2)(x + 2)].\nFor x ≠ 0 and x ≠ 2, this simplifies to f(x) = (x − 1) / (x + 2).\n\nCheck each option:\n• A is FALSE: holes occur at BOTH x = 0 and x = 2.\n• B is FALSE: HA is y = 1; solving (x − 1)/(x + 2) = 1 gives −1 = 2 (no solution).\n• C is FALSE: the only vertical asymptote is x = −2.\n• D is TRUE: setting the simplified numerator x − 1 = 0 yields x = 1 (which is in the domain), so the graph crosses the x-axis only at x = 1.\n\nCorrect Answer: Option D.'
  },

  // =========================================================================
  // Question 13
  // =========================================================================
  {
    id: 'math-2017-final-q13',
    courseId: 'math-1011',
    courseCode: 'Math 1011',
    year: '2017 Final',
    examType: 'final',
    questionType: 'multiple_choice',
    difficulty: 'medium',
    topic: 'Analytic Geometry: Finding Center of a Circle',
    points: 1,
    question: 'A circle of radius √34 units passes through (1, 1) and its center is on the line y + x = 0. Which of the following points is the center of the circle?',
    options: [
      '(4, 0)',
      '(1, 4)',
      '(0, 4)',
      '(4, −4)'
    ],
    correctAnswer: 3,
    hint: 'Write the center as (h, −h) and enforce (h − 1)² + (−h − 1)² = 34.',
    explanation: 'Since center C(h, k) lies on y + x = 0, we have k = −h.\nThe distance from C(h, −h) to (1, 1) equals r = √34:\n(h − 1)² + (−h − 1)² = 34\n(h² − 2h + 1) + (h² + 2h + 1) = 34\n2h² + 2 = 34 ⇒ 2h² = 32 ⇒ h² = 16 ⇒ h = ±4.\n\nThus the possible centers are (4, −4) and (−4, 4). Among the choices, (4, −4) is listed.\n\nCorrect Answer: Option D ((4, −4)).'
  },

  // =========================================================================
  // Question 14
  // =========================================================================
  {
    id: 'math-2017-final-q14',
    courseId: 'math-1011',
    courseCode: 'Math 1011',
    year: '2017 Final',
    examType: 'final',
    questionType: 'multiple_choice',
    difficulty: 'medium',
    topic: 'Inverse Functions: Exponential Functions',
    points: 1,
    question: 'The inverse of f(x) = 1 − 2e⁻ˣ is equal to:',
    options: [
      'ln(1 − x) − ln 2',
      'ln 2 − ln(1 − x)',
      'ln((1 − x) / 2)',
      '−(1/2) ln(1 − x)'
    ],
    correctAnswer: 1,
    hint: 'Set y = 1 − 2e⁻ˣ, isolate e⁻ˣ, take ln, and solve for x.',
    explanation: 'Let y = 1 − 2e⁻ˣ (with y < 1):\n1. 2e⁻ˣ = 1 − y\n2. e⁻ˣ = (1 − y) / 2\n3. −x = ln((1 − y) / 2) = ln(1 − y) − ln 2\n4. x = ln 2 − ln(1 − y)\n5. Swap x and y:\n   f⁻¹(x) = ln 2 − ln(1 − x).\n\nCorrect Answer: Option B (ln 2 − ln(1 − x)).'
  },

  // =========================================================================
  // Question 15
  // =========================================================================
  {
    id: 'math-2017-final-q15',
    courseId: 'math-1011',
    courseCode: 'Math 1011',
    year: '2017 Final',
    examType: 'final',
    questionType: 'true_false',
    difficulty: 'easy',
    topic: 'Polynomial Functions: Complex Conjugate Root Theorem',
    points: 2,
    question: 'For a polynomial function with real coefficients, the complex zeros occur in conjugate pairs.',
    options: ['True', 'False'],
    correctAnswer: 0,
    hint: 'This is the Complex Conjugate Root Theorem.',
    explanation: 'By the Complex Conjugate Root Theorem, if P(x) is a polynomial with **real coefficients** and z = a + bi (b ≠ 0) is a zero of P, then its complex conjugate z̄ = a − bi is also a zero of P.\n\nCorrect Answer: Option A (True).'
  },

  // =========================================================================
  // Question 16
  // =========================================================================
  {
    id: 'math-2017-final-q16',
    courseId: 'math-1011',
    courseCode: 'Math 1011',
    year: '2017 Final',
    examType: 'final',
    questionType: 'true_false',
    difficulty: 'medium',
    topic: 'Polynomial Functions: Intermediate Value Theorem & Monotonicity',
    points: 2,
    question: 'The polynomial function f(x) = 2x³ − 5x² + 10x + 20 has at least one root between −1 and 1.',
    options: ['True', 'False'],
    correctAnswer: 1,
    hint: 'Check f(−1), f(1), and the derivative f\'(x) = 6x² − 10x + 10.',
    explanation: 'Evaluate at the endpoints:\n• f(−1) = 2(−1) − 5(1) + 10(−1) + 20 = −2 − 5 − 10 + 20 = +3 > 0.\n• f(1) = 2 − 5 + 10 + 20 = +27 > 0.\n\nCheck monotonicity using the derivative:\nf\'(x) = 6x² − 10x + 10. Its discriminant is Δ = (−10)² − 4(6)(10) = 100 − 240 = −140 < 0, and the leading coefficient is 6 > 0. Thus f\'(x) > 0 for all x ∈ ℝ, so f is strictly increasing everywhere.\nTherefore f(x) ≥ f(−1) = 3 > 0 for every x ∈ [−1, 1], proving it has NO root in (−1, 1).\n\nCorrect Answer: Option B (False).'
  },

  // =========================================================================
  // Question 17
  // =========================================================================
  {
    id: 'math-2017-final-q17',
    courseId: 'math-1011',
    courseCode: 'Math 1011',
    year: '2017 Final',
    examType: 'final',
    questionType: 'multiple_choice',
    difficulty: 'easy',
    topic: 'Polynomial Functions: Location Theorem (IVT)',
    points: 1,
    question: 'If f(x) = x² + px + 1, where f(0) and f(1) have opposite signs so that f has a root in (0, 1), which of the following is a possible value of p?',
    options: [
      '−5',
      '4',
      '1',
      '−2'
    ],
    correctAnswer: 0,
    hint: 'Compute f(0) = 1 > 0, so we need f(1) = p + 2 < 0.',
    explanation: 'Evaluate f at 0 and 1:\n• f(0) = 0 + 0 + 1 = +1 > 0.\n• f(1) = 1 + p + 1 = p + 2.\n\nFor f(0) and f(1) to have opposite signs, we need f(1) < 0:\np + 2 < 0  ⇒  p < −2.\n\nAmong the options, only **p = −5** satisfies p < −2.\n\nCorrect Answer: Option A (−5).'
  },

  // =========================================================================
  // Question 18
  // =========================================================================
  {
    id: 'math-2017-final-q18',
    courseId: 'math-1011',
    courseCode: 'Math 1011',
    year: '2017 Final',
    examType: 'final',
    questionType: 'multiple_choice',
    difficulty: 'easy',
    topic: 'Hyperbolic Functions: Exact Value of sinh',
    points: 1,
    question: 'The exact numerical value of sinh(−ln 2) is:',
    options: [
      '3',
      '−3/4',
      '−3',
      '3/4'
    ],
    correctAnswer: 1,
    hint: 'Use sinh(x) = (eˣ − e⁻ˣ) / 2 with e^(−ln 2) = 1/2 and e^(ln 2) = 2.',
    explanation: 'Apply the definition sinh(x) = (eˣ − e⁻ˣ) / 2:\nsinh(−ln 2) = (e^(−ln 2) − e^(ln 2)) / 2\n            = (1/2 − 2) / 2\n            = (−3/2) / 2\n            = −3/4.\n\nCorrect Answer: Option B (−3/4).'
  },

  // =========================================================================
  // Question 19
  // =========================================================================
  {
    id: 'math-2017-final-q19',
    courseId: 'math-1011',
    courseCode: 'Math 1011',
    year: '2017 Final',
    examType: 'final',
    questionType: 'multiple_choice',
    difficulty: 'easy',
    topic: 'Relations: Range from Set-Builder Notation',
    points: 1,
    question: 'The range of the relation R = {(x, x²) | x is a prime number less than 11} is:',
    options: [
      '{2, 3, 5, 7, 11}',
      '{4, 9, 25, 49, 121}',
      '{2, 3, 5, 7}',
      '{4, 9, 25, 49}'
    ],
    correctAnswer: 3,
    hint: 'List all primes strictly less than 11 (2, 3, 5, 7), then square each one.',
    explanation: 'The prime numbers strictly less than 11 are: 2, 3, 5, 7 (note 11 is NOT less than 11).\nSquare each element of the domain to obtain the range:\n• 2² = 4\n• 3² = 9\n• 5² = 25\n• 7² = 49\n\nRange(R) = {4, 9, 25, 49}.\n\nCorrect Answer: Option D ({4, 9, 25, 49}).'
  },

  // =========================================================================
  // Question 20
  // =========================================================================
  {
    id: 'math-2017-final-q20',
    courseId: 'math-1011',
    courseCode: 'Math 1011',
    year: '2017 Final',
    examType: 'final',
    questionType: 'multiple_choice',
    difficulty: 'easy',
    topic: 'Logarithmic Functions: Intercepts & Asymptotes',
    points: 1,
    question: 'Which one of the following is NOT true about the function f(x) = 1 + log₂(x + 1)?',
    options: [
      'Its vertical asymptote is the line x = −1.',
      'The graph of f has an x-intercept at (1, 0).',
      'The domain of f is (−1, ∞).',
      'The graph of f has a y-intercept at (0, 1).'
    ],
    correctAnswer: 1,
    hint: 'Plug x = 1 into f(x) to test whether (1, 0) is an x-intercept.',
    explanation: 'Check each property of f(x) = 1 + log₂(x + 1):\n• A: x + 1 = 0 ⇒ VA at x = −1. TRUE.\n• B: Evaluate f(1) = 1 + log₂(2) = 1 + 1 = 2 ≠ 0! (The actual x-intercept solves log₂(x + 1) = −1 ⇒ x + 1 = 1/2 ⇒ x = −1/2, i.e., (−1/2, 0).) FALSE.\n• C: x + 1 > 0 ⇒ domain (−1, ∞). TRUE.\n• D: f(0) = 1 + log₂(1) = 1 + 0 = 1 ⇒ y-intercept (0, 1). TRUE.\n\nCorrect Answer: Option B.'
  },

  // =========================================================================
  // Question 21
  // =========================================================================
  {
    id: 'math-2017-final-q21',
    courseId: 'math-1011',
    courseCode: 'Math 1011',
    year: '2017 Final',
    examType: 'final',
    questionType: 'true_false',
    difficulty: 'easy',
    topic: 'Analytic Geometry: Points Relative to a Circle',
    points: 2,
    question: 'If the distance from a point to the center of a circle in the plane is greater than the radius of the circle, then the point must be inside the circle.',
    options: ['False', 'True'],
    correctAnswer: 0,
    hint: 'Compare d > r with d < r.',
    explanation: 'A point lies inside a circle if and only if its distance from the center is **less than** the radius (d < r). When d > r, the point lies strictly **outside** the circle.\n\nCorrect Answer: Option A (False).'
  },

  // =========================================================================
  // Question 22
  // =========================================================================
  {
    id: 'math-2017-final-q22',
    courseId: 'math-1011',
    courseCode: 'Math 1011',
    year: '2017 Final',
    examType: 'final',
    questionType: 'multiple_choice',
    difficulty: 'easy',
    topic: 'Exponential Functions: Transformations & Range',
    points: 1,
    question: 'Which one of the following is NOT true about the function f(x) = −2^(x + 1) + 4?',
    options: [
      'The range of f is (4, ∞).',
      'The domain of f is the set of real numbers.',
      'The graph of f has a y-intercept at (0, 2).',
      'Its horizontal asymptote is the line y = 4.'
    ],
    correctAnswer: 0,
    hint: 'Since 2^(x+1) > 0, multiplying by −1 makes −2^(x+1) < 0.',
    explanation: 'Analyze f(x) = −2^(x + 1) + 4:\n• A: Because 2^(x + 1) > 0, we have −2^(x + 1) < 0 ⇒ f(x) < 4. So the true range is **(−∞, 4)**, NOT (4, ∞). FALSE.\n• B: Defined for all x ∈ ℝ. TRUE.\n• C: f(0) = −2¹ + 4 = 2 ⇒ y-intercept (0, 2). TRUE.\n• D: As x → −∞, 2^(x + 1) → 0, so f(x) → 4 ⇒ HA is y = 4. TRUE.\n\nCorrect Answer: Option A.'
  },

  // =========================================================================
  // Question 23
  // =========================================================================
  {
    id: 'math-2017-final-q23',
    courseId: 'math-1011',
    courseCode: 'Math 1011',
    year: '2017 Final',
    examType: 'final',
    questionType: 'multiple_choice',
    difficulty: 'medium',
    topic: 'Analytic Geometry: Trisection / Section Formula',
    points: 1,
    question: 'Points P and Q are on line segment AB such that AP = PQ = QB. If A is at (1, 2) and B is at (10, 11), what are the coordinates of point Q?',
    options: [
      '(3, 4)',
      '(4, 3)',
      '(7, 8)',
      '(8, 7)'
    ],
    correctAnswer: 2,
    hint: 'Q divides AB in the ratio AQ : QB = 2 : 1, so Q = A + (2/3)(B − A).',
    explanation: 'Since AP = PQ = QB, the segment AB is divided into 3 equal parts. Point Q is 2/3 of the way from A(1, 2) to B(10, 11) (ratio 2 : 1):\nQ = ((1·1 + 2·10) / 3,  (1·2 + 2·11) / 3)\n  = (21/3,  24/3)\n  = (7, 8).\n\n(Note: P is at (4, 5), and the steps A→P→Q→B are each (+3, +3).)\n\nCorrect Answer: Option C ((7, 8)).'
  },

  // =========================================================================
  // Question 24
  // =========================================================================
  {
    id: 'math-2017-final-q24',
    courseId: 'math-1011',
    courseCode: 'Math 1011',
    year: '2017 Final',
    examType: 'final',
    questionType: 'multiple_choice',
    difficulty: 'medium',
    topic: 'Hyperbolic Functions: Inverse Hyperbolic Tangent',
    points: 1,
    question: 'What is the value of x if tanh x = 2/3?',
    options: [
      '−ln 5',
      'ln √5',
      'ln 25',
      'ln(5/2)'
    ],
    correctAnswer: 1,
    hint: 'Use tanh⁻¹(u) = ½ ln((1 + u)/(1 − u)) or solve (e²ˣ − 1)/(e²ˣ + 1) = 2/3.',
    explanation: 'Write tanh x in terms of e²ˣ:\ntanh x = (eˣ − e⁻ˣ) / (eˣ + e⁻ˣ) = (e²ˣ − 1) / (e²ˣ + 1) = 2/3.\n\nCross-multiply:\n3(e²ˣ − 1) = 2(e²ˣ + 1)\n3e²ˣ − 3 = 2e²ˣ + 2\ne²ˣ = 5\n2x = ln 5  ⇒  x = (1/2) ln 5 = ln(5^(1/2)) = **ln √5**.\n\nCorrect Answer: Option B (ln √5).'
  },

  // =========================================================================
  // Question 25
  // =========================================================================
  {
    id: 'math-2017-final-q25',
    courseId: 'math-1011',
    courseCode: 'Math 1011',
    year: '2017 Final',
    examType: 'final',
    questionType: 'true_false',
    difficulty: 'easy',
    topic: 'Hyperbolic Functions: Domain of sech(x)',
    points: 2,
    question: 'The domain of sech x is always the set of real numbers.',
    options: ['False', 'True'],
    correctAnswer: 1,
    hint: 'Recall sech x = 1 / cosh x and notice cosh x ≥ 1 for all real x.',
    explanation: 'By definition, sech x = 1 / cosh x = 2 / (eˣ + e⁻ˣ). Because eˣ > 0 and e⁻ˣ > 0 for every real number x, we have cosh x ≥ 1 > 0 everywhere—the denominator is never zero. Therefore the domain of sech x is ℝ.\n\nCorrect Answer: Option B (True).'
  },

  // =========================================================================
  // Question 26
  // =========================================================================
  {
    id: 'math-2017-final-q26',
    courseId: 'math-1011',
    courseCode: 'Math 1011',
    year: '2017 Final',
    examType: 'final',
    questionType: 'multiple_choice',
    difficulty: 'medium',
    topic: 'Trigonometric Identities: Simplification',
    points: 1,
    question: 'The simplified form of the expression sin x / (1 + cos x) + cot x is:',
    options: [
      'csc x',
      'tan x',
      'cot x',
      'sec x'
    ],
    correctAnswer: 0,
    hint: 'Rewrite cot x = cos x / sin x, combine over the common denominator sin x (1 + cos x), and apply sin²x + cos²x = 1.',
    explanation: 'Rewrite cot x = cos x / sin x and combine fractions:\nsin x / (1 + cos x) + cos x / sin x\n= [sin²x + cos x(1 + cos x)] / [sin x(1 + cos x)]\n= [sin²x + cos²x + cos x] / [sin x(1 + cos x)]\n= (1 + cos x) / [sin x(1 + cos x)]\n= 1 / sin x\n= **csc x**.\n\nCorrect Answer: Option A (csc x).'
  },

  // =========================================================================
  // Question 27
  // =========================================================================
  {
    id: 'math-2017-final-q27',
    courseId: 'math-1011',
    courseCode: 'Math 1011',
    year: '2017 Final',
    examType: 'final',
    questionType: 'true_false',
    difficulty: 'easy',
    topic: 'Rational Functions: Horizontal vs. Oblique Asymptotes',
    points: 2,
    question: 'The graph of a rational function with a horizontal asymptote can cross its oblique asymptote.',
    options: ['True', 'False'],
    correctAnswer: 1,
    hint: 'Can a rational function have both a horizontal asymptote and an oblique asymptote?',
    explanation: 'A rational function has a horizontal asymptote when deg(num) ≤ deg(den), and an oblique (slant) asymptote only when deg(num) = deg(den) + 1. These two cases are mutually exclusive—a rational function with a horizontal asymptote does not even have an oblique asymptote.\n\nCorrect Answer: Option B (False).'
  },

  // =========================================================================
  // Question 28
  // =========================================================================
  {
    id: 'math-2017-final-q28',
    courseId: 'math-1011',
    courseCode: 'Math 1011',
    year: '2017 Final',
    examType: 'final',
    questionType: 'multiple_choice',
    difficulty: 'easy',
    topic: 'Analytic Geometry: Horizontal Lines',
    points: 1,
    question: 'For what value of k does the equation (k² − k)x + (k + 1)y − 2k + 1 = 0 represent a horizontal line?',
    options: [
      '−1',
      '1',
      '−2',
      '2'
    ],
    correctAnswer: 1,
    hint: 'A horizontal line has the form y = c (zero x-coefficient and nonzero y-coefficient).',
    explanation: 'For Ax + By + C = 0 to be a horizontal line, we require A = 0 and B ≠ 0:\n• k² − k = 0 ⇒ k(k − 1) = 0 ⇒ k = 0 or k = 1.\n• Check B = k + 1 ≠ 0: both k = 0 (B = 1) and k = 1 (B = 2) work.\n\nFor k = 1, the equation becomes 2y − 1 = 0 ⇒ y = 1/2 (horizontal). Among the choices, only **1** is listed.\n\nCorrect Answer: Option B (1).'
  },

  // =========================================================================
  // Question 29
  // =========================================================================
  {
    id: 'math-2017-final-q29',
    courseId: 'math-1011',
    courseCode: 'Math 1011',
    year: '2017 Final',
    examType: 'final',
    questionType: 'multiple_choice',
    difficulty: 'easy',
    topic: 'Trigonometric Functions: Amplitude, Period & Range',
    points: 1,
    question: 'If f(x) = 2 cos(4x − 3), which one of the following is NOT true about f?',
    options: [
      'The period of f(x) is π/2.',
      'The range of f(x) is [−1, 1].',
      'The amplitude of f(x) is 2.',
      'The frequency (angular frequency coefficient) of f(x) is 4.'
    ],
    correctAnswer: 1,
    hint: 'Since −1 ≤ cos(4x − 3) ≤ 1, multiply the inequality by 2 to find the range.',
    explanation: 'Analyze f(x) = 2 cos(4x − 3):\n• A: Period T = 2π / 4 = π/2. TRUE.\n• B: Since −1 ≤ cos(4x − 3) ≤ 1, multiplying by 2 gives −2 ≤ f(x) ≤ 2. Thus the range is **[−2, 2]**, NOT [−1, 1]. FALSE.\n• C: Amplitude |A| = |2| = 2. TRUE.\n• D: In the course notation A cos(bx + c), b = 4 is referred to as the angular frequency coefficient. (Option B is unmistakably false.)\n\nCorrect Answer: Option B.'
  },

  // =========================================================================
  // Question 30
  // =========================================================================
  {
    id: 'math-2017-final-q30',
    courseId: 'math-1011',
    courseCode: 'Math 1011',
    year: '2017 Final',
    examType: 'final',
    questionType: 'multiple_choice',
    difficulty: 'medium',
    topic: 'Polynomial Functions: Real & Complex Zeros',
    points: 1,
    question: 'Which of the following is NOT a zero of the polynomial f(x) = x³ − 4x² + 9x − 10?',
    options: [
      '−1',
      '2',
      '1 + 2i',
      '1 − 2i'
    ],
    correctAnswer: 0,
    hint: 'Evaluate f(−1) and f(2) directly.',
    explanation: 'Evaluate f(x) = x³ − 4x² + 9x − 10 at the real candidates:\n• f(−1) = (−1)³ − 4(−1)² + 9(−1) − 10 = −1 − 4 − 9 − 10 = −24 ≠ 0 ⇒ **−1 is NOT a zero**!\n• f(2) = 8 − 16 + 18 − 10 = 0 ⇒ 2 is a zero.\n\nDivide by (x − 2): f(x) = (x − 2)(x² − 2x + 5). Using the quadratic formula on x² − 2x + 5 = 0 yields x = (2 ± √(4 − 20))/2 = 1 ± 2i. So 2, 1 + 2i, and 1 − 2i are all zeros.\n\nCorrect Answer: Option A (−1).'
  },

  // =========================================================================
  // Question 31
  // =========================================================================
  {
    id: 'math-2017-final-q31',
    courseId: 'math-1011',
    courseCode: 'Math 1011',
    year: '2017 Final',
    examType: 'final',
    questionType: 'multiple_choice',
    difficulty: 'easy',
    topic: 'Polynomial Functions: Minimum Degree with Complex Roots',
    points: 1,
    question: 'Let P(x) be a polynomial with real coefficients such that P(2 + i) = 0 and P(2) = 0. What is the smallest possible degree of P?',
    options: [
      '3',
      '5',
      '4',
      '2'
    ],
    correctAnswer: 0,
    hint: 'Complex zeros of real polynomials come in conjugate pairs, so 2 − i must also be a zero.',
    explanation: 'Because P(x) has real coefficients:\n1. 2 + i is a zero (given).\n2. Its complex conjugate **2 − i** must also be a zero.\n3. 2 is a real zero (given).\n\nThat gives at least **3 distinct zeros**: {2, 2 + i, 2 − i}. Therefore, the smallest possible degree of P is **3**.\n\nCorrect Answer: Option A (3).'
  },

  // =========================================================================
  // Question 32
  // =========================================================================
  {
    id: 'math-2017-final-q32',
    courseId: 'math-1011',
    courseCode: 'Math 1011',
    year: '2017 Final',
    examType: 'final',
    questionType: 'true_false',
    difficulty: 'easy',
    topic: 'Relations: Range vs. Codomain',
    points: 2,
    question: 'The range of a relation is always a subset of its codomain.',
    options: ['True', 'False'],
    correctAnswer: 0,
    hint: 'If R is a relation from A to B (R ⊆ A × B), B is the codomain.',
    explanation: 'For any relation R from A to B (codomain), the range consists of all second coordinates appearing in R. Since every ordered pair in R comes from A × B, every element of Ran(R) belongs to B, so Ran(R) ⊆ B always holds.\n\nCorrect Answer: Option A (True).'
  },

  // =========================================================================
  // Question 33
  // =========================================================================
  {
    id: 'math-2017-final-q33',
    courseId: 'math-1011',
    courseCode: 'Math 1011',
    year: '2017 Final',
    examType: 'final',
    questionType: 'multiple_choice',
    difficulty: 'medium',
    topic: 'Analytic Geometry: Slope & Parallel Line',
    points: 1,
    question: 'The slope of the line ℓ through points A(−x, 2) and B(1, x) is −1/2. The equation of the line parallel to ℓ and passing through point A is:',
    options: [
      'y + 2x + 5 = 0',
      'y + 2x − 3 = 0',
      '2y + x − 5 = 0',
      '2y + x − 3 = 0'
    ],
    correctAnswer: 3,
    hint: 'Solve (x − 2) / (1 − (−x)) = −1/2 to find x and A, then write the line through A with slope −1/2.',
    explanation: '1. Use the slope formula to solve for x:\n   (x − 2) / (1 + x) = −1/2\n   2(x − 2) = −(1 + x)\n   2x − 4 = −1 − x\n   3x = 3 ⇒ x = 1.\n\n2. Therefore A = (−1, 2).\n\n3. Write the line through A(−1, 2) with slope m = −1/2 (note: this line coincides with ℓ itself):\n   y − 2 = (−1/2)(x + 1)\n   2y − 4 = −x − 1\n   2y + x − 3 = 0.\n\nCorrect Answer: Option D (2y + x − 3 = 0).'
  },

  // =========================================================================
  // Question 34
  // =========================================================================
  {
    id: 'math-2017-final-q34',
    courseId: 'math-1011',
    courseCode: 'Math 1011',
    year: '2017 Final',
    examType: 'final',
    questionType: 'multiple_choice',
    difficulty: 'easy',
    topic: 'Analytic Geometry: Position Relative to a Circle',
    points: 1,
    question: 'Given the equation of a circle (x + 1)² + (y − 2)² = 9, which one of the following is true about the point P(−2, 2)?',
    options: [
      'P is a point outside the circle',
      'P is a point inside the circle',
      'Distance from center of circle to P is √13',
      'P is a point on the circle'
    ],
    correctAnswer: 1,
    hint: 'Substitute P(−2, 2) into (x + 1)² + (y − 2)² and compare with r² = 9.',
    explanation: 'The circle has center C(−1, 2) and radius r = √9 = 3.\nCompute the distance from C(−1, 2) to P(−2, 2):\nd = √((−2 − (−1))² + (2 − 2)²) = √((−1)² + 0²) = 1.\n\nSince d = 1 < 3 = r, point P lies **inside** the circle.\n\nCorrect Answer: Option B.'
  },

  // =========================================================================
  // Question 35
  // =========================================================================
  {
    id: 'math-2017-final-q35',
    courseId: 'math-1011',
    courseCode: 'Math 1011',
    year: '2017 Final',
    examType: 'final',
    questionType: 'multiple_choice',
    difficulty: 'easy',
    topic: 'Rational Functions: y-Intercept',
    points: 1,
    question: 'The graph of the rational function f(x) = (x + a) / (x + b), where b ≠ 0, has a y-intercept of 0. What is the value of a?',
    options: [
      'a = −b',
      'a = 0',
      'b = −1',
      'a = 1'
    ],
    correctAnswer: 1,
    hint: 'Substitute x = 0 and set f(0) = 0.',
    explanation: 'The y-intercept occurs at x = 0:\nf(0) = (0 + a) / (0 + b) = a / b.\n\nSetting f(0) = 0 with b ≠ 0 yields **a = 0**.\n\nCorrect Answer: Option B (a = 0).'
  },

  // =========================================================================
  // Question 36
  // =========================================================================
  {
    id: 'math-2017-final-q36',
    courseId: 'math-1011',
    courseCode: 'Math 1011',
    year: '2017 Final',
    examType: 'final',
    questionType: 'multiple_choice',
    difficulty: 'easy',
    topic: 'Polynomial Functions: Rational Root Theorem',
    points: 1,
    question: 'According to the Rational Root Theorem, which of the following numbers is NOT a possible rational zero of f(x) = 4x⁷ + 2x⁴ − 10x³ − 5?',
    options: [
      '5/4',
      '2/5',
      '5',
      '−1'
    ],
    correctAnswer: 1,
    hint: 'Possible rational zeros have the form ±p/q where p divides the constant term (−5) and q divides the leading coefficient (4).',
    explanation: 'By the Rational Root Theorem, any rational zero p/q (in lowest terms) satisfies:\n• p divides the constant term −5 ⇒ p ∈ {±1, ±5}\n• q divides the leading coefficient 4 ⇒ q ∈ {±1, ±2, ±4}\n\nList of possible rational zeros: ±1, ±1/2, ±1/4, ±5, ±5/2, ±5/4.\nTherefore **2/5** (where p = 2 does not divide −5, and q = 5 does not divide 4) is NOT possible.\n\nCorrect Answer: Option B (2/5).'
  },

  // =========================================================================
  // Question 37
  // =========================================================================
  {
    id: 'math-2017-final-q37',
    courseId: 'math-1011',
    courseCode: 'Math 1011',
    year: '2017 Final',
    examType: 'final',
    questionType: 'multiple_choice',
    difficulty: 'medium',
    topic: 'Analytic Geometry: Tangent Line to a Circle at a Point',
    points: 1,
    question: 'Which of the following lines is tangent to the circle x² + y² − 4x − 21 = 0 at the point P(5, 4)?',
    options: [
      '4y + 3x − 31 = 0',
      '4y − 3x − 1 = 0',
      '3y − 4x + 8 = 0',
      '3y + 4x − 32 = 0'
    ],
    correctAnswer: 0,
    hint: 'Find the circle center C(2, 0), compute the radius slope CP, then take its negative reciprocal at P(5, 4).',
    explanation: '1. Complete the square to find the center:\n   (x² − 4x + 4) + y² = 21 + 4  ⇒  (x − 2)² + y² = 25.\n   So center is C(2, 0) and radius r = 5.\n\n2. Slope of the radius from C(2, 0) to P(5, 4):\n   m_r = (4 − 0) / (5 − 2) = 4/3.\n\n3. Slope of the tangent line (perpendicular to radius):\n   m_t = −3/4.\n\n4. Equation of the tangent line through P(5, 4):\n   y − 4 = (−3/4)(x − 5)\n   4y − 16 = −3x + 15\n   4y + 3x − 31 = 0.\n\nCorrect Answer: Option A (4y + 3x − 31 = 0).'
  },

  // =========================================================================
  // Question 38
  // =========================================================================
  {
    id: 'math-2017-final-q38',
    courseId: 'math-1011',
    courseCode: 'Math 1011',
    year: '2017 Final',
    examType: 'final',
    questionType: 'multiple_choice',
    difficulty: 'easy',
    topic: 'Analytic Geometry: General Equation of a Circle',
    points: 1,
    question: 'The equation of a circle with center (−1, 0) is x² + y² + 2kx = 0. What is the value of k?',
    options: [
      '1',
      '−1',
      '1/2',
      '−1/2'
    ],
    correctAnswer: 0,
    hint: 'Complete the square in x: (x + k)² + y² = k², so the center is (−k, 0).',
    explanation: 'Complete the square:\nx² + 2kx + k² + y² = k²  ⇒  (x + k)² + y² = k².\n\nThe center is (−k, 0). Setting (−k, 0) = (−1, 0) gives **k = 1**.\n\nCorrect Answer: Option A (1).'
  },

  // =========================================================================
  // Question 39
  // =========================================================================
  {
    id: 'math-2017-final-q39',
    courseId: 'math-1011',
    courseCode: 'Math 1011',
    year: '2017 Final',
    examType: 'final',
    questionType: 'multiple_choice',
    difficulty: 'medium',
    topic: 'Functions: One-to-One vs. Onto',
    points: 1,
    question: 'If a function f: (0, ∞) → ℝ⁺ is defined by f(x) = (x − 1) / x, then f is:',
    options: [
      'Both one-to-one and onto',
      'Neither one-to-one nor onto',
      'One-to-one but not onto',
      'Onto but not one-to-one'
    ],
    correctAnswer: 2,
    hint: 'Rewrite f(x) = 1 − 1/x to check injectivity and its range on (0, ∞).',
    explanation: 'Rewrite f(x) = 1 − 1/x:\n• **One-to-one**: suppose f(x₁) = f(x₂) ⇒ 1 − 1/x₁ = 1 − 1/x₂ ⇒ 1/x₁ = 1/x₂ ⇒ x₁ = x₂. So f is one-to-one (strictly increasing on (0, ∞)).\n• **Onto**: since x > 0, 1/x > 0, so f(x) = 1 − 1/x < 1. For example, y = 2 ∈ ℝ⁺ has no preimage x ∈ (0, ∞) (in fact, f even produces negative outputs for 0 < x < 1). Thus f is NOT onto.\n\nCorrect Answer: Option C (One-to-one but not onto).'
  },

  // =========================================================================
  // Question 40
  // =========================================================================
  {
    id: 'math-2017-final-q40',
    courseId: 'math-1011',
    courseCode: 'Math 1011',
    year: '2017 Final',
    examType: 'final',
    questionType: 'multiple_choice',
    difficulty: 'medium',
    topic: 'Analytic Geometry: Line & Circle Intersection',
    points: 1,
    question: 'Consider a circle with radius 2 and center (1, −2). Which of the following is true about the line ℓ: 3y − 4x + 20 = 0?',
    options: [
      'ℓ is a secant line of the circle',
      'ℓ passes through the center of the circle',
      'ℓ and the circle do not intersect each other',
      'ℓ is a tangent line to the circle'
    ],
    correctAnswer: 3,
    hint: 'Calculate the distance d from (1, −2) to −4x + 3y + 20 = 0 and compare with r = 2.',
    explanation: 'Use the point-to-line distance formula from center C(1, −2) to −4x + 3y + 20 = 0:\nd = |−4(1) + 3(−2) + 20| / √((−4)² + 3²)\n  = |−4 − 6 + 20| / √(16 + 9)\n  = |10| / 5\n  = 2.\n\nBecause the distance equals the radius (d = r = 2), the line ℓ touches the circle at exactly one point—so ℓ is a **tangent line** to the circle.\n\nCorrect Answer: Option D.'
  }
];
