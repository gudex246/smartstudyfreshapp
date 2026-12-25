import { ExamQuestion } from '../types';

/**
 * Haramaya University - College of Natural and Computational Sciences
 * Department of Mathematics
 * Final Exam: Mathematics for Natural Sciences (Math 1011) - June 26, 2023 (2015 E.C.)
 * Complete Exam (34 interactive items covering all 4 parts:
 *   Part I:   True/False (Q1-Q8, 1 pt each = 8 pts)
 *   Part II:  Multiple Choice (Q9-Q20 / #1-#12, 1 pt each = 12 pts)
 *   Part III: Short Answer (Q21-Q27 / #1, #2, #3a, #3b, #4, #5a, #5b, 1.5 pts each = 10.5 pts)
 *   Part IV:  Work Out (Q28-Q34 / #1, #2a-#2d, #3, #4 = 20 pts)
 * )
 * Answers, hints, and rigorous step-by-step explanations in English only.
 */
export const MATH_2015_FINAL_QUESTIONS: ExamQuestion[] = [
  // =========================================================================
  // PART I: TRUE / FALSE (1 pt each)
  // =========================================================================
  {
    id: 'math-2015-final-q1',
    courseId: 'math-1011',
    courseCode: 'Math 1011',
    year: '2015 Final',
    examType: 'final',
    questionType: 'true_false',
    difficulty: 'easy',
    topic: 'Analytic Geometry: Coinciding Lines',
    points: 1,
    question: 'Part I #1 (True/False): The two lines are coinciding lines when they have the same slope and the same y-intercepts.',
    options: ['True', 'False'],
    correctAnswer: 0,
    hint: 'Compare the slope-intercept equations y = m₁x + b₁ and y = m₂x + b₂ when m₁ = m₂ and b₁ = b₂.',
    explanation: 'A non-vertical line is uniquely determined by its slope m and its y-intercept b via y = mx + b. If two lines have both the same slope (m₁ = m₂) and the same y-intercept (b₁ = b₂), their equations are identical and every point on one line also lies on the other, so the lines coincide.\n\nCorrect Answer: Option A (True).'
  },
  {
    id: 'math-2015-final-q2',
    courseId: 'math-1011',
    courseCode: 'Math 1011',
    year: '2015 Final',
    examType: 'final',
    questionType: 'true_false',
    difficulty: 'easy',
    topic: 'Complex Numbers: Argument of Reciprocal',
    points: 1,
    question: 'Part I #2 (True/False): If θ is an argument of the non-zero complex number z, then −θ is an argument of 1/z.',
    options: ['True', 'False'],
    correctAnswer: 0,
    hint: 'Write z in polar/exponential form z = r·e^(iθ) and take its reciprocal 1/z.',
    explanation: 'For any non-zero complex number z = r·e^(iθ) with r > 0 and argument θ, the reciprocal is:\n1/z = (1/r)·e^(−iθ) = (1/r)[cos(−θ) + i·sin(−θ)].\nBecause the exponential angle is −θ, −θ is indeed an argument of 1/z. (Note: the statement says "an argument", which holds for every θ including θ = π.)\n\nCorrect Answer: Option A (True).'
  },
  {
    id: 'math-2015-final-q3',
    courseId: 'math-1011',
    courseCode: 'Math 1011',
    year: '2015 Final',
    examType: 'final',
    questionType: 'true_false',
    difficulty: 'easy',
    topic: 'Functions & Relations: Definition of a Function',
    points: 1,
    question: 'Part I #3 (True/False): A function is a relation in which each element of the range corresponds to exactly one element of the domain.',
    options: ['True', 'False'],
    correctAnswer: 1,
    hint: 'Check whether the definition assigns each domain element to a unique range element, or the reverse.',
    explanation: 'The statement reverses the roles of domain and range. By definition, a function is a relation in which each element of the **domain** corresponds to exactly one element of the **range/codomain**. A function like f(x) = x² is still a function even though the range element 4 corresponds to two domain elements (−2 and 2). The condition stated describes an injective (one-to-one) relation, not a general function.\n\nCorrect Answer: Option B (False).'
  },
  {
    id: 'math-2015-final-q4',
    courseId: 'math-1011',
    courseCode: 'Math 1011',
    year: '2015 Final',
    examType: 'final',
    questionType: 'true_false',
    difficulty: 'easy',
    topic: 'Complex Numbers: Complex Conjugate',
    points: 1,
    question: 'Part I #4 (True/False): There is no complex number that is equal to its conjugate.',
    options: ['True', 'False'],
    correctAnswer: 1,
    hint: 'Test a purely real complex number such as z = 4 + 0i.',
    explanation: 'Let z = a + bi where a, b ∈ ℝ. Its conjugate is z̄ = a − bi. Setting z = z̄ gives a + bi = a − bi ⇒ 2bi = 0 ⇒ b = 0. Thus every real number (viewed as a complex number a + 0i, such as z = 4) is equal to its own conjugate.\n\nCorrect Answer: Option B (False).'
  },
  {
    id: 'math-2015-final-q5',
    courseId: 'math-1011',
    courseCode: 'Math 1011',
    year: '2015 Final',
    examType: 'final',
    questionType: 'true_false',
    difficulty: 'easy',
    topic: 'Hyperbolic Functions: Domain of csch(x)',
    points: 1,
    question: 'Part I #5 (True/False): The domain of csch x is the set of real numbers.',
    options: ['True', 'False'],
    correctAnswer: 1,
    hint: 'Recall that csch x = 1 / sinh x and check where sinh x = 0.',
    explanation: 'By definition, csch x = 1 / sinh x = 2 / (eˣ − e⁻ˣ). The denominator vanishes when eˣ = e⁻ˣ, i.e., e^(2x) = 1 ⇒ x = 0. Therefore csch(0) is undefined, and the true domain is ℝ \\ {0}, not all real numbers.\n\nCorrect Answer: Option B (False).'
  },
  {
    id: 'math-2015-final-q6',
    courseId: 'math-1011',
    courseCode: 'Math 1011',
    year: '2015 Final',
    examType: 'final',
    questionType: 'true_false',
    difficulty: 'easy',
    topic: 'Functions & Relations: Range and Codomain',
    points: 1,
    question: 'Part I #6 (True/False): The range of a relation is always a subset of the codomain.',
    options: ['True', 'False'],
    correctAnswer: 0,
    hint: 'If a relation R is defined from set A to set B (R ⊆ A × B), where do the second coordinates lie?',
    explanation: 'A relation R from domain-side set A to codomain B is a subset of A × B. The range of R is the set of all actual second components: Ran(R) = {y ∈ B : (x, y) ∈ R}. Every element of Ran(R) belongs to B, so Ran(R) ⊆ B always holds.\n\nCorrect Answer: Option A (True).'
  },
  {
    id: 'math-2015-final-q7',
    courseId: 'math-1011',
    courseCode: 'Math 1011',
    year: '2015 Final',
    examType: 'final',
    questionType: 'true_false',
    difficulty: 'easy',
    topic: 'Composite Functions: Domain',
    points: 1,
    question: 'Part I #7 (True/False): The domain of a composite function (f ∘ g)(x) is a subset of the domain of g(x).',
    options: ['True', 'False'],
    correctAnswer: 0,
    hint: 'For f(g(x)) to be defined, g(x) must first be defined.',
    explanation: 'By definition, Dom(f ∘ g) = {x ∈ Dom(g) : g(x) ∈ Dom(f)}. Every x in the domain of f ∘ g must already belong to Dom(g) (with the additional requirement that g(x) lies in Dom(f)). Therefore Dom(f ∘ g) ⊆ Dom(g).\n\nCorrect Answer: Option A (True).'
  },
  {
    id: 'math-2015-final-q8',
    courseId: 'math-1011',
    courseCode: 'Math 1011',
    year: '2015 Final',
    examType: 'final',
    questionType: 'true_false',
    difficulty: 'easy',
    topic: 'Polynomial Functions: Real Zeros of Odd Degree',
    points: 1,
    question: 'Part I #8 (True/False): A polynomial function of degree 3 has at least one real zero.',
    options: ['True', 'False'],
    correctAnswer: 0,
    hint: 'Think about end behavior as x → ±∞ or how non-real complex roots pair up.',
    explanation: 'Any polynomial of odd degree with real coefficients approaches opposite infinities as x → +∞ and x → −∞. By the Intermediate Value Theorem, its continuous graph must cross the x-axis at least once. Equivalently, by the Complex Conjugate Root Theorem, non-real roots occur in conjugate pairs, so a degree-3 polynomial has either 1 or 3 real zeros—always at least one.\n\nCorrect Answer: Option A (True).'
  },

  // =========================================================================
  // PART II: MULTIPLE CHOICE (1 pt each)
  // =========================================================================
  {
    id: 'math-2015-final-q9',
    courseId: 'math-1011',
    courseCode: 'Math 1011',
    year: '2015 Final',
    examType: 'final',
    questionType: 'multiple_choice',
    difficulty: 'medium',
    topic: 'Complex Numbers: Polar & Exponential Forms',
    points: 1,
    question: 'Part II #1: Which of the following is NOT true about the complex number z = −√3 − i?',
    options: [
      'Arg(z) = −5π/6',
      'z = −2(−cos(5π/6) + i sin(5π/6))',
      'z = 2(cos(7π/6) + i sin(7π/6))',
      'z² = 4e^(−5π/6)'
    ],
    correctAnswer: 3,
    hint: 'Find r = |z| and θ = Arg(z) in Quadrant III, then evaluate each expression—especially z² = r²·e^(i·2θ).',
    explanation: 'For z = −√3 − i (Quadrant III):\n• Modulus: r = √((−√3)² + (−1)²) = √(3 + 1) = 2.\n• Reference angle: α = arctan(1/√3) = π/6.\n• Standard angle in QIII: θ = π + π/6 = 7π/6; principal argument: Arg(z) = 7π/6 − 2π = −5π/6.\n\nCheck each option:\n• A: Arg(z) = −5π/6 is TRUE.\n• B: −2(−cos(5π/6) + i sin(5π/6)) = 2cos(5π/6) − 2i sin(5π/6) = 2(−√3/2) − 2i(1/2) = −√3 − i. TRUE.\n• C: 2(cos(7π/6) + i sin(7π/6)) = 2(−√3/2 − i/2) = −√3 − i. TRUE.\n• D: z² = (2e^(−5πi/6))² = 4e^(−5πi/3) = 4e^(iπ/3) = 2 + 2√3 i. Option D writes 4e^(−5π/6), which is FALSE both because the imaginary unit i is missing and because the angle was not doubled.\n\nNote on the scanned paper: although the handwritten sheet shows a checkmark on C alongside a red "D" note, Option C equals −√3 − i exactly and Option D is the mathematically false statement.\n\nCorrect Answer: Option D.'
  },
  {
    id: 'math-2015-final-q10',
    courseId: 'math-1011',
    courseCode: 'Math 1011',
    year: '2015 Final',
    examType: 'final',
    questionType: 'multiple_choice',
    difficulty: 'medium',
    topic: 'Rational Functions: Zeros, Holes, and Asymptotes',
    points: 1,
    question: 'Part II #2: Which of the following is true about the rational function f(x) = (x² − 2x − 3) / (1 − x²)?',
    options: [
      'f has zeros at x = 3 and x = −1',
      'f has vertical asymptotes at x = ±1',
      'f has horizontal asymptote y = −1',
      'f crosses its horizontal asymptote at x = 2'
    ],
    correctAnswer: 2,
    hint: 'Factor numerator and denominator first to spot any removable discontinuity (hole).',
    explanation: 'Factor both numerator and denominator:\nf(x) = (x − 3)(x + 1) / [−(x − 1)(x + 1)].\nFor x ≠ −1, the factor (x + 1) cancels, giving f(x) = (3 − x) / (x − 1).\n\nCheck each option:\n• A is FALSE: x = −1 is a hole (not in the domain), so the only zero is x = 3.\n• B is FALSE: the only vertical asymptote is x = 1; x = −1 is a removable discontinuity.\n• C is TRUE: since numerator and denominator both have degree 2, the horizontal asymptote is the ratio of leading coefficients: y = 1 / (−1) = −1.\n• D is FALSE: solving (3 − x)/(x − 1) = −1 gives 3 − x = −x + 1 ⇒ 3 = 1, which has no solution.\n\nCorrect Answer: Option C.'
  },
  {
    id: 'math-2015-final-q11',
    courseId: 'math-1011',
    courseCode: 'Math 1011',
    year: '2015 Final',
    examType: 'final',
    questionType: 'multiple_choice',
    difficulty: 'medium',
    topic: 'Analytic Geometry: Lines and Distance Formula',
    points: 1,
    question: 'Part II #3: All of the following are true about the line L: 2y − 4x + 14 = 0 EXCEPT:',
    options: [
      'The line x + 2y + 2 = 0 is perpendicular to L',
      'The point P(6, 5) is on L',
      'The line 2x − y + 2 = 0 is parallel to L',
      'The distance from P(1, −1) to L is 2√5'
    ],
    correctAnswer: 3,
    hint: 'Rewrite L as y = 2x − 7 and apply the point-to-line distance formula d = |Ax₀ + By₀ + C| / √(A² + B²).',
    explanation: 'Rewrite L in slope-intercept form: 2y = 4x − 14 ⇒ y = 2x − 7, so its slope is m_L = 2.\n\nCheck each statement:\n• A: x + 2y + 2 = 0 ⇒ y = −(1/2)x − 1. Slope product 2 × (−1/2) = −1 ⇒ perpendicular. TRUE.\n• B: Substitute (6, 5): 2(5) − 4(6) + 14 = 10 − 24 + 14 = 0 ⇒ on L. TRUE.\n• C: 2x − y + 2 = 0 ⇒ y = 2x + 2. Same slope (2), different y-intercept ⇒ parallel. TRUE.\n• D: Distance from P(1, −1) to −4x + 2y + 14 = 0 is:\n  d = |−4(1) + 2(−1) + 14| / √((−4)² + 2²) = |8| / √20 = 8 / (2√5) = 4√5 / 5 ≠ 2√5. FALSE.\n\nCorrect Answer: Option D.'
  },
  {
    id: 'math-2015-final-q12',
    courseId: 'math-1011',
    courseCode: 'Math 1011',
    year: '2015 Final',
    examType: 'final',
    questionType: 'multiple_choice',
    difficulty: 'easy',
    topic: 'Exponential Functions: Domain, Range, and Asymptotes',
    points: 1,
    question: 'Part II #4: Which one of the following is NOT true about the function f(x) = 5^(1−x) − 1?',
    options: [
      'Domain of f is (−∞, ∞)',
      'x-intercept of f is 1',
      'Range of f is (−∞, −1]',
      'f has horizontal asymptote at y = −1'
    ],
    correctAnswer: 2,
    hint: 'Recall that 5^(1−x) is strictly positive for every real number x.',
    explanation: 'Analyze f(x) = 5^(1−x) − 1:\n• A: Exponential functions are defined for all real x, so domain is (−∞, ∞). TRUE.\n• B: Set f(x) = 0 ⇒ 5^(1−x) = 1 = 5⁰ ⇒ 1 − x = 0 ⇒ x = 1. TRUE.\n• C: Since 5^(1−x) > 0 for all x ∈ ℝ, we have f(x) = 5^(1−x) − 1 > −1. The true range is (−1, ∞), NOT (−∞, −1]. FALSE.\n• D: As x → +∞, 5^(1−x) → 0, so f(x) → −1. Horizontal asymptote is y = −1. TRUE.\n\nCorrect Answer: Option C.'
  },
  {
    id: 'math-2015-final-q13',
    courseId: 'math-1011',
    courseCode: 'Math 1011',
    year: '2015 Final',
    examType: 'final',
    questionType: 'multiple_choice',
    difficulty: 'medium',
    topic: 'Analytic Geometry: Tangent Line to a Circle',
    points: 1,
    question: 'Part II #5: Given the equation of a circle (x + 1)² + (y − 1)² = 13, which of the following equations represents a line tangent to the circle?',
    options: [
      '2y + 3x + 4 = 0',
      '2y + 3x + 8 = 0',
      '2y − 3x + 4 = 0',
      '2y − 3x + 8 = 0'
    ],
    correctAnswer: 3,
    hint: 'A line is tangent to a circle if and only if the distance from the circle\'s center (−1, 1) to the line equals the radius r = √13.',
    explanation: 'The circle (x + 1)² + (y − 1)² = 13 has center C(−1, 1) and radius r = √13.\nCompute the distance d(C, L) = |Ax₀ + By₀ + C| / √(A² + B²) for each option (note √(A² + B²) = √(9 + 4) = √13 in all four):\n• A: |3(−1) + 2(1) + 4| / √13 = 3 / √13 ≠ √13.\n• B: |3(−1) + 2(1) + 8| / √13 = 7 / √13 ≠ √13.\n• C: |−3(−1) + 2(1) + 4| / √13 = 9 / √13 ≠ √13.\n• D: |−3(−1) + 2(1) + 8| / √13 = |3 + 2 + 8| / √13 = 13 / √13 = √13 = r. TANGENT!\n\nCorrect Answer: Option D.'
  },
  {
    id: 'math-2015-final-q14',
    courseId: 'math-1011',
    courseCode: 'Math 1011',
    year: '2015 Final',
    examType: 'final',
    questionType: 'multiple_choice',
    difficulty: 'easy',
    topic: 'Complex Numbers: Polar to Rectangular Conversion',
    points: 1,
    question: 'Part II #6: If z is a complex number such that |z| = 4 and Arg(z) = 2π/3, then z is equal to:',
    options: [
      '2i − 2√3',
      '2 − 2√3 i',
      '2√3 − 2i',
      '2√3 i − 2'
    ],
    correctAnswer: 3,
    hint: 'Use z = |z|(cos θ + i sin θ) with cos(2π/3) = −1/2 and sin(2π/3) = √3/2.',
    explanation: 'Convert from polar form to rectangular form:\nz = |z|(cos(2π/3) + i sin(2π/3))\n  = 4(−1/2 + i·√3/2)\n  = −2 + 2√3 i\n  = 2√3 i − 2.\n\nNotice the order of terms in Option D: 2√3 i − 2 matches −2 + 2√3 i exactly (real part −2, imaginary part +2√3).\n\nCorrect Answer: Option D.'
  },
  {
    id: 'math-2015-final-q15',
    courseId: 'math-1011',
    courseCode: 'Math 1011',
    year: '2015 Final',
    examType: 'final',
    questionType: 'multiple_choice',
    difficulty: 'easy',
    topic: 'Polynomial Functions: Factor Theorem & Turning Points',
    points: 1,
    question: 'Part II #7: Which one of the following is necessarily true about the polynomial function p(x) = 6x⁵ − 2x⁴ + 4x − 8?',
    options: [
      'p(x) has at most 5 turning points',
      'p(x) has at least 5 zeros in the complex numbers',
      'x − 1 is a factor of p(x)',
      '−1 is a zero of p(x)'
    ],
    correctAnswer: 2,
    hint: 'Apply the Factor Theorem by evaluating p(1) and p(−1).',
    explanation: 'Evaluate the statements for p(x) = 6x⁵ − 2x⁴ + 4x − 8 (degree 5):\n• A is FALSE: a degree-n polynomial has at most n − 1 turning points, so at most 4 (not 5).\n• B is NOT the intended/standard true statement: by the Fundamental Theorem of Algebra, p(x) has *exactly* 5 complex zeros counting multiplicity (at most 5 distinct zeros); the wording "at least 5" is misleading because it cannot have more than 5.\n• C is TRUE: by the Factor Theorem, p(1) = 6(1)⁵ − 2(1)⁴ + 4(1) − 8 = 6 − 2 + 4 − 8 = 0, so (x − 1) is definitely a factor of p(x).\n• D is FALSE: p(−1) = −6 − 2 − 4 − 8 = −20 ≠ 0.\n\nCorrect Answer: Option C.'
  },
  {
    id: 'math-2015-final-q16',
    courseId: 'math-1011',
    courseCode: 'Math 1011',
    year: '2015 Final',
    examType: 'final',
    questionType: 'multiple_choice',
    difficulty: 'easy',
    topic: 'Logarithmic Functions: Properties and Monotonicity',
    points: 1,
    question: 'Part II #8: Which one of the following is NOT true about the function f(x) = logₐ(x − 2), where a > 0 and a ≠ 1?',
    options: [
      'f has x-intercept at x = 3',
      'f has vertical asymptote at x = 2',
      'f is an increasing function if 0 < a < 1',
      'f is negative if 0 < a < 1 and x > 3'
    ],
    correctAnswer: 2,
    hint: 'Compare the graph behavior of logₐ(x) when a > 1 versus when 0 < a < 1.',
    explanation: 'Analyze f(x) = logₐ(x − 2):\n• A: f(3) = logₐ(3 − 2) = logₐ(1) = 0, so the x-intercept is x = 3. TRUE.\n• B: The argument x − 2 → 0⁺ as x → 2⁺, giving a vertical asymptote at x = 2. TRUE.\n• C: When 0 < a < 1, the logarithm function logₐ(u) is strictly **decreasing**, NOT increasing. FALSE.\n• D: When 0 < a < 1 and x > 3, we have x − 2 > 1, so logₐ(x − 2) < logₐ(1) = 0 (negative). TRUE.\n\nCorrect Answer: Option C.'
  },
  {
    id: 'math-2015-final-q17',
    courseId: 'math-1011',
    courseCode: 'Math 1011',
    year: '2015 Final',
    examType: 'final',
    questionType: 'multiple_choice',
    difficulty: 'easy',
    topic: 'Relations: Membership Testing',
    points: 1,
    question: 'Part II #9: Let R be a relation given by R = {(a, b) ∈ ℕ × ℕ : a = b − 2, b > 6}. Which of the following does NOT belong to R (i.e., is not a subset of R)?',
    options: [
      '{(6, 8), (10, 12), (14, 16), (22, 24)}',
      '{(5, 7), (7, 9), (9, 11), (17, 19), (12, 13), (47, 49)}',
      '{(8, 10)}',
      '{(11, 13), (16, 18), (15, 17), (21, 23)}'
    ],
    correctAnswer: 1,
    hint: 'Check every ordered pair (a, b) to verify both b > 6 and b − a = 2.',
    explanation: 'A pair (a, b) belongs to R if and only if a, b ∈ ℕ, b > 6, and a = b − 2 (equivalently b − a = 2).\n• A: 8−6=2, 12−10=2, 16−14=2, 24−22=2, and all b > 6. All belong to R.\n• B: Check **(12, 13)**: 13 − 2 = 11 ≠ 12! Thus (12, 13) ∉ R, so this set is NOT a subset of R.\n• C: 10 − 2 = 8 and 10 > 6. Belongs to R.\n• D: 13−11=2, 18−16=2, 17−15=2, 23−21=2, and all b > 6. All belong to R.\n\nCorrect Answer: Option B.'
  },
  {
    id: 'math-2015-final-q18',
    courseId: 'math-1011',
    courseCode: 'Math 1011',
    year: '2015 Final',
    examType: 'final',
    questionType: 'multiple_choice',
    difficulty: 'medium',
    topic: 'Complex Numbers: De Moivre\'s Theorem & Principal Argument',
    points: 1,
    question: 'Part II #10: What is the principal argument of the complex number (1 + √3 i)¹⁶?',
    options: [
      '−2π/3',
      'π/3',
      '2π/3',
      '5π/3'
    ],
    correctAnswer: 0,
    hint: 'Write 1 + √3 i in polar form, multiply the angle by 16, and reduce into the principal interval (−π, π].',
    explanation: 'Let w = 1 + √3 i.\n• |w| = √(1² + (√3)²) = 2.\n• Arg(w) = arctan(√3 / 1) = π/3 (Quadrant I).\n\nBy De Moivre\'s Theorem:\nw¹⁶ = 2¹⁶ [cos(16π/3) + i sin(16π/3)].\n\nReduce 16π/3 modulo 2π to land in (−π, π]:\n16π/3 = 18π/3 − 2π/3 = 6π − 2π/3 ≡ −2π/3 (since 6π = 3 × 2π).\nBecause −π < −2π/3 ≤ π, the principal argument is −2π/3.\n\nCorrect Answer: Option A.'
  },
  {
    id: 'math-2015-final-q19',
    courseId: 'math-1011',
    courseCode: 'Math 1011',
    year: '2015 Final',
    examType: 'final',
    questionType: 'multiple_choice',
    difficulty: 'medium',
    topic: 'Complex Numbers: Solving Complex Equations',
    points: 1,
    question: 'Part II #11: What is the value of (x, y) that satisfies the complex equation 1/(x + yi) − 1/(1 + i) = i, for x, y ∈ ℝ?',
    options: [
      '(1, 1)',
      '(−1, −1)',
      '(1, −1)',
      '(−1, 1)'
    ],
    correctAnswer: 2,
    hint: 'Isolate 1/(x + yi), rationalize 1/(1 + i), then take the reciprocal.',
    explanation: 'Isolate 1/(x + yi):\n1/(x + yi) = i + 1/(1 + i).\n\nRationalize 1/(1 + i):\n1/(1 + i) = (1 − i) / [(1 + i)(1 − i)] = (1 − i) / 2.\n\nAdd i:\n1/(x + yi) = i + (1 − i)/2 = (2i + 1 − i)/2 = (1 + i)/2.\n\nTake the reciprocal:\nx + yi = 2 / (1 + i) = 2(1 − i) / (1² + 1²) = 2(1 − i)/2 = 1 − i.\n\nEquating real and imaginary parts gives x = 1 and y = −1, so (x, y) = (1, −1).\n\nCorrect Answer: Option C.'
  },
  {
    id: 'math-2015-final-q20',
    courseId: 'math-1011',
    courseCode: 'Math 1011',
    year: '2015 Final',
    examType: 'final',
    questionType: 'multiple_choice',
    difficulty: 'medium',
    topic: 'Functions: One-to-One Correspondence (Bijection)',
    points: 1,
    question: 'Part II #12: Which of the following functions is a one-to-one correspondence (bijection)?',
    options: [
      'f: [1, ∞) → [1, ∞) defined by f(x) = |x − 1|',
      'f: [1, ∞) → [0, ∞) defined by f(x) = (x − 1)²',
      'f: ℝ → ℝ⁺ defined by f(x) = eˣ',
      'f: [1, ∞) → [0, ∞) defined by f(x) = (x − 1)² + 1'
    ],
    correctAnswer: 1,
    hint: 'Check that the function is well-defined into its codomain, one-to-one (injective), and onto (surjective).',
    explanation: 'Check each function:\n• A: f(1) = |1 − 1| = 0, which is not even in the stated codomain [1, ∞). Not a valid bijection.\n• B: For x ∈ [1, ∞), x − 1 ≥ 0, so f(x) = (x − 1)² is strictly increasing (one-to-one). For any y ∈ [0, ∞), setting x = 1 + √y ∈ [1, ∞) gives f(x) = y (onto). Thus B is a bijection!\n• C: On the exam paper, ℝ⁺ is treated as [0, ∞) (non-negative reals), so f(x) = eˣ > 0 misses 0 and is marked NOT onto. (Note: under the alternative convention ℝ⁺ = (0, ∞), eˣ would also be a bijection.)\n• D: Since (x − 1)² ≥ 0, f(x) = (x − 1)² + 1 ≥ 1, so values in [0, 1) are never hit (not onto [0, ∞)).\n\nCorrect Answer: Option B.'
  },

  // =========================================================================
  // PART III: SHORT ANSWER (1.5 pts each)
  // =========================================================================
  {
    id: 'math-2015-final-q21',
    courseId: 'math-1011',
    courseCode: 'Math 1011',
    year: '2015 Final',
    examType: 'final',
    questionType: 'multiple_choice',
    difficulty: 'medium',
    topic: 'Hyperbolic Functions: Exact Values',
    points: 1.5,
    question: 'Part III #1: What is the exact simplified value of sinh(−2 ln 3)?',
    options: [
      '−40/9',
      '40/9',
      '−80/9',
      '−41/9'
    ],
    correctAnswer: 0,
    hint: 'Use sinh(x) = (eˣ − e⁻ˣ) / 2 and simplify e^(2 ln 3) = 3² = 9.',
    explanation: 'Apply the exponential definition of hyperbolic sine:\nsinh(x) = (eˣ − e⁻ˣ) / 2.\n\nSubstitute x = −2 ln 3:\n• e^(−2 ln 3) = e^(ln 3⁻²) = 3⁻² = 1/9.\n• e^(2 ln 3) = e^(ln 3²) = 3² = 9.\n\nTherefore:\nsinh(−2 ln 3) = (1/9 − 9) / 2 = [(1 − 81)/9] / 2 = (−80/9) / 2 = −40/9.\n\nCorrect Answer: Option A (−40/9).'
  },
  {
    id: 'math-2015-final-q22',
    courseId: 'math-1011',
    courseCode: 'Math 1011',
    year: '2015 Final',
    examType: 'final',
    questionType: 'multiple_choice',
    difficulty: 'medium',
    topic: 'Complex Numbers: Real Quotient Condition',
    points: 1.5,
    question: 'Part III #2: If z = (α + 4i) / (1 + αi) (with α ∈ ℝ) and z is a real number, what are all possible values of α?',
    options: [
      'α = ±4',
      'α = ±2',
      'α = 2 only',
      'α = 0'
    ],
    correctAnswer: 1,
    hint: 'Multiply numerator and denominator by the conjugate (1 − αi) and set the imaginary part equal to 0.',
    explanation: 'Multiply numerator and denominator by the complex conjugate of the denominator (1 − αi):\nz = [(α + 4i)(1 − αi)] / [(1 + αi)(1 − αi)]\n  = [α − α²i + 4i − 4αi²] / (1 + α²)\n  = [(α + 4α) + (4 − α²)i] / (1 + α²)\n  = 5α/(1 + α²) + [(4 − α²)/(1 + α²)]·i.\n\nFor z to be a real number, its imaginary part must equal zero:\n(4 − α²)/(1 + α²) = 0 ⇒ 4 − α² = 0 ⇒ α² = 4 ⇒ α = ±2.\n\nCorrect Answer: Option B (α = ±2).'
  },
  {
    id: 'math-2015-final-q23',
    courseId: 'math-1011',
    courseCode: 'Math 1011',
    year: '2015 Final',
    examType: 'final',
    questionType: 'multiple_choice',
    difficulty: 'medium',
    topic: 'Composite Functions: Domain of (f ∘ g)',
    points: 1.5,
    question: 'Part III #3a: Let f(x) = 3x² / (x² − 4) and g(x) = √(2x). What is the domain of (f ∘ g)(x)?',
    options: [
      '[0, ∞)',
      '(−∞, 2) ∪ (2, ∞)',
      '[0, 2) ∪ (2, ∞)',
      '(0, 2) ∪ (2, ∞)'
    ],
    correctAnswer: 2,
    hint: 'Require both x ∈ Dom(g) (i.e., 2x ≥ 0) and g(x) ∈ Dom(f) (i.e., (√2x)² ≠ 4).',
    explanation: 'To find Dom(f ∘ g), enforce both conditions:\n1. x ∈ Dom(g): 2x ≥ 0 ⇒ x ≥ 0, i.e., x ∈ [0, ∞).\n2. g(x) ∈ Dom(f): since f(u) = 3u²/(u² − 4) requires u² ≠ 4, substituting u = √(2x) gives:\n   (√(2x))² ≠ 4 ⇒ 2x ≠ 4 ⇒ x ≠ 2.\n\nCombining x ≥ 0 and x ≠ 2 gives:\nDom(f ∘ g) = [0, 2) ∪ (2, ∞).\n(Note: x = 0 is included because g(0) = 0 and f(0) = 0.)\n\nCorrect Answer: Option C ([0, 2) ∪ (2, ∞)).'
  },
  {
    id: 'math-2015-final-q24',
    courseId: 'math-1011',
    courseCode: 'Math 1011',
    year: '2015 Final',
    examType: 'final',
    questionType: 'multiple_choice',
    difficulty: 'easy',
    topic: 'Composite Functions: Undefined Evaluation',
    points: 1.5,
    question: 'Part III #3b: Let f(x) = 3x² / (x² − 4) and g(x) = √(2x). What is the value of (g ∘ f)(2)?',
    options: [
      '0',
      '2',
      '6',
      'Undefined'
    ],
    correctAnswer: 3,
    hint: 'Evaluate the inner function f(2) first before applying g.',
    explanation: 'To compute (g ∘ f)(2) = g(f(2)), first evaluate f(2):\nf(2) = 3(2²) / (2² − 4) = 12 / (4 − 4) = 12 / 0, which is undefined.\n\nBecause 2 is not in the domain of f, (g ∘ f)(2) is undefined. (Likewise, (f ∘ g)(2) = f(2) is also undefined since 2 ∉ [0, 2) ∪ (2, ∞).)\n\nCorrect Answer: Option D (Undefined).'
  },
  {
    id: 'math-2015-final-q25',
    courseId: 'math-1011',
    courseCode: 'Math 1011',
    year: '2015 Final',
    examType: 'final',
    questionType: 'multiple_choice',
    difficulty: 'easy',
    topic: 'Inverse Functions: Exponential & Logarithmic',
    points: 1.5,
    question: 'Part III #4: What is the inverse of the function f(x) = e^(3x − 1)?',
    options: [
      'f⁻¹(x) = (ln x − 1) / 3',
      'f⁻¹(x) = (ln x + 1) / 3',
      'f⁻¹(x) = ln((x + 1)/3)',
      'f⁻¹(x) = 3 ln x + 1'
    ],
    correctAnswer: 1,
    hint: 'Set y = e^(3x − 1), take the natural logarithm of both sides, and solve for x.',
    explanation: 'Let y = e^(3x − 1) (with y > 0).\n1. Take the natural logarithm of both sides: ln y = 3x − 1.\n2. Add 1: ln y + 1 = 3x.\n3. Divide by 3: x = (ln y + 1) / 3.\n4. Swap x and y to write the inverse:\n   f⁻¹(x) = (ln x + 1) / 3, for x > 0.\n\nCheck: f(f⁻¹(x)) = e^(3·((ln x + 1)/3) − 1) = e^(ln x) = x.\n\nCorrect Answer: Option B.'
  },
  {
    id: 'math-2015-final-q26',
    courseId: 'math-1011',
    courseCode: 'Math 1011',
    year: '2015 Final',
    examType: 'final',
    questionType: 'multiple_choice',
    difficulty: 'easy',
    topic: 'Trigonometric Functions: Period',
    points: 1.5,
    question: 'Part III #5a: If f(x) = −2 cos x and g(x) = f(x/2), what is the period of g?',
    options: [
      'π',
      '2π',
      '4π',
      '8π'
    ],
    correctAnswer: 2,
    hint: 'For g(x) = A cos(kx), the period is T = 2π / |k|.',
    explanation: 'Substitute x/2 into f(x):\ng(x) = f(x/2) = −2 cos(x/2) = −2 cos((1/2)x).\n\nHere k = 1/2. The period of a cosine function A cos(kx) is:\nT = 2π / |k| = 2π / (1/2) = 4π.\n\nCorrect Answer: Option C (4π).'
  },
  {
    id: 'math-2015-final-q27',
    courseId: 'math-1011',
    courseCode: 'Math 1011',
    year: '2015 Final',
    examType: 'final',
    questionType: 'multiple_choice',
    difficulty: 'easy',
    topic: 'Trigonometric Functions: Amplitude',
    points: 1.5,
    question: 'Part III #5b: If f(x) = −2 cos x and g(x) = f(x/2), what is the amplitude of g?',
    options: [
      '−2',
      '1',
      '2',
      '4'
    ],
    correctAnswer: 2,
    hint: 'Amplitude is always non-negative: |A| for A cos(kx).',
    explanation: 'From g(x) = −2 cos(x/2), the coefficient in front of the cosine is A = −2.\nAmplitude is defined as the absolute value of this coefficient (half the distance between maximum and minimum values):\nAmplitude = |A| = |−2| = 2.\n\nCorrect Answer: Option C (2).'
  },

  // =========================================================================
  // PART IV: WORK OUT (20 pts total)
  // =========================================================================
  {
    id: 'math-2015-final-q28',
    courseId: 'math-1011',
    courseCode: 'Math 1011',
    year: '2015 Final',
    examType: 'final',
    questionType: 'workout',
    difficulty: 'medium',
    topic: 'Complex Numbers: Cube Roots via Euler\'s Formula',
    points: 5,
    question: 'Part IV #1 (Workout, 5 pts): Find the cube roots of the complex number z = 27 using Euler\'s formula.',
    options: [
      '3,  3/2 + (3√3/2)i,  and  3/2 − (3√3/2)i',
      '3,  −3/2 + (3√3/2)i,  and  −3/2 − (3√3/2)i',
      '−3,  3/2 + (3√3/2)i,  and  3/2 − (3√3/2)i',
      '3,  3i,  and  −3i'
    ],
    correctAnswer: 1,
    hint: 'Write z = 27e^(i·0) and apply cₖ = r^(1/n)·e^(i(θ + 2kπ)/n) for k = 0, 1, 2.',
    explanation: 'Full Worked Solution:\n1. Write z = 27 in Euler\'s exponential form:\n   r = |27| = 27,  θ = 0  ⇒  z = 27·e^(i·0).\n\n2. Apply the nth-root formula with n = 3:\n   cₖ = 27^(1/3)·e^(i(0 + 2kπ)/3) = 3·e^(i·2kπ/3),   for k = 0, 1, 2.\n\n3. Evaluate each root:\n   • For k = 0:\n     c₀ = 3·e^(i·0) = 3(cos 0 + i sin 0) = 3.\n   • For k = 1:\n     c₁ = 3·e^(i·2π/3) = 3(cos(2π/3) + i sin(2π/3)) = 3(−1/2 + i·√3/2) = −3/2 + (3√3/2)i.\n   • For k = 2:\n     c₂ = 3·e^(i·4π/3) = 3(cos(4π/3) + i sin(4π/3)) = 3(−1/2 − i·√3/2) = −3/2 − (3√3/2)i.\n\nCorrect Answer: Option B.'
  },
  {
    id: 'math-2015-final-q29',
    courseId: 'math-1011',
    courseCode: 'Math 1011',
    year: '2015 Final',
    examType: 'final',
    questionType: 'workout',
    difficulty: 'easy',
    topic: 'Rational Functions: Domain',
    points: 1,
    question: 'Part IV #2a (Workout, 1 pt): Given the rational function f(x) = (2x³ − 8x² + 6x) / (x² − 1), find the domain of f.',
    options: [
      'ℝ \\ {−1}',
      'ℝ \\ {1}',
      'ℝ \\ {−1, 1}',
      'ℝ \\ {−1, 0, 1, 3}'
    ],
    correctAnswer: 2,
    hint: 'Find all real values that make the original denominator x² − 1 equal to zero.',
    explanation: 'Full Worked Solution:\nAlways determine the domain before canceling any common factors.\nSet the denominator equal to zero:\nx² − 1 = 0 ⇒ (x − 1)(x + 1) = 0 ⇒ x = 1 or x = −1.\n\nTherefore, the domain is all real numbers except −1 and 1:\nDom(f) = ℝ \\ {−1, 1}.\n\nCorrect Answer: Option C.'
  },
  {
    id: 'math-2015-final-q30',
    courseId: 'math-1011',
    courseCode: 'Math 1011',
    year: '2015 Final',
    examType: 'final',
    questionType: 'workout',
    difficulty: 'medium',
    topic: 'Rational Functions: x- and y-Intercepts',
    points: 2,
    question: 'Part IV #2b (Workout, 2 pts): Given the rational function f(x) = (2x³ − 8x² + 6x) / (x² − 1), find the x- and y-intercepts of f.',
    options: [
      'x-intercepts: (0, 0), (1, 0), (3, 0);  y-intercept: (0, 0)',
      'x-intercepts: (0, 0) and (3, 0);  y-intercept: (0, 0)',
      'x-intercept: (3, 0) only;  y-intercept: (0, −8)',
      'x-intercepts: (−1, 0) and (3, 0);  y-intercept: (0, 0)'
    ],
    correctAnswer: 1,
    hint: 'Factor numerator and denominator completely and exclude any common factor (hole) from the intercepts.',
    explanation: 'Full Worked Solution:\n1. Factor completely:\n   f(x) = 2x(x² − 4x + 3) / [(x − 1)(x + 1)] = [2x(x − 3)(x − 1)] / [(x − 1)(x + 1)].\n   For x ≠ 1, this simplifies to:\n   f(x) = [2x(x − 3)] / (x + 1) = (2x² − 6x) / (x + 1).\n\n2. x-intercepts (set simplified numerator = 0 within the domain):\n   2x(x − 3) = 0 ⇒ x = 0 or x = 3.\n   So x-intercepts are (0, 0) and (3, 0).\n   (Note: x = 1 cancels out and is a removable discontinuity/hole at (1, −2), NOT an x-intercept.)\n\n3. y-intercept (evaluate f(0)):\n   f(0) = 0 / (−1) = 0 ⇒ y-intercept is (0, 0).\n\nCorrect Answer: Option B.'
  },
  {
    id: 'math-2015-final-q31',
    courseId: 'math-1011',
    courseCode: 'Math 1011',
    year: '2015 Final',
    examType: 'final',
    questionType: 'workout',
    difficulty: 'medium',
    topic: 'Rational Functions: Vertical & Oblique Asymptotes',
    points: 1,
    question: 'Part IV #2c (Workout, 1 pt): Given f(x) = (2x³ − 8x² + 6x) / (x² − 1), find all asymptotes of f (if any).',
    options: [
      'VA: x = ±1;  HA: y = 2',
      'VA: x = −1;  OA: y = 2x − 8;  HA: none',
      'VA: x = 1;  OA: y = 2x + 8;  HA: none',
      'VA: x = −1;  HA: y = 0;  OA: none'
    ],
    correctAnswer: 1,
    hint: 'After canceling (x − 1), perform polynomial long division on (2x² − 6x) ÷ (x + 1) to find the oblique asymptote.',
    explanation: 'Full Worked Solution:\nUsing the simplified form f(x) = (2x² − 6x) / (x + 1) for x ≠ 1:\n• Vertical asymptote (VA): set remaining denominator to zero: x + 1 = 0 ⇒ x = −1.\n  (At x = 1, the factor cancelled, creating a hole at (1, f_simp(1)) = (1, −2), not a VA.)\n• Horizontal asymptote (HA): none, because deg(numerator) = 3 > deg(denominator) = 2.\n• Oblique (slant) asymptote (OA): since deg(numerator) = deg(denominator) + 1, divide:\n  (2x² − 6x) ÷ (x + 1) = (2x − 8) + 8/(x + 1).\n  As x → ±∞, 8/(x + 1) → 0, so the oblique asymptote is y = 2x − 8.\n\nCorrect Answer: Option B.'
  },
  {
    id: 'math-2015-final-q32',
    courseId: 'math-1011',
    courseCode: 'Math 1011',
    year: '2015 Final',
    examType: 'final',
    questionType: 'workout',
    difficulty: 'hard',
    topic: 'Rational Functions: Graphing Behavior & Hole',
    points: 2,
    question: 'Part IV #2d (Workout, 2 pts): Which statement accurately describes the sketch of f(x) = (2x³ − 8x² + 6x) / (x² − 1) using its domain, intercepts, asymptotes, and hole?',
    options: [
      'A continuous curve passing through (1, 0) and approaching y = 2x − 8 from below for x > −1',
      'Two branches separated by VA x = −1: the right branch passes through (0, 0), has a hole at (1, −2), crosses (3, 0), and stays above y = 2x − 8; the left branch stays below y = 2x − 8',
      'Two branches separated by VA x = 1 with no hole, crossing y = 2x − 8 at x = 0',
      'Three branches separated by VA x = −1 and x = 1, approaching HA y = 2'
    ],
    correctAnswer: 1,
    hint: 'Check the sign of the remainder term 8/(x + 1) for x > −1 and x < −1, and compute the y-value of the hole at x = 1.',
    explanation: 'Full Sketch Verification:\nWrite f(x) = (2x − 8) + 8/(x + 1) for x ≠ −1, 1.\n1. Hole (removable discontinuity): substitute x = 1 into the simplified form:\n   y = [2(1)(1 − 3)] / (1 + 1) = −4 / 2 = −2  ⇒  open circle at (1, −2).\n2. Behavior near vertical asymptote x = −1:\n   • As x → −1⁺, 8/(x + 1) → +∞ (Wait: check carefully! For x = −0.5, f(−0.5) = 2(−0.5)(−3.5)/0.5 = +7! Wait — check sign of x → −1⁺: numerator 2x(x−3) = 2(−1)(−4) = +8 > 0, denominator x+1 → 0⁺ ⇒ f(x) → +∞!)\n   • As x → −1⁻, numerator → +8 > 0, denominator x+1 → 0⁻ ⇒ f(x) → −∞.\n3. Position relative to oblique asymptote y = 2x − 8:\n   Since f(x) − (2x − 8) = 8/(x + 1):\n   • For x > −1: 8/(x + 1) > 0, so the right branch lies strictly **above** y = 2x − 8.\n   • For x < −1: 8/(x + 1) < 0, so the left branch lies strictly **below** y = 2x − 8.\n4. Key points on the right branch (x > −1): goes to +∞ as x → −1⁺, falls through (0, 0), has a hole at (1, −2), reaches a local minimum between 1 and 3, rises through (3, 0), and approaches y = 2x − 8 from above as x → +∞.\n\nCorrect Answer: Option B.'
  },
  {
    id: 'math-2015-final-q33',
    courseId: 'math-1011',
    courseCode: 'Math 1011',
    year: '2015 Final',
    examType: 'final',
    questionType: 'workout',
    difficulty: 'medium',
    topic: 'Analytic Geometry: Tangents from an External Point',
    points: 4,
    question: 'Part IV #3 (Workout, 4 pts): Find the equations of the lines passing through (4, 0) and tangent to the circle x² + y² − 4 = 0.',
    options: [
      'y = (√3/3)(x − 4)  and  y = −(√3/3)(x − 4)',
      'y = √3(x − 4)  and  y = −√3(x − 4)',
      'y = (1/2)(x − 4)  and  y = −(1/2)(x − 4)',
      'y = (2/3)(x − 4)  and  y = −(2/3)(x − 4)'
    ],
    correctAnswer: 0,
    hint: 'Write the line as y = m(x − 4) and set the distance from the center (0, 0) to the line equal to radius r = 2.',
    explanation: 'Full Worked Solution:\n1. Rewrite the circle: x² + y² = 4, which has center C(0, 0) and radius r = 2.\n2. Let the tangent line through (4, 0) have slope m:\n   y − 0 = m(x − 4)  ⇒  mx − y − 4m = 0.\n3. Tangency requires d(C, L) = r = 2:\n   |m(0) − 0 − 4m| / √(m² + (−1)²) = 2\n   |−4m| = 2√(m² + 1).\n4. Square both sides:\n   16m² = 4(m² + 1) ⇒ 12m² = 4 ⇒ m² = 1/3 ⇒ m = ±1/√3 = ±√3/3.\n5. Substitute m back to get both tangent lines:\n   • y = (√3/3)(x − 4)  (tangent at (1, −√3))\n   • y = −(√3/3)(x − 4) (tangent at (1, √3))\n\nCorrect Answer: Option A.'
  },
  {
    id: 'math-2015-final-q34',
    courseId: 'math-1011',
    courseCode: 'Math 1011',
    year: '2015 Final',
    examType: 'final',
    questionType: 'workout',
    difficulty: 'hard',
    topic: 'Analytic Geometry: Circle from Division Point & Tangent Line',
    points: 5,
    question: 'Part IV #4 (Workout, 5 pts): Suppose the endpoints of line segment PQ are P(3, 1) and Q(8, 6). If R divides PQ in the ratio 3 : 2, find the equation of the circle that passes through R and has tangent line y − 2x − 2 = 0 at (2, 6).',
    options: [
      '(x − 4)² + (y − 5)² = 5',
      '(x − 5)² + (y − 4)² = 10',
      '(x − 6)² + (y − 4)² = 5',
      '(x − 4)² + (y − 5)² = 25'
    ],
    correctAnswer: 0,
    hint: 'Find R via the section formula (r₁ = 3, r₂ = 2), use the normal line at (2, 6) to relate center coordinates (h, k), and equate the distances from (h, k) to (2, 6) and R.',
    explanation: 'Full Worked Solution:\n1. Find R using the internal division (section) formula with P(3, 1), Q(8, 6), ratio m : n = 3 : 2:\n   R = ((2·3 + 3·8)/(3 + 2),  (2·1 + 3·6)/(3 + 2)) = (30/5, 20/5) = (6, 4).\n\n2. Use perpendicularity of radius and tangent at (2, 6):\n   Tangent line y − 2x − 2 = 0 ⇒ y = 2x + 2 has slope m_t = 2.\n   Therefore, the radius joining center C(h, k) and (2, 6) has slope m_r = −1/2:\n   (k − 6) / (h − 2) = −1/2  ⇒  2k − 12 = −h + 2  ⇒  h + 2k = 14  ⇒  k = (14 − h)/2.\n\n3. Equate distances from center C(h, k) to (2, 6) and R(6, 4):\n   The perpendicular bisector of the chord connecting (2, 6) and (6, 4):\n   • Midpoint M = ((2 + 6)/2, (6 + 4)/2) = (4, 5).\n   • Chord slope = (4 − 6)/(6 − 2) = −1/2 ⇒ bisector slope = 2.\n   • Equation: y − 5 = 2(x − 4) ⇒ y = 2x − 3.\n   Center C(h, k) lies on both h + 2k = 14 and k = 2h − 3:\n   h + 2(2h − 3) = 14 ⇒ 5h − 6 = 14 ⇒ 5h = 20 ⇒ h = 4.\n   k = 2(4) − 3 = 5.\n\n4. Compute radius squared:\n   r² = (4 − 2)² + (5 − 6)² = 4 + 1 = 5.\n   (Check R(6, 4): (6 − 4)² + (4 − 5)² = 4 + 1 = 5. Check tangent distance: |5 − 2(4) − 2|/√5 = 5/√5 = √5 = r.)\n\nEquation of the circle:\n(x − 4)² + (y − 5)² = 5.\n\nCorrect Answer: Option A.'
  }
];
