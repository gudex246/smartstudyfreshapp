import { ExamQuestion } from '../types';

/**
 * Haramaya University - Department of Mathematics
 * Mathematics for Natural Sciences (Math 1011) - Final Examination
 * Stored under 2016 Final (note: printed footer on the scanned booklet reads "HU, 2022").
 * Complete Exam (33 interactive items, 50 points total):
 *   Part I:   True/False (Q1-Q7, 7 pts)
 *   Part II:  Multiple Choice (Q8-Q17 / #1-#10, 15 pts)
 *   Part III: Short Answer (Q18-Q27 / #1, #2a, #2b, #3, #4, #5a, #5b, #6, #7a, #7b, 14 pts)
 *   Part IV:  Work Out (Q28-Q33 / #1, #2a-#2d, #3, 14 pts)
 * Answers, hints, and rigorous step-by-step explanations in English only.
 * Handwritten student answers on pages 7-8 were NOT trusted blindly; every answer is verified mathematically.
 */
export const MATH_2016_FINAL_QUESTIONS: ExamQuestion[] = [
  // =========================================================================
  // PART I: TRUE / FALSE (7 points = 1 pt each)
  // =========================================================================
  {
    id: 'math-2016-final-q1',
    courseId: 'math-1011',
    courseCode: 'Math 1011',
    year: '2016 Final',
    examType: 'final',
    questionType: 'true_false',
    difficulty: 'easy',
    topic: 'Functions: Onto (Surjective) Functions',
    points: 1,
    question: 'Part I #1 (True/False): The range and codomain of any onto function are equal.',
    options: ['True', 'False'],
    correctAnswer: 0,
    hint: 'Recall the definition of a surjective (onto) function f: A → B.',
    explanation: 'A function f: A → B is onto (surjective) if for every element y in the codomain B, there exists at least one x in A such that f(x) = y. Thus every element of the codomain belongs to the range, meaning Range(f) = Codomain(f).\n\nCorrect Answer: Option A (True).'
  },
  {
    id: 'math-2016-final-q2',
    courseId: 'math-1011',
    courseCode: 'Math 1011',
    year: '2016 Final',
    examType: 'final',
    questionType: 'true_false',
    difficulty: 'easy',
    topic: 'Analytic Geometry: Vertical Lines',
    points: 1,
    question: 'Part I #2 (True/False): Any two distinct vertical lines in a plane are parallel to each other.',
    options: ['True', 'False'],
    correctAnswer: 0,
    hint: 'Consider x = a and x = b with a ≠ b. Can they ever intersect?',
    explanation: 'Any two distinct vertical lines have equations x = a and x = b with a ≠ b. Both are perpendicular to the x-axis and can never share a common x-coordinate, so they never intersect in the plane. Therefore they are parallel.\n\nCorrect Answer: Option A (True).'
  },
  {
    id: 'math-2016-final-q3',
    courseId: 'math-1011',
    courseCode: 'Math 1011',
    year: '2016 Final',
    examType: 'final',
    questionType: 'true_false',
    difficulty: 'easy',
    topic: 'Analytic Geometry: Intercept Form of a Line',
    points: 1,
    question: 'Part I #3 (True/False): For a and b two nonzero real numbers, the equation of the line that passes through the points (a, 0) and (0, b) can be expressed as x/a + y/b = 1.',
    options: ['True', 'False'],
    correctAnswer: 0,
    hint: 'Substitute (a, 0) and (0, b) into x/a + y/b = 1.',
    explanation: 'This is the standard intercept form of a line:\n• At (a, 0): a/a + 0/b = 1 + 0 = 1 ✓\n• At (0, b): 0/a + b/b = 0 + 1 = 1 ✓\nSince a ≠ 0 and b ≠ 0, the equation is linear and uniquely determines the line passing through (a, 0) and (0, b).\n\nCorrect Answer: Option A (True).'
  },
  {
    id: 'math-2016-final-q4',
    courseId: 'math-1011',
    courseCode: 'Math 1011',
    year: '2016 Final',
    examType: 'final',
    questionType: 'true_false',
    difficulty: 'easy',
    topic: 'Rational Functions: Vertical Asymptotes',
    points: 1,
    question: 'Part I #4 (True/False): Every rational function has a vertical asymptote.',
    options: ['True', 'False'],
    correctAnswer: 1,
    hint: 'Try to find a rational function whose denominator is never zero.',
    explanation: 'A rational function has a vertical asymptote only where its simplified denominator equals zero. Counterexample: f(x) = x / (x² + 1) (or even f(x) = x² + 1 = (x² + 1)/1) has no real zeros in its denominator and therefore has NO vertical asymptote.\n\nCorrect Answer: Option B (False).'
  },
  {
    id: 'math-2016-final-q5',
    courseId: 'math-1011',
    courseCode: 'Math 1011',
    year: '2016 Final',
    examType: 'final',
    questionType: 'true_false',
    difficulty: 'easy',
    topic: 'Polynomial & Rational Functions',
    points: 1,
    question: 'Part I #5 (True/False): Every polynomial function is a rational function.',
    options: ['True', 'False'],
    correctAnswer: 0,
    hint: 'Can every polynomial p(x) be written as a quotient of two polynomials?',
    explanation: 'A rational function is defined as f(x) = p(x) / q(x) where p(x) and q(x) are polynomials and q(x) is not the zero polynomial. Any polynomial p(x) can be expressed as p(x) / 1, where q(x) = 1 is a nonzero constant polynomial. Therefore every polynomial function is a rational function.\n\nCorrect Answer: Option A (True).'
  },
  {
    id: 'math-2016-final-q6',
    courseId: 'math-1011',
    courseCode: 'Math 1011',
    year: '2016 Final',
    examType: 'final',
    questionType: 'true_false',
    difficulty: 'easy',
    topic: 'Hyperbolic Functions: Domain of coth(x)',
    points: 1,
    question: 'Part I #6 (True/False): The domain of f(x) = coth x is the set of real numbers.',
    options: ['True', 'False'],
    correctAnswer: 1,
    hint: 'Write coth x = cosh x / sinh x and check where sinh x = 0.',
    explanation: 'By definition, coth x = cosh x / sinh x = (eˣ + e⁻ˣ) / (eˣ − e⁻ˣ). At x = 0, sinh(0) = 0, causing division by zero. Hence coth(0) is undefined, and the true domain is ℝ \\ {0}, not all real numbers.\n\nCorrect Answer: Option B (False).'
  },
  {
    id: 'math-2016-final-q7',
    courseId: 'math-1011',
    courseCode: 'Math 1011',
    year: '2016 Final',
    examType: 'final',
    questionType: 'true_false',
    difficulty: 'easy',
    topic: 'Analytic Geometry: Tangent vs. Secant Line',
    points: 1,
    question: 'Part I #7 (True/False): If the distance between the center of a circle and a line ℓ equals its radius, then the line must be a secant line to the circle.',
    options: ['True', 'False'],
    correctAnswer: 1,
    hint: 'Compare the cases d < r, d = r, and d > r for a circle of radius r.',
    explanation: 'For a circle of radius r and a line ℓ at distance d from its center:\n• d < r: line intersects at two points (secant line).\n• d = r: line touches at exactly one point (TANGENT line).\n• d > r: line does not intersect the circle.\nThus when d = r, ℓ is a **tangent** line, NOT a secant line. (Note: the handwritten sheet on page 7 mistakenly marked this True; mathematically it is False.)\n\nCorrect Answer: Option B (False).'
  },

  // =========================================================================
  // PART II: MULTIPLE CHOICE (15 points = 1.5 pts each)
  // =========================================================================
  {
    id: 'math-2016-final-q8',
    courseId: 'math-1011',
    courseCode: 'Math 1011',
    year: '2016 Final',
    examType: 'final',
    questionType: 'multiple_choice',
    difficulty: 'medium',
    topic: 'Analytic Geometry: Standard Equation of a Circle',
    points: 1.5,
    question: 'Part II #1: Which one of the following equations can represent a circle?',
    options: [
      'x² + y² − 2x + 4 = 0',
      'x² + y² − 8x − 4y = −16',
      '(x − 1)² + (y + 1)² = −10',
      '3x² + 3y² − 6x + 12y = −18'
    ],
    correctAnswer: 1,
    hint: 'Complete the square in each equation and check which one gives r² > 0.',
    explanation: 'A real circle requires (x − h)² + (y − k)² = r² with r² > 0:\n• A: (x − 1)² + y² = −4 + 1 = −3 < 0 (no real graph).\n• B: (x − 4)² + (y − 2)² = −16 + 16 + 4 = 4 = 2² > 0 ⇒ CIRCLE with center (4, 2) and radius 2!\n• C: r² = −10 < 0 (no real graph).\n• D: Divide by 3: x² + y² − 2x + 4y = −6 ⇒ (x − 1)² + (y + 2)² = −6 + 1 + 4 = −1 < 0 (no real graph).\n\nCorrect Answer: Option B.'
  },
  {
    id: 'math-2016-final-q9',
    courseId: 'math-1011',
    courseCode: 'Math 1011',
    year: '2016 Final',
    examType: 'final',
    questionType: 'multiple_choice',
    difficulty: 'easy',
    topic: 'Trigonometric Functions: Cosine Properties',
    points: 1.5,
    question: 'Part II #2: Which one of the following is true about the cosine function f(x) = cos x?',
    options: [
      'Its range is [−1, 1].',
      'Its domain is [−1, 1].',
      'It is an odd function.',
      'Its period is π.'
    ],
    correctAnswer: 0,
    hint: 'Check domain, range, symmetry (even vs. odd), and fundamental period of cos x.',
    explanation: 'Review the key properties of f(x) = cos x:\n• A: Range is [−1, 1]. TRUE.\n• B: Domain is ℝ = (−∞, ∞), not [−1, 1]. FALSE.\n• C: cos(−x) = cos x, so it is an **even** function, not odd. FALSE.\n• D: Fundamental period is 2π, not π. FALSE.\n\nCorrect Answer: Option A.'
  },
  {
    id: 'math-2016-final-q10',
    courseId: 'math-1011',
    courseCode: 'Math 1011',
    year: '2016 Final',
    examType: 'final',
    questionType: 'multiple_choice',
    difficulty: 'easy',
    topic: 'Analytic Geometry: Point-to-Line Distance',
    points: 1.5,
    question: 'Part II #3: What is the distance from the point (0, 0) to the line ℓ: y + x − 1 = 0?',
    options: [
      '√2 / 2',
      '1/2',
      '√2',
      '1'
    ],
    correctAnswer: 0,
    hint: 'Use d = |Ax₀ + By₀ + C| / √(A² + B²) with (x₀, y₀) = (0, 0).',
    explanation: 'Write the line in general form: x + y − 1 = 0 (so A = 1, B = 1, C = −1).\nApply the distance formula from (0, 0):\nd = |1(0) + 1(0) − 1| / √(1² + 1²) = |−1| / √2 = 1/√2 = √2 / 2.\n\nCorrect Answer: Option A (√2 / 2).'
  },
  {
    id: 'math-2016-final-q11',
    courseId: 'math-1011',
    courseCode: 'Math 1011',
    year: '2016 Final',
    examType: 'final',
    questionType: 'multiple_choice',
    difficulty: 'easy',
    topic: 'Exponential Functions: Basic Properties',
    points: 1.5,
    question: 'Part II #4: Which one of the following is NOT true about the function f(x) = aˣ, where a > 0 and a ≠ 1?',
    options: [
      'The x-intercept of the graph of f(x) is (1, 0).',
      'The range is the set of all positive real numbers.',
      'The graph of f(x) passes through the point (0, 1).',
      'The domain is the set of all real numbers.'
    ],
    correctAnswer: 0,
    hint: 'Can aˣ ever equal 0 for a > 0?',
    explanation: 'For f(x) = aˣ with a > 0 and a ≠ 1:\n• A is FALSE: aˣ > 0 for every real x, so the graph never crosses the x-axis (no x-intercept). The point (1, 0) is the x-intercept of logₐ(x), not aˣ.\n• B is TRUE: range is (0, ∞).\n• C is TRUE: f(0) = a⁰ = 1, so it passes through (0, 1).\n• D is TRUE: domain is ℝ.\n\nCorrect Answer: Option A.'
  },
  {
    id: 'math-2016-final-q12',
    courseId: 'math-1011',
    courseCode: 'Math 1011',
    year: '2016 Final',
    examType: 'final',
    questionType: 'multiple_choice',
    difficulty: 'medium',
    topic: 'Composite Functions: Finding Outer Function',
    points: 1.5,
    question: 'Part II #5: What is f(x) if (f ∘ g)(x) = 4x² + 4x + 9 and g(x) = 2x + 3?',
    options: [
      'x² − 3x + 3',
      '2x² − 4x + 3',
      '3x² − x + 2',
      'x² − 4x + 12'
    ],
    correctAnswer: 3,
    hint: 'Substitute u = 2x + 3 (so x = (u − 3)/2) into f(g(x)) = 4x² + 4x + 9.',
    explanation: 'Let u = g(x) = 2x + 3, so 2x = u − 3 and x = (u − 3)/2.\nRewrite f(g(x)) in terms of u:\nf(u) = (2x)² + 2(2x) + 9\n     = (u − 3)² + 2(u − 3) + 9\n     = (u² − 6u + 9) + (2u − 6) + 9\n     = u² − 4u + 12.\n\nReplacing u by x gives f(x) = x² − 4x + 12.\nCheck: f(2x + 3) = (2x + 3)² − 4(2x + 3) + 12 = (4x² + 12x + 9) − (8x + 12) + 12 = 4x² + 4x + 9. ✓\n\nCorrect Answer: Option D.'
  },
  {
    id: 'math-2016-final-q13',
    courseId: 'math-1011',
    courseCode: 'Math 1011',
    year: '2016 Final',
    examType: 'final',
    questionType: 'multiple_choice',
    difficulty: 'medium',
    topic: 'Analytic Geometry: Perpendicular Lines',
    points: 1.5,
    question: 'Part II #6: The equation of the line that is perpendicular to 3x + 4y = 6 and passes through the point (2, −3) is:',
    options: [
      '4x + 3y = −17',
      '3x + 4y = −17',
      '3x − 4y = 17',
      '4x − 3y = 17'
    ],
    correctAnswer: 3,
    hint: 'Take the negative reciprocal of the slope of 3x + 4y = 6, then use point-slope form at (2, −3).',
    explanation: '1. Find the slope of 3x + 4y = 6:\n   4y = −3x + 6 ⇒ y = −(3/4)x + 3/2 ⇒ m₁ = −3/4.\n2. The perpendicular slope is the negative reciprocal:\n   m₂ = −1 / m₁ = 4/3.\n3. Use point-slope form through (2, −3):\n   y − (−3) = (4/3)(x − 2)\n   3(y + 3) = 4(x − 2)\n   3y + 9 = 4x − 8\n   4x − 3y = 17.\n\nCheck (2, −3): 4(2) − 3(−3) = 8 + 9 = 17. ✓\n\nCorrect Answer: Option D.'
  },
  {
    id: 'math-2016-final-q14',
    courseId: 'math-1011',
    courseCode: 'Math 1011',
    year: '2016 Final',
    examType: 'final',
    questionType: 'multiple_choice',
    difficulty: 'easy',
    topic: 'Complex Numbers: Argument and Polar Form',
    points: 1.5,
    question: 'Part II #7: One of the following is NOT true about the complex number z = 1 + √3 i:',
    options: [
      'Arg(z) = π/3',
      'z = 2(cos(π/6) + i sin(π/6))',
      'z = 2e^(πi/3)',
      'z = 2(cos(π/3) + i sin(π/3))'
    ],
    correctAnswer: 1,
    hint: 'Compute |z| and arctan(√3 / 1), then check cos(π/6) and sin(π/6).',
    explanation: 'For z = 1 + √3 i (Quadrant I):\n• Modulus: r = √(1² + (√3)²) = 2.\n• Principal argument: Arg(z) = arctan(√3/1) = π/3.\n\nCheck each option:\n• A: Arg(z) = π/3. TRUE.\n• B: 2(cos(π/6) + i sin(π/6)) = 2(√3/2 + i·1/2) = √3 + i ≠ 1 + √3 i. FALSE.\n• C: 2e^(πi/3) = 2(cos(π/3) + i sin(π/3)) = 1 + √3 i. TRUE.\n• D: 2(cos(π/3) + i sin(π/3)) = 1 + √3 i. TRUE.\n\nCorrect Answer: Option B.'
  },
  {
    id: 'math-2016-final-q15',
    courseId: 'math-1011',
    courseCode: 'Math 1011',
    year: '2016 Final',
    examType: 'final',
    questionType: 'multiple_choice',
    difficulty: 'easy',
    topic: 'Logarithmic Functions: Transformations & Asymptotes',
    points: 1.5,
    question: 'Part II #8: Which of the following is NOT true about the function f(x) = 1 + log₃(x − 2)?',
    options: [
      'The domain is (2, ∞).',
      'The vertical asymptote is x = 0.',
      'The x-intercept is (7/3, 0).',
      'It is an increasing function.'
    ],
    correctAnswer: 1,
    hint: 'Set the argument of the logarithm equal to zero to find the vertical asymptote.',
    explanation: 'Analyze f(x) = 1 + log₃(x − 2):\n• A: Require x − 2 > 0 ⇒ x > 2, so domain is (2, ∞). TRUE.\n• B: The vertical asymptote occurs where x − 2 = 0, i.e., **x = 2**, NOT x = 0. FALSE.\n• C: Set f(x) = 0 ⇒ log₃(x − 2) = −1 ⇒ x − 2 = 3⁻¹ = 1/3 ⇒ x = 7/3, so x-intercept is (7/3, 0). TRUE.\n• D: Since the base 3 > 1, log₃(x − 2) (and thus 1 + log₃(x − 2)) is strictly increasing on (2, ∞). TRUE.\n\nCorrect Answer: Option B.'
  },
  {
    id: 'math-2016-final-q16',
    courseId: 'math-1011',
    courseCode: 'Math 1011',
    year: '2016 Final',
    examType: 'final',
    questionType: 'multiple_choice',
    difficulty: 'easy',
    topic: 'Polynomial Functions: Factor Theorem',
    points: 1.5,
    question: 'Part II #9: Which one of the following is true about the function p(x) = 6x⁵ − 2x⁴ + 4x − 8?',
    options: [
      'p(x) has at most 5 turning points.',
      'The leading coefficient is −2.',
      '−1 is a zero of p(x).',
      'x − 1 is a factor of p(x).'
    ],
    correctAnswer: 3,
    hint: 'Evaluate p(1) and p(−1), and remember a degree-n polynomial has at most n − 1 turning points.',
    explanation: 'Check each statement for p(x) = 6x⁵ − 2x⁴ + 4x − 8:\n• A is FALSE: a degree-5 polynomial has at most 5 − 1 = 4 turning points.\n• B is FALSE: the leading term is 6x⁵, so the leading coefficient is 6, not −2.\n• C is FALSE: p(−1) = −6 − 2 − 4 − 8 = −20 ≠ 0.\n• D is TRUE: p(1) = 6(1)⁵ − 2(1)⁴ + 4(1) − 8 = 6 − 2 + 4 − 8 = 0. By the Factor Theorem, (x − 1) is a factor of p(x).\n(Note: the handwritten sheet on page 8 mistakenly wrote A; Option D is the mathematically true statement.)\n\nCorrect Answer: Option D.'
  },
  {
    id: 'math-2016-final-q17',
    courseId: 'math-1011',
    courseCode: 'Math 1011',
    year: '2016 Final',
    examType: 'final',
    questionType: 'multiple_choice',
    difficulty: 'easy',
    topic: 'Analytic Geometry: Position of a Point Relative to a Circle',
    points: 1.5,
    question: 'Part II #10: Let C be a circle with radius 5 and centered at (1, −2). Which one of the following is true about the point P(3, 2)?',
    options: [
      'The point P is inside the circle C.',
      'The point P is on the circle C.',
      'The point P is outside the circle C.',
      'The point P is one of the endpoints of the diameter of the circle C.'
    ],
    correctAnswer: 0,
    hint: 'Calculate the distance from the center (1, −2) to P(3, 2) and compare it with r = 5.',
    explanation: 'Compute the distance d from the center O(1, −2) to P(3, 2):\nd = √((3 − 1)² + (2 − (−2))²) = √(2² + 4²) = √(4 + 16) = √20 ≈ 4.47.\n\nSince √20 < √25 = 5 (i.e., d < r), the point P(3, 2) lies **inside** the circle C.\n\nCorrect Answer: Option A.'
  },

  // =========================================================================
  // PART III: SHORT ANSWER (14 points total)
  // =========================================================================
  {
    id: 'math-2016-final-q18',
    courseId: 'math-1011',
    courseCode: 'Math 1011',
    year: '2016 Final',
    examType: 'final',
    questionType: 'multiple_choice',
    difficulty: 'easy',
    topic: 'Hyperbolic Functions: Exact Values',
    points: 1.5,
    question: 'Part III #1 (Short Answer): Find the exact simplified value of 3 cosh(ln 3).',
    options: [
      '4',
      '5',
      '10/3',
      '3'
    ],
    correctAnswer: 1,
    hint: 'Use cosh(x) = (eˣ + e⁻ˣ) / 2 with e^(ln 3) = 3 and e^(−ln 3) = 1/3.',
    explanation: 'Use the definition cosh(x) = (eˣ + e⁻ˣ) / 2:\ncosh(ln 3) = (e^(ln 3) + e^(−ln 3)) / 2 = (3 + 1/3) / 2 = (10/3) / 2 = 5/3.\n\nMultiply by 3:\n3 cosh(ln 3) = 3 × (5/3) = 5.\n\nCorrect Answer: Option B (5).'
  },
  {
    id: 'math-2016-final-q19',
    courseId: 'math-1011',
    courseCode: 'Math 1011',
    year: '2016 Final',
    examType: 'final',
    questionType: 'multiple_choice',
    difficulty: 'easy',
    topic: 'Composite Functions: Domain of (g ∘ f)',
    points: 1,
    question: 'Part III #2a (Short Answer): Let f(x) = x² + 1 and g(x) = √x. Find the domain of (g ∘ f)(x).',
    options: [
      '[0, ∞)',
      '[1, ∞)',
      'ℝ = (−∞, ∞)',
      'ℝ \\ {0}'
    ],
    correctAnswer: 2,
    hint: 'Compute (g ∘ f)(x) = √(x² + 1) and check when the expression under the radical is ≥ 0.',
    explanation: 'Compute the composition:\n(g ∘ f)(x) = g(f(x)) = √(x² + 1).\n\nFor every real number x, x² ≥ 0 ⇒ x² + 1 ≥ 1 > 0. The radicand is always strictly positive, so there are no restrictions on x.\nTherefore Dom(g ∘ f) = ℝ = (−∞, ∞).\n\nCorrect Answer: Option C (ℝ = (−∞, ∞)).'
  },
  {
    id: 'math-2016-final-q20',
    courseId: 'math-1011',
    courseCode: 'Math 1011',
    year: '2016 Final',
    examType: 'final',
    questionType: 'multiple_choice',
    difficulty: 'easy',
    topic: 'Composite Functions: Evaluation',
    points: 1,
    question: 'Part III #2b (Short Answer): Let f(x) = x² + 1 and g(x) = √x. Find the value of (f ∘ g)(0).',
    options: [
      '0',
      '1',
      '2',
      'Undefined'
    ],
    correctAnswer: 1,
    hint: 'Evaluate g(0) first, then plug that result into f.',
    explanation: '(f ∘ g)(0) = f(g(0)):\n1. g(0) = √0 = 0.\n2. f(0) = 0² + 1 = 1.\n\nCorrect Answer: Option B (1).'
  },
  {
    id: 'math-2016-final-q21',
    courseId: 'math-1011',
    courseCode: 'Math 1011',
    year: '2016 Final',
    examType: 'final',
    questionType: 'multiple_choice',
    difficulty: 'medium',
    topic: 'Polynomial Functions: Constructing from Zeros & Multiplicities',
    points: 2,
    question: 'Part III #3 (Short Answer): Find the polynomial function p(x) whose zeros are 3, −2, and −1 with multiplicities 1, 3, and 4 respectively, such that p(0) = 48.',
    options: [
      'p(x) = 2(x − 3)(x + 2)³(x + 1)⁴',
      'p(x) = −2(x − 3)(x + 2)³(x + 1)⁴',
      'p(x) = −2(x + 3)(x − 2)³(x − 1)⁴',
      'p(x) = −4(x − 3)(x + 2)³(x + 1)⁴'
    ],
    correctAnswer: 1,
    hint: 'Write p(x) = k(x − 3)(x + 2)³(x + 1)⁴ and solve for k using p(0) = 48.',
    explanation: 'From the zeros and multiplicities, write:\np(x) = k(x − 3)¹(x + 2)³(x + 1)⁴.\n\nSubstitute x = 0 and use p(0) = 48:\np(0) = k(0 − 3)(0 + 2)³(0 + 1)⁴ = k(−3)(8)(1) = −24k = 48\n⇒ k = 48 / (−24) = −2.\n\nTherefore:\np(x) = −2(x − 3)(x + 2)³(x + 1)⁴.\n\nCorrect Answer: Option B.'
  },
  {
    id: 'math-2016-final-q22',
    courseId: 'math-1011',
    courseCode: 'Math 1011',
    year: '2016 Final',
    examType: 'final',
    questionType: 'multiple_choice',
    difficulty: 'easy',
    topic: 'Inverse Functions: Exponential Functions',
    points: 1.5,
    question: 'Part III #4 (Short Answer): Find the inverse of the function f(x) = e^(x + 1).',
    options: [
      'f⁻¹(x) = ln x + 1',
      'f⁻¹(x) = ln(x − 1)',
      'f⁻¹(x) = ln x − 1',
      'f⁻¹(x) = e^(x − 1)'
    ],
    correctAnswer: 2,
    hint: 'Set y = e^(x + 1), take the natural logarithm of both sides, and solve for x.',
    explanation: 'Let y = e^(x + 1) (with y > 0).\n1. Take ln of both sides: ln y = x + 1.\n2. Solve for x: x = ln y − 1.\n3. Interchange x and y:\n   f⁻¹(x) = ln x − 1, for x > 0.\n\nCheck: f(f⁻¹(x)) = e^((ln x − 1) + 1) = e^(ln x) = x. ✓\n\nCorrect Answer: Option C.'
  },
  {
    id: 'math-2016-final-q23',
    courseId: 'math-1011',
    courseCode: 'Math 1011',
    year: '2016 Final',
    examType: 'final',
    questionType: 'multiple_choice',
    difficulty: 'easy',
    topic: 'Trigonometric Functions: Period',
    points: 1,
    question: 'Part III #5a (Short Answer): If f(x) = −2 cos 3x, find the period of f(x).',
    options: [
      'π/3',
      '2π/3',
      '3π/2',
      '6π'
    ],
    correctAnswer: 1,
    hint: 'For A cos(kx), the period is T = 2π / |k|.',
    explanation: 'In f(x) = −2 cos(3x), we have k = 3.\nThe period is:\nT = 2π / |k| = 2π / 3.\n\nCorrect Answer: Option B (2π/3).'
  },
  {
    id: 'math-2016-final-q24',
    courseId: 'math-1011',
    courseCode: 'Math 1011',
    year: '2016 Final',
    examType: 'final',
    questionType: 'multiple_choice',
    difficulty: 'easy',
    topic: 'Trigonometric Functions: Frequency',
    points: 1,
    question: 'Part III #5b (Short Answer): If f(x) = −2 cos 3x, find the frequency of f(x).',
    options: [
      '2π/3',
      '3',
      '3/(2π)',
      '1/(2π)'
    ],
    correctAnswer: 2,
    hint: 'Frequency is the reciprocal of the period: frequency = 1 / T.',
    explanation: 'From part (a), the period is T = 2π / 3.\nFrequency is the reciprocal of the period:\nFrequency = 1 / T = 1 / (2π/3) = 3 / (2π).\n\nCorrect Answer: Option C (3/(2π)).'
  },
  {
    id: 'math-2016-final-q25',
    courseId: 'math-1011',
    courseCode: 'Math 1011',
    year: '2016 Final',
    examType: 'final',
    questionType: 'multiple_choice',
    difficulty: 'medium',
    topic: 'Composite Functions: Commutativity Condition',
    points: 2,
    question: 'Part III #6 (Short Answer): If f(x) = 4x + 1 and g(x) = 3x + k, find the value of k for which (f ∘ g)(x) = (g ∘ f)(x).',
    options: [
      'k = 2/3',
      'k = 3/2',
      'k = 2',
      'k = 1/3'
    ],
    correctAnswer: 0,
    hint: 'Compute both f(g(x)) and g(f(x)), equate their constant terms, and solve for k.',
    explanation: 'Compute both compositions:\n• (f ∘ g)(x) = f(3x + k) = 4(3x + k) + 1 = 12x + 4k + 1.\n• (g ∘ f)(x) = g(4x + 1) = 3(4x + 1) + k = 12x + 3 + k.\n\nSet them equal:\n12x + 4k + 1 = 12x + 3 + k\n4k − k = 3 − 1\n3k = 2 ⇒ k = 2/3.\n\nCheck: both equal 12x + 11/3. ✓\n\nCorrect Answer: Option A (k = 2/3).'
  },
  {
    id: 'math-2016-final-q26',
    courseId: 'math-1011',
    courseCode: 'Math 1011',
    year: '2016 Final',
    examType: 'final',
    questionType: 'multiple_choice',
    difficulty: 'easy',
    topic: 'Complex Numbers: Principal Argument',
    points: 1.5,
    question: 'Part III #7a (Short Answer): Given the complex number z = −4 − 4√3 i, find the principal argument Arg(z).',
    options: [
      '−2π/3',
      '−π/3',
      '2π/3',
      '4π/3'
    ],
    correctAnswer: 0,
    hint: 'z lies in Quadrant III, and the principal argument must lie in (−π, π].',
    explanation: 'For z = −4 − 4√3 i, both x = −4 < 0 and y = −4√3 < 0, so z is in Quadrant III.\nReference angle:\nα = arctan(|−4√3| / |−4|) = arctan(√3) = π/3.\n\nIn Quadrant III, the angle inside (−π, π] is:\nArg(z) = −π + π/3 = −2π/3.\n(Equivalently, 4π/3 − 2π = −2π/3.)\n\nCorrect Answer: Option A (−2π/3).'
  },
  {
    id: 'math-2016-final-q27',
    courseId: 'math-1011',
    courseCode: 'Math 1011',
    year: '2016 Final',
    examType: 'final',
    questionType: 'multiple_choice',
    difficulty: 'easy',
    topic: 'Complex Numbers: Polar Form',
    points: 1.5,
    question: 'Part III #7b (Short Answer): Given the complex number z = −4 − 4√3 i, find the polar form of z (using the principal argument).',
    options: [
      'z = 8(cos(−2π/3) + i sin(−2π/3))',
      'z = 8(cos(2π/3) + i sin(2π/3))',
      'z = 4(cos(−2π/3) + i sin(−2π/3))',
      'z = 8(cos(−π/3) + i sin(−π/3))'
    ],
    correctAnswer: 0,
    hint: 'Find |z| = √((−4)² + (−4√3)²) and pair it with Arg(z) = −2π/3.',
    explanation: '1. Modulus:\n   |z| = √((−4)² + (−4√3)²) = √(16 + 48) = √64 = 8.\n2. Principal argument (from part a): Arg(z) = −2π/3.\n3. Polar form:\n   z = 8(cos(−2π/3) + i sin(−2π/3)).\n   (Note: 8(cos(4π/3) + i sin(4π/3)) is an equivalent polar form using a positive angle.)\n\nCheck: 8(−1/2 − i·√3/2) = −4 − 4√3 i. ✓\n\nCorrect Answer: Option A.'
  },

  // =========================================================================
  // PART IV: WORK OUT (14 points total)
  // =========================================================================
  {
    id: 'math-2016-final-q28',
    courseId: 'math-1011',
    courseCode: 'Math 1011',
    year: '2016 Final',
    examType: 'final',
    questionType: 'workout',
    difficulty: 'hard',
    topic: 'Analytic Geometry: Circle Tangent to a Line & Passing Through a Point',
    points: 4,
    question: 'Part IV #1 (Workout, 4 pts): Find the equation of the circle that passes through the point (2, 5) and is tangent to the line y = 3x − 2 at the point (1, 1).',
    options: [
      '(x + 49/2)² + (y − 19/2)² = 1445/2',
      '(x − 49/2)² + (y + 19/2)² = 1445/2',
      '(x + 49/2)² + (y − 19/2)² = 289/2',
      '(x − 1)² + (y − 1)² = 17'
    ],
    correctAnswer: 0,
    hint: 'Find the normal line to y = 3x − 2 at (1, 1) and intersect it with the perpendicular bisector of the chord connecting (1, 1) and (2, 5).',
    explanation: 'Full Worked Solution:\n1. Center C(h, k) lies on the normal line at the tangency point (1, 1):\n   The tangent line y = 3x − 2 has slope m_t = 3, so the normal has slope m_n = −1/3:\n   (k − 1)/(h − 1) = −1/3  ⇒  3k − 3 = −h + 1  ⇒  h + 3k = 4.   (Eq. 1)\n\n2. Center C(h, k) is equidistant from (1, 1) and (2, 5):\n   (h − 1)² + (k − 1)² = (h − 2)² + (k − 5)²\n   h² − 2h + 1 + k² − 2k + 1 = h² − 4h + 4 + k² − 10k + 25\n   2h + 8k = 27  ⇒  h + 4k = 27/2.   (Eq. 2)\n\n3. Subtract Eq. 1 from Eq. 2:\n   k = 27/2 − 4 = 19/2.\n   Substitute back into Eq. 1:\n   h = 4 − 3(19/2) = 8/2 − 57/2 = −49/2.\n\n4. Compute radius squared:\n   r² = (−49/2 − 1)² + (19/2 − 1)² = (−51/2)² + (17/2)² = (2601 + 289)/4 = 2890/4 = 1445/2.\n   (Check (2, 5): (−49/2 − 2)² + (19/2 − 5)² = (−53/2)² + (9/2)² = (2809 + 81)/4 = 2890/4 = 1445/2. ✓)\n\nEquation of the circle:\n(x + 49/2)² + (y − 19/2)² = 1445/2.\n\nCorrect Answer: Option A.'
  },
  {
    id: 'math-2016-final-q29',
    courseId: 'math-1011',
    courseCode: 'Math 1011',
    year: '2016 Final',
    examType: 'final',
    questionType: 'workout',
    difficulty: 'easy',
    topic: 'Rational Functions: Domain',
    points: 1,
    question: 'Part IV #2a (Workout, 1 pt): Given the rational function f(x) = 2x² / (x² − 1), find the domain of f.',
    options: [
      'ℝ \\ {−1, 1}',
      'ℝ \\ {1}',
      'ℝ \\ {0}',
      'ℝ'
    ],
    correctAnswer: 0,
    hint: 'Set the denominator x² − 1 equal to zero and exclude those values from ℝ.',
    explanation: 'Set the denominator equal to zero:\nx² − 1 = 0 ⇒ (x − 1)(x + 1) = 0 ⇒ x = −1 or x = 1.\n\nTherefore, the domain is all real numbers except −1 and 1:\nDom(f) = ℝ \\ {−1, 1}.\n\nCorrect Answer: Option A.'
  },
  {
    id: 'math-2016-final-q30',
    courseId: 'math-1011',
    courseCode: 'Math 1011',
    year: '2016 Final',
    examType: 'final',
    questionType: 'workout',
    difficulty: 'easy',
    topic: 'Rational Functions: Intercepts',
    points: 1,
    question: 'Part IV #2b (Workout, 1 pt): Given the rational function f(x) = 2x² / (x² − 1), find the x- and y-intercepts of f.',
    options: [
      'x-intercept: (0, 0);  y-intercept: (0, 0)',
      'x-intercepts: (−1, 0), (1, 0);  y-intercept: (0, 2)',
      'x-intercept: (2, 0);  y-intercept: (0, −1)',
      'No x-intercept;  y-intercept: (0, 0)'
    ],
    correctAnswer: 0,
    hint: 'Set the numerator 2x² = 0 for the x-intercept and evaluate f(0) for the y-intercept.',
    explanation: '• x-intercept: set f(x) = 0 ⇒ 2x² / (x² − 1) = 0 ⇒ 2x² = 0 ⇒ x = 0. Thus the only x-intercept is (0, 0).\n• y-intercept: evaluate f(0) = 2(0)² / (0² − 1) = 0 / (−1) = 0. Thus the y-intercept is (0, 0).\n\nCorrect Answer: Option A.'
  },
  {
    id: 'math-2016-final-q31',
    courseId: 'math-1011',
    courseCode: 'Math 1011',
    year: '2016 Final',
    examType: 'final',
    questionType: 'workout',
    difficulty: 'medium',
    topic: 'Rational Functions: Vertical & Horizontal Asymptotes',
    points: 2,
    question: 'Part IV #2c (Workout, 2 pts): Given the rational function f(x) = 2x² / (x² − 1), find all asymptotes of f.',
    options: [
      'VA: x = −1 and x = 1;  HA: y = 0;  OA: none',
      'VA: x = −1 and x = 1;  HA: y = 2;  OA: none',
      'VA: x = 1 only;  HA: y = 2;  OA: none',
      'VA: x = ±1;  HA: none;  OA: y = 2x'
    ],
    correctAnswer: 1,
    hint: 'There are no common factors between 2x² and (x−1)(x+1). For the HA, compare degrees and divide leading coefficients.',
    explanation: 'Since 2x² and (x − 1)(x + 1) share no common factors:\n• Vertical asymptotes (VA): set denominator to zero ⇒ x = −1 and x = 1.\n• Horizontal asymptote (HA): degree of numerator (2) equals degree of denominator (2), so HA is the ratio of leading coefficients:\n  y = 2 / 1 = 2.\n• Oblique asymptote (OA): none (since a horizontal asymptote exists).\n\nCorrect Answer: Option B.'
  },
  {
    id: 'math-2016-final-q32',
    courseId: 'math-1011',
    courseCode: 'Math 1011',
    year: '2016 Final',
    examType: 'final',
    questionType: 'workout',
    difficulty: 'medium',
    topic: 'Rational Functions: Sketch & Symmetry Analysis',
    points: 2,
    question: 'Part IV #2d (Workout, 2 pts): Which statement accurately describes the sketch of f(x) = 2x² / (x² − 1)?',
    options: [
      'Odd function with one branch crossing y = 2 at x = 0',
      'Even function with three branches: above y = 2 for |x| > 1 (approaching +∞ as x → ±1±), and below or touching (0, 0) for −1 < x < 1 (approaching −∞ as x → ±1∓)',
      'Even function with three branches: below y = 2 for |x| > 1 and positive for −1 < x < 1',
      'Two branches separated only by x = 0, approaching y = 0'
    ],
    correctAnswer: 1,
    hint: 'Check symmetry f(−x) = f(x) and rewrite f(x) = 2 + 2/(x² − 1) to find the sign of each branch.',
    explanation: 'Full Sketch Analysis:\n1. Symmetry: f(−x) = 2(−x)² / ((−x)² − 1) = f(x), so f is **even** (symmetric about the y-axis).\n2. Rewrite: f(x) = 2 + 2 / (x² − 1).\n3. Outer branches (x < −1 and x > 1): x² − 1 > 0 ⇒ 2/(x² − 1) > 0, so f(x) > 2. Both branches stay strictly **above** the horizontal asymptote y = 2, rising to +∞ near x = −1⁻ and x = 1⁺.\n4. Middle branch (−1 < x < 1): x² − 1 < 0 ⇒ f(x) ≤ 0. The graph opens downward from its peak (local maximum) at (0, 0), falling to −∞ as x → −1⁺ and x → 1⁻.\n5. Does f cross HA y = 2? 2x²/(x² − 1) = 2 ⇒ 2x² = 2x² − 2 ⇒ 0 = −2 (never crosses).\n\nCorrect Answer: Option B.'
  },
  {
    id: 'math-2016-final-q33',
    courseId: 'math-1011',
    courseCode: 'Math 1011',
    year: '2016 Final',
    examType: 'final',
    questionType: 'workout',
    difficulty: 'medium',
    topic: 'Polynomial Functions: Complex Conjugate Root Theorem',
    points: 4,
    question: 'Part IV #3 (Workout, 4 pts): Suppose that 1 − i is a root of the polynomial function f(x) = x³ − 3x² + ax + b, where a, b ∈ ℝ. Find the remaining two roots of f(x) and the values of a and b.',
    options: [
      'Remaining roots: 1 + i and 1;  a = 4, b = −2',
      'Remaining roots: 1 + i and −1;  a = 2, b = 2',
      'Remaining roots: −1 + i and 1;  a = −4, b = 2',
      'Remaining roots: 1 + i and 2;  a = 6, b = −4'
    ],
    correctAnswer: 0,
    hint: 'Since coefficients are real, the conjugate 1 + i must also be a root. Multiply (x − (1−i))(x − (1+i)) and divide into f(x) or use Vieta\'s sum of roots.',
    explanation: 'Full Worked Solution:\n1. By the Complex Conjugate Root Theorem, since f(x) has real coefficients (a, b ∈ ℝ) and 1 − i is a root, its conjugate **1 + i** must also be a root.\n\n2. Form the quadratic factor from the conjugate pair:\n   [x − (1 − i)][x − (1 + i)] = [(x − 1) + i][(x − 1) − i]\n                              = (x − 1)² − i²\n                              = (x² − 2x + 1) + 1\n                              = x² − 2x + 2.\n\n3. Find the third root r₃ using Vieta\'s formula (sum of roots = −(−3)/1 = 3):\n   (1 − i) + (1 + i) + r₃ = 3  ⇒  2 + r₃ = 3  ⇒  r₃ = 1.\n\n4. Expand f(x) to find a and b:\n   f(x) = (x² − 2x + 2)(x − 1)\n        = x³ − x² − 2x² + 2x + 2x − 2\n        = x³ − 3x² + 4x − 2.\n\nComparing coefficients with x³ − 3x² + ax + b gives **a = 4** and **b = −2**.\n\nCorrect Answer: Option A (Remaining roots: 1 + i and 1; a = 4, b = −2).'
  }
];
