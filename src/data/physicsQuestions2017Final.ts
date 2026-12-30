import { ExamQuestion } from '../types';

/**
 * Haramaya University - College of Natural and Computational Sciences / HULMS
 * General Physics (Phys 1011) - Final Examination (February 20, 2025 / 2017 E.C.)
 * Complete 30-Question Examination (50.0 points exact)
 * with Verified Answers, Hints, and Step-by-Step Explanations (English Only).
 */
export const PHYSICS_2017_FINAL_QUESTIONS: ExamQuestion[] = [
  // =========================================================================
  // Question 1
  // =========================================================================
  {
    id: 'phys-2017-final-q1',
    courseId: 'phys-1011',
    courseCode: 'Phys 1011',
    year: '2017 Final',
    examType: 'final',
    questionType: 'multiple_choice',
    difficulty: 'easy',
    topic: 'Thermal Expansion: Linear Expansion',
    points: 1.5,
    question: 'A copper telephone wire has essentially no sag between poles 35.0 m apart on a winter day when the temperature is −20.0°C. How much longer is the wire on a summer day when T_C = 35.0°C? (Use coefficient of linear expansion for copper: α = 1.7 × 10⁻⁵ /°C.)',
    options: [
      '+3.27 cm',
      '−3.27 cm',
      '−32.7 cm',
      '32.7 cm'
    ],
    correctAnswer: 0,
    hint: 'Apply ΔL = α L₀ ΔT, where ΔT = T_final − T_initial, and convert meters to centimeters.',
    explanation: 'Using the linear thermal expansion formula:\nΔL = α · L₀ · ΔT\n• L₀ = 35.0 m\n• α = 1.7 × 10⁻⁵ /°C\n• ΔT = 35.0°C − (−20.0°C) = +55.0°C\n\nΔL = (1.7 × 10⁻⁵ /°C)(35.0 m)(55.0°C) = +0.032725 m = +3.27 cm.\n\nBecause temperature increases, the wire expands and ΔL is positive.\n\nCorrect Answer: Option A (+3.27 cm).'
  },

  // =========================================================================
  // Question 2
  // =========================================================================
  {
    id: 'phys-2017-final-q2',
    courseId: 'phys-1011',
    courseCode: 'Phys 1011',
    year: '2017 Final',
    examType: 'final',
    questionType: 'multiple_choice',
    difficulty: 'easy',
    topic: 'Electrostatics: Electric Potential of a Point Charge',
    points: 2,
    question: 'The potential at a point due to a charge is 15 V. If the distance is increased three times, the potential at the point will be:',
    options: [
      '18 V',
      '5 V',
      '45 V',
      '15 V'
    ],
    correctAnswer: 1,
    hint: 'Electric potential from a point charge obeys V = kq / r (inversely proportional to r).',
    explanation: 'The electric potential due to a point charge q at distance r is:\nV = kq / r\n\nSo V is inversely proportional to r. When the distance is tripled (r₂ = 3r₁):\nV₂ = kq / (3r₁) = V₁ / 3 = 15 V / 3 = 5 V.\n\nCorrect Answer: Option B (5 V).'
  },

  // =========================================================================
  // Question 3
  // =========================================================================
  {
    id: 'phys-2017-final-q3',
    courseId: 'phys-1011',
    courseCode: 'Phys 1011',
    year: '2017 Final',
    examType: 'final',
    questionType: 'multiple_choice',
    difficulty: 'easy',
    topic: 'Simple Harmonic Motion: Frequency',
    points: 2,
    question: 'A 1.75 kg particle moves as a function of time as follows: x(t) = 4 cos(2πt + π/5), where distance is measured in meters and time in seconds. What is the frequency?',
    options: [
      '2 Hz',
      '1 Hz',
      '0.5 Hz',
      '1.5 Hz'
    ],
    correctAnswer: 1,
    hint: 'Compare with x(t) = A cos(ωt + φ) and use f = ω / (2π).',
    explanation: 'Compare the given equation x(t) = 4 cos(2πt + π/5) with the standard SHM form x(t) = A cos(ωt + φ):\n• Angular frequency: ω = 2π rad/s\n\nSince ω = 2πf:\nf = ω / (2π) = (2π) / (2π) = 1 Hz.\n(Notice the mass 1.75 kg is extra information not needed here.)\n\nCorrect Answer: Option B (1 Hz).'
  },

  // =========================================================================
  // Question 4
  // =========================================================================
  {
    id: 'phys-2017-final-q4',
    courseId: 'phys-1011',
    courseCode: 'Phys 1011',
    year: '2017 Final',
    examType: 'final',
    questionType: 'multiple_choice',
    difficulty: 'easy',
    topic: 'Thermodynamics: Adiabatic Process',
    points: 1.5,
    question: 'In the adiabatic process of thermodynamics:',
    options: [
      'heat can be transferred into the system but not out of the system',
      'heat transfer is possible into and out of the system',
      'heat can be transferred out of the system but not into the system',
      'heat is transferred neither into nor out of the system'
    ],
    correctAnswer: 3,
    hint: 'An adiabatic process is defined by Q = 0.',
    explanation: 'An adiabatic process is a thermodynamic process in which the system is thermally isolated from its surroundings (or the process happens too fast for heat exchange), so Q = 0. Therefore, heat is transferred neither into nor out of the system.\n\nCorrect Answer: Option D.'
  },

  // =========================================================================
  // Question 5
  // =========================================================================
  {
    id: 'phys-2017-final-q5',
    courseId: 'phys-1011',
    courseCode: 'Phys 1011',
    year: '2017 Final',
    examType: 'final',
    questionType: 'multiple_choice',
    difficulty: 'easy',
    topic: 'Thermodynamics: Isochoric & Adiabatic Processes',
    points: 2,
    question: 'Which of the following thermodynamic processes involve no work done and no heat transfer, respectively?',
    options: [
      'Isochoric and Adiabatic',
      'Isothermal and Adiabatic',
      'Adiabatic and Isothermal',
      'Isobaric and Isochoric'
    ],
    correctAnswer: 0,
    hint: 'Work is W = ∫ P dV (zero when volume is constant), and heat transfer is Q (zero when adiabatic).',
    explanation: '• **Isochoric process** (constant volume, ΔV = 0): no boundary work is done (W = P ΔV = 0).\n• **Adiabatic process**: no heat is exchanged with the surroundings (Q = 0).\n\nIn the exact order asked ("no work done and no heat transfer, respectively"), the pair is Isochoric and Adiabatic.\n\nCorrect Answer: Option A (Isochoric and Adiabatic).'
  },

  // =========================================================================
  // Question 6
  // =========================================================================
  {
    id: 'phys-2017-final-q6',
    courseId: 'phys-1011',
    courseCode: 'Phys 1011',
    year: '2017 Final',
    examType: 'final',
    questionType: 'multiple_choice',
    difficulty: 'medium',
    topic: 'Sound Waves: Doppler Effect',
    points: 1.5,
    question: 'A train is moving towards a stationary observer at a velocity of source v_s = 30 m/s. If the speed of sound is v = 343 m/s and the train\'s horn emits a frequency of 500 Hz, what is the observed frequency?',
    options: [
      '550 Hz',
      '460 Hz',
      '500 Hz',
      '548 Hz'
    ],
    correctAnswer: 3,
    hint: 'For a source moving toward a stationary observer, use f\' = f · v / (v − v_s).',
    explanation: 'Apply the Doppler Effect formula for a stationary observer (v_o = 0) and a source approaching at v_s = 30 m/s:\nf\' = f · [v / (v − v_s)]\n   = 500 Hz × [343 / (343 − 30)]\n   = 500 × (343 / 313)\n   = 500 × 1.09585\n   = 547.92 Hz ≈ 548 Hz.\n\nBecause the source is moving toward the observer, the wavefronts compress and the observed frequency is higher than 500 Hz.\n\nCorrect Answer: Option D (548 Hz).'
  },

  // =========================================================================
  // Question 7
  // =========================================================================
  {
    id: 'phys-2017-final-q7',
    courseId: 'phys-1011',
    courseCode: 'Phys 1011',
    year: '2017 Final',
    examType: 'final',
    questionType: 'multiple_choice',
    difficulty: 'easy',
    topic: 'Geometric Optics: Plane Mirror Images',
    points: 2,
    question: 'The image formed by a plane mirror is:',
    options: [
      'Virtual, erect, and located behind the mirror',
      'Virtual, inverted, and smaller than the object',
      'A real image, inverted, located behind the mirror',
      'Real, inverted, and located in front of the mirror'
    ],
    correctAnswer: 0,
    hint: 'Think of looking at yourself in a flat bathroom mirror.',
    explanation: 'A plane (flat) mirror always forms an image that is:\n• **Virtual** (light rays do not actually converge behind the mirror),\n• **Erect / upright**,\n• **Same size** as the object (magnification m = +1), and\n• **Located behind the mirror** at the same distance as the object is in front of it (d_i = −d_o).\n\nCorrect Answer: Option A.'
  },

  // =========================================================================
  // Question 8
  // =========================================================================
  {
    id: 'phys-2017-final-q8',
    courseId: 'phys-1011',
    courseCode: 'Phys 1011',
    year: '2017 Final',
    examType: 'final',
    questionType: 'multiple_choice',
    difficulty: 'easy',
    topic: 'Electromagnetism: Magnetic Flux',
    points: 1.5,
    question: 'Magnetic flux is mathematically described as:',
    options: [
      'The rate at which the magnetic field strength varies over time.',
      'The dot product of the magnetic field and the area vector.',
      'The force exerted on a moving charge in a magnetic field.',
      'The total strength of the magnetic field in a given volume.'
    ],
    correctAnswer: 1,
    hint: 'Recall Φ_B = B · A = B A cos θ.',
    explanation: 'For a uniform magnetic field B passing through a flat surface with area vector A (perpendicular to the surface), magnetic flux is defined as the scalar (dot) product:\nΦ_B = B · A = B A cos θ.\n(The time rate of change of magnetic flux gives induced emf by Faraday\'s law.)\n\nCorrect Answer: Option B.'
  },

  // =========================================================================
  // Question 9
  // =========================================================================
  {
    id: 'phys-2017-final-q9',
    courseId: 'phys-1011',
    courseCode: 'Phys 1011',
    year: '2017 Final',
    examType: 'final',
    questionType: 'multiple_choice',
    difficulty: 'easy',
    topic: 'Waves: Longitudinal vs. Transverse Waves',
    points: 2,
    question: 'Which of the following is a longitudinal wave?',
    options: [
      'Light wave',
      'Radio wave',
      'String wave',
      'Sound wave'
    ],
    correctAnswer: 3,
    hint: 'In a longitudinal wave, particle oscillation is parallel to the direction of wave propagation.',
    explanation: 'Sound waves in gases and liquids are longitudinal waves: air molecules vibrate back and forth parallel to the direction the wave travels, creating alternating compressions and rarefactions. Light waves, radio waves (electromagnetic), and waves on a string are transverse waves.\n\nCorrect Answer: Option D (Sound wave).'
  },

  // =========================================================================
  // Question 10
  // =========================================================================
  {
    id: 'phys-2017-final-q10',
    courseId: 'phys-1011',
    courseCode: 'Phys 1011',
    year: '2017 Final',
    examType: 'final',
    questionType: 'multiple_choice',
    difficulty: 'hard',
    topic: 'Electromagnetic Induction: Faraday\'s Law',
    points: 1.5,
    question: 'A coil formed by wrapping 50 turns of wire in the shape of a square is positioned in a magnetic field so that the normal to the plane of the coil makes an angle of 30.0° with the direction of the field. When the magnetic field is increased uniformly from 200 μT to 600 μT in 0.400 s, an emf of magnitude 80.0 mV is induced in the coil. What is the total length of the wire? (Use: cos 30° = 0.866, sin 30° = 0.5)',
    options: [
      '270 m',
      '272 m',
      '17 m',
      '27 m'
    ],
    correctAnswer: 1,
    hint: 'Use |ε| = N A cos θ (ΔB / Δt) to solve for the square\'s area A, find side length s = √A, and multiply by 4N.',
    explanation: 'Apply Faraday\'s Law of Induction:\n|ε| = N · A · cos θ · (ΔB / Δt)\n\nGiven:\n• N = 50 turns\n• θ = 30.0° (angle between normal and B) ⇒ cos 30° = 0.866\n• ΔB = 600 μT − 200 μT = 400 μT = 4.00 × 10⁻⁴ T\n• Δt = 0.400 s ⇒ ΔB / Δt = 1.00 × 10⁻³ T/s\n• |ε| = 80.0 mV = 0.080 V\n\nSolve for the area A of one square turn:\nA = |ε| / [N · cos 30° · (ΔB/Δt)]\n  = 0.080 / [50 × 0.866 × 1.00 × 10⁻³]\n  = 0.080 / 0.0433 = 1.8476 m².\n\nSide length of the square:\ns = √A = √1.8476 = 1.3593 m.\n\nTotal wire length for 50 square turns (perimeter 4s each):\nL = N × 4s = 50 × 4 × 1.3593 = 271.85 m ≈ 272 m.\n\nCorrect Answer: Option B (272 m).'
  },

  // =========================================================================
  // Question 11
  // =========================================================================
  {
    id: 'phys-2017-final-q11',
    courseId: 'phys-1011',
    courseCode: 'Phys 1011',
    year: '2017 Final',
    examType: 'final',
    questionType: 'multiple_choice',
    difficulty: 'easy',
    topic: 'Heat & Phase Changes: Latent Heat',
    points: 1.5,
    question: 'The amount of heat required to convert 1 kg of a gas into a liquid without any change in temperature is:',
    options: [
      'Heat capacity',
      'Latent heat of condensation',
      'Latent heat of fusion',
      'Latent heat of solidification'
    ],
    correctAnswer: 1,
    hint: 'Identify the phase change from gas to liquid.',
    explanation: 'The phase transition from **gas to liquid** at constant temperature is **condensation**. Thus the heat (released) per unit mass (1 kg) during this phase change is the **latent heat of condensation** (equal in magnitude to the latent heat of vaporization).\n\n• Fusion: solid → liquid\n• Solidification: liquid → solid\n• Condensation: gas → liquid\n\nCorrect Answer: Option B (Latent heat of condensation).'
  },

  // =========================================================================
  // Question 12
  // =========================================================================
  {
    id: 'phys-2017-final-q12',
    courseId: 'phys-1011',
    courseCode: 'Phys 1011',
    year: '2017 Final',
    examType: 'final',
    questionType: 'multiple_choice',
    difficulty: 'medium',
    topic: 'Thermodynamics: First Law Sign Convention',
    points: 1.5,
    question: 'A system suffers an increase in internal energy of 80 J and at the same time has 50 J of work done on it. What is the heat change of the system?',
    options: [
      '+130 J',
      '−30 J',
      '+30 J',
      '−130 J'
    ],
    correctAnswer: 2,
    hint: 'Use the First Law ΔU = Q + W_on (or equivalently ΔU = Q − W_by, where work done ON the system means W_by = −50 J).',
    explanation: 'By the First Law of Thermodynamics:\nΔU = Q + W_on  (equivalently ΔU = Q − W_by)\n\nGiven:\n• ΔU = +80 J (internal energy increases)\n• Work is done **on** the system ⇒ W_on = +50 J (so W_by = −50 J)\n\nSolve for heat change Q:\nQ = ΔU − W_on = 80 J − 50 J = +30 J.\n(Because heat enters the system, Q is positive.)\n\nCorrect Answer: Option C (+30 J).'
  },

  // =========================================================================
  // Question 13
  // =========================================================================
  {
    id: 'phys-2017-final-q13',
    courseId: 'phys-1011',
    courseCode: 'Phys 1011',
    year: '2017 Final',
    examType: 'final',
    questionType: 'multiple_choice',
    difficulty: 'easy',
    topic: 'Electronics: Semiconductor Doping',
    points: 1.5,
    question: 'What element is commonly used to dope silicon to create N-type semiconductors?',
    options: [
      'Aluminium',
      'Indium',
      'Boron',
      'Arsenic'
    ],
    correctAnswer: 3,
    hint: 'N-type doping adds a pentavalent (Group V) donor element with 5 valence electrons.',
    explanation: 'Silicon (Group IV) has 4 valence electrons. To create an **N-type** semiconductor (excess free electrons), it is doped with a **pentavalent (Group V) donor** impurity such as Phosphorus (P), **Arsenic (As)**, or Antimony (Sb). Aluminium, Indium, and Boron are trivalent (Group III) acceptors used to make P-type semiconductors.\n\nCorrect Answer: Option D (Arsenic).'
  },

  // =========================================================================
  // Question 14
  // =========================================================================
  {
    id: 'phys-2017-final-q14',
    courseId: 'phys-1011',
    courseCode: 'Phys 1011',
    year: '2017 Final',
    examType: 'final',
    questionType: 'multiple_choice',
    difficulty: 'easy',
    topic: 'Digital Electronics: Logic Gate Symbols',
    points: 1.5,
    question: 'Which one of the following circuit symbols represents a NAND gate with two inputs (A, B) and one output?',
    options: [
      'D-shaped AND gate with output A·B (no bubble)',
      'D-shaped AND gate with a small inversion circle (bubble) at the output, giving ¬(A·B)',
      'Curved-input OR gate with output A+B (no bubble)',
      'Curved-input OR gate with a small inversion circle (bubble) at the output, giving ¬(A+B)'
    ],
    correctAnswer: 1,
    hint: 'NAND = NOT-AND, drawn as an AND gate with a negation bubble at its output.',
    explanation: 'A two-input **NAND** (NOT-AND) gate outputs the complement of A·B, written ¬(A·B) or overline(A·B). Its standard logic symbol is the flat-back, rounded-front **AND gate** followed by a small **inversion circle (bubble)** at the output.\n• Option A: AND gate\n• Option B: NAND gate ✓\n• Option C: OR gate\n• Option D: NOR gate\n\nCorrect Answer: Option B.'
  },

  // =========================================================================
  // Question 15
  // =========================================================================
  {
    id: 'phys-2017-final-q15',
    courseId: 'phys-1011',
    courseCode: 'Phys 1011',
    year: '2017 Final',
    examType: 'final',
    questionType: 'multiple_choice',
    difficulty: 'easy',
    topic: 'Thermal Physics: Heat Capacity',
    points: 1.5,
    question: 'The number of joules of heat energy required to raise the temperature of a body by 1 K is:',
    options: [
      'expansion coefficient',
      'Latent heat',
      'Heat capacity',
      'Specific heat capacity'
    ],
    correctAnswer: 2,
    hint: 'Notice it says "a body" (total mass), not "1 kg of a substance".',
    explanation: '**Heat capacity** (C = Q / ΔT, unit J/K) is the amount of heat energy required to raise the temperature of the **entire body** by 1 K (or 1°C). By contrast, *specific* heat capacity (c = Q / (mΔT), unit J/(kg·K)) is per unit mass (1 kg).\n\nCorrect Answer: Option C (Heat capacity).'
  },

  // =========================================================================
  // Question 16
  // =========================================================================
  {
    id: 'phys-2017-final-q16',
    courseId: 'phys-1011',
    courseCode: 'Phys 1011',
    year: '2017 Final',
    examType: 'final',
    questionType: 'multiple_choice',
    difficulty: 'easy',
    topic: 'Electronics: Bipolar Junction Transistors (BJT)',
    points: 1.5,
    question: 'Which layer of a transistor is lightly doped?',
    options: [
      'Emitter',
      'Base',
      'Collector',
      'All regions are equally doped'
    ],
    correctAnswer: 1,
    hint: 'The thin central region controls carrier passage from emitter to collector with minimal recombination.',
    explanation: 'In a Bipolar Junction Transistor (BJT):\n• **Emitter**: heavily doped (supplies charge carriers)\n• **Base**: very thin and **lightly doped** (allows almost all carriers from the emitter to reach the collector with minimal recombination)\n• **Collector**: moderately doped and physically largest (collects carriers and dissipates heat)\n\nCorrect Answer: Option B (Base).'
  },

  // =========================================================================
  // Question 17
  // =========================================================================
  {
    id: 'phys-2017-final-q17',
    courseId: 'phys-1011',
    courseCode: 'Phys 1011',
    year: '2017 Final',
    examType: 'final',
    questionType: 'multiple_choice',
    difficulty: 'easy',
    topic: 'Sound Waves: Qualitative Doppler Effect',
    points: 2,
    question: 'The driver of a car blows the horn as the car approaches a crosswalk. Compared to the actual frequency of the horn, the frequency observed by a pedestrian in the crosswalk is:',
    options: [
      'the same',
      'lower',
      'higher',
      'independent of the actual frequency of the source'
    ],
    correctAnswer: 2,
    hint: 'An approaching source compresses sound waves ahead of it.',
    explanation: 'By the Doppler Effect, when a sound source moves **toward** a stationary observer, successive wave crests are bunched closer together (shorter wavelength). Since wave speed in air is constant, the observer hears a **higher** frequency (higher pitch) than the actual horn frequency.\n\nCorrect Answer: Option C (higher).'
  },

  // =========================================================================
  // Question 18
  // =========================================================================
  {
    id: 'phys-2017-final-q18',
    courseId: 'phys-1011',
    courseCode: 'Phys 1011',
    year: '2017 Final',
    examType: 'final',
    questionType: 'multiple_choice',
    difficulty: 'medium',
    topic: 'Simple Harmonic Motion: Maximum Speed & Acceleration',
    points: 2,
    question: 'A 0.500-kg object attached to a spring with a force constant of 8.00 N/m vibrates in simple harmonic motion with amplitude of 10.0 cm. Calculate the maximum value of its speed and acceleration, respectively.',
    options: [
      '0.4 cm/s, 4 cm/s²',
      '4 cm/s, 40 cm/s²',
      '40 cm/s, 160 cm/s²',
      '40 m/s, 160 m/s²'
    ],
    correctAnswer: 2,
    hint: 'Compute ω = √(k/m), then v_max = ωA and a_max = ω²A, watching the units (cm vs. m) carefully!',
    explanation: '1. Find angular frequency ω:\n   ω = √(k / m) = √(8.00 / 0.500) = √16 = 4.00 rad/s.\n\n2. Compute maximum speed (with A = 10.0 cm = 0.100 m):\n   v_max = ω · A = 4.00 × 0.100 m = 0.400 m/s = **40 cm/s**.\n\n3. Compute maximum acceleration:\n   a_max = ω² · A = (4.00)² × 0.100 m = 16 × 0.100 m = 1.60 m/s² = **160 cm/s²**.\n\nBe careful with units: Option D incorrectly states m/s and m/s² instead of cm/s and cm/s².\n\nCorrect Answer: Option C (40 cm/s, 160 cm/s²).'
  },

  // =========================================================================
  // Question 19
  // =========================================================================
  {
    id: 'phys-2017-final-q19',
    courseId: 'phys-1011',
    courseCode: 'Phys 1011',
    year: '2017 Final',
    examType: 'final',
    questionType: 'multiple_choice',
    difficulty: 'medium',
    topic: 'DC Circuits: Series & Parallel Resistors',
    points: 2,
    question: 'Two resistors connected in series have an equivalent resistance of 690 Ω. When they are connected in parallel, their equivalent resistance is 150 Ω. Find the resistance of each resistor.',
    options: [
      '330 Ω, 470 Ω',
      '47 Ω, 22 Ω',
      '470 Ω, 220 Ω',
      '220 Ω, 330 Ω'
    ],
    correctAnswer: 2,
    hint: 'Check which pair satisfies both R₁ + R₂ = 690 Ω and (R₁R₂)/(R₁ + R₂) ≈ 150 Ω.',
    explanation: 'Let the two resistances be R₁ and R₂:\n• Series: R₁ + R₂ = 690 Ω\n• Parallel: (R₁ · R₂) / (R₁ + R₂) = 150 Ω ⇒ R₁ · R₂ = 150 × 690 = 103,500 Ω²\n\nCheck Option C (470 Ω and 220 Ω):\n• Sum: 470 + 220 = 690 Ω ✓\n• Parallel: (470 × 220) / 690 = 103,400 / 690 = 149.86 Ω ≈ 150 Ω ✓\n(Using the quadratic equation R² − 690R + 103500 = 0 gives exact roots 472 Ω and 218 Ω, rounded to the nearest standard resistor values 470 Ω and 220 Ω.)\n\nCorrect Answer: Option C (470 Ω, 220 Ω).'
  },

  // =========================================================================
  // Question 20
  // =========================================================================
  {
    id: 'phys-2017-final-q20',
    courseId: 'phys-1011',
    courseCode: 'Phys 1011',
    year: '2017 Final',
    examType: 'final',
    questionType: 'multiple_choice',
    difficulty: 'hard',
    topic: 'DC Circuits: Kirchhoff\'s Rules',
    points: 1.5,
    question: 'What is the current I₁ in the 6.0 Ω resistor in the three-branch circuit described as follows?\n• Top branch (b → e → f → c): 4.0 Ω resistor between b and e, then 14.0 V battery between e and f (+ on left at e, − on right at f), with current I₂ flowing downward from f to c.\n• Middle branch (b → c): 10.0 V battery (− on left at b, + on right at c) in series with a 6.0 Ω resistor, with current I₁ flowing rightward from b to c.\n• Bottom branch (c → d → a → b): current I₃ flows downward from c to d and passes through a 2.0 Ω resistor between d and a.',
    options: [
      '−3.0 A',
      '2.0 A',
      '−2.0 A',
      '−1.0 A'
    ],
    correctAnswer: 1,
    hint: 'Apply Kirchhoff\'s Junction Rule at node c (I₁ + I₂ = I₃) and Loop Rule around both upper and lower loops.',
    explanation: 'Apply Kirchhoff\'s Laws:\n1. Junction Rule at node c:\n   I₁ + I₂ = I₃   (Eq. 1)\n\n2. Loop Rule on the upper loop (b → c → f → e → b, counterclockwise):\n   • b → c (middle branch): +10.0 − 6.0 I₁\n   • c → f: 0\n   • f → e (14.0 V battery, − to +): +14.0\n   • e → b (4.0 Ω resistor, against I₂): +4.0 I₂\n   Equation: 10.0 − 6.0 I₁ + 14.0 + 4.0 I₂ = 0  ⇒  6 I₁ − 4 I₂ = 24  ⇒  3 I₁ − 2 I₂ = 12   (Eq. 2)\n\n3. Loop Rule on the lower loop (b → c → d → a → b, clockwise):\n   • b → c: +10.0 − 6.0 I₁\n   • c → d → a: −2.0 I₃\n   Equation: 10.0 − 6.0 I₁ − 2(I₁ + I₂) = 0  ⇒  8 I₁ + 2 I₂ = 10   (Eq. 3)\n\n4. Add Eq. 2 and Eq. 3 to eliminate I₂:\n   (3 I₁ − 2 I₂) + (8 I₁ + 2 I₂) = 12 + 10\n   11 I₁ = 22  ⇒  **I₁ = 2.0 A**.\n\n(Check: I₂ = −3.0 A and I₃ = −1.0 A; both loops sum to zero.)\n\nCorrect Answer: Option B (2.0 A).'
  },

  // =========================================================================
  // Question 21
  // =========================================================================
  {
    id: 'phys-2017-final-q21',
    courseId: 'phys-1011',
    courseCode: 'Phys 1011',
    year: '2017 Final',
    examType: 'final',
    questionType: 'multiple_choice',
    difficulty: 'easy',
    topic: 'Simple Harmonic Motion: Simple Pendulum Approximation',
    points: 2,
    question: 'Which of the following is true about simple harmonic motion?',
    options: [
      'The motion may be along a curved path',
      'For small amplitude, the motion of a simple pendulum is simple harmonic motion',
      'The acceleration is inversely proportional and oppositely directed',
      'No restoring force is required'
    ],
    correctAnswer: 1,
    hint: 'Recall the small-angle approximation sin θ ≈ θ for a simple pendulum.',
    explanation: 'For a simple pendulum, the restoring torque gives angular acceleration α = −(g/L) sin θ. When the amplitude (angular displacement θ) is **small** (typically θ ≤ 15°), sin θ ≈ θ, so α ≈ −(g/L) θ, which obeys the defining equation of SHM.\n• Option C is false because acceleration is *directly* (not inversely) proportional to displacement.\n• Option D is false because a restoring force is essential for SHM.\n• Option A is marked incorrect on the exam key; Option B is the standard exact textbook statement.\n\nCorrect Answer: Option B.'
  },

  // =========================================================================
  // Question 22
  // =========================================================================
  {
    id: 'phys-2017-final-q22',
    courseId: 'phys-1011',
    courseCode: 'Phys 1011',
    year: '2017 Final',
    examType: 'final',
    questionType: 'multiple_choice',
    difficulty: 'easy',
    topic: 'Solid-State Physics: Energy Band Gap',
    points: 1.5,
    question: 'What is the energy gap between the valence band and conduction band in semiconductors?',
    options: [
      'Zero, allowing free electron flow.',
      'Small, enabling controlled conductivity.',
      'Large, preventing electron movement.',
      'Infinite, making conduction impossible.'
    ],
    correctAnswer: 1,
    hint: 'Compare conductors (overlap/zero gap), semiconductors (~1 eV), and insulators (large gap > 4 eV).',
    explanation: 'In band theory of solids:\n• **Conductors (metals)**: valence and conduction bands overlap (gap ≈ 0 eV).\n• **Semiconductors** (e.g., Si ≈ 1.1 eV, Ge ≈ 0.7 eV): **small** band gap, enabling controlled conductivity via temperature, light, or doping.\n• **Insulators**: large band gap (typically > 3–5 eV), preventing easy electron excitation.\n\nCorrect Answer: Option B.'
  },

  // =========================================================================
  // Question 23
  // =========================================================================
  {
    id: 'phys-2017-final-q23',
    courseId: 'phys-1011',
    courseCode: 'Phys 1011',
    year: '2017 Final',
    examType: 'final',
    questionType: 'multiple_choice',
    difficulty: 'easy',
    topic: 'Electricity: Resistivity vs. Resistance',
    points: 1.5,
    question: 'Which of the following is true?',
    options: [
      'Resistance of a conductor is dependent on voltage and current',
      'Resistivity is independent of voltage and current',
      'Resistivity and Resistance are the same',
      'Ohm\'s law holds true for semiconductors'
    ],
    correctAnswer: 1,
    hint: 'Resistivity ρ is an intrinsic material property depending only on the material and temperature.',
    explanation: 'Resistivity (ρ) is an intrinsic property of a material that depends on the nature of the material and its temperature—it is **independent** of voltage, current, and conductor shape/size.\n• Resistance R = ρL/A depends on geometry as well as material, not on V or I for an Ohmic conductor.\n• Semiconductors (diodes, transistors) are non-Ohmic.\n\nCorrect Answer: Option B.'
  },

  // =========================================================================
  // Question 24
  // =========================================================================
  {
    id: 'phys-2017-final-q24',
    courseId: 'phys-1011',
    courseCode: 'Phys 1011',
    year: '2017 Final',
    examType: 'final',
    questionType: 'multiple_choice',
    difficulty: 'easy',
    topic: 'Heat Transfer: Radiation',
    points: 1.5,
    question: 'The heat transfer mechanism in the form of electromagnetic waves is:',
    options: [
      'Conduction',
      'Radiation',
      'Convection',
      'Thermal equilibrium'
    ],
    correctAnswer: 1,
    hint: 'This is the only heat transfer method that can travel through a vacuum (like sunlight reaching Earth).',
    explanation: '**Thermal radiation** transfers energy through electromagnetic waves (primarily infrared at everyday temperatures) and requires no material medium. Conduction transfers heat via molecular collisions in contact, and convection via bulk fluid movement.\n\nCorrect Answer: Option B (Radiation).'
  },

  // =========================================================================
  // Question 25
  // =========================================================================
  {
    id: 'phys-2017-final-q25',
    courseId: 'phys-1011',
    courseCode: 'Phys 1011',
    year: '2017 Final',
    examType: 'final',
    questionType: 'multiple_choice',
    difficulty: 'easy',
    topic: 'Thermal Expansion: Linear Expansion Coefficient',
    points: 1.5,
    question: 'Which of the following statements is correct about the coefficient of linear expansion?',
    options: [
      'It is always a negative value',
      'It is the same for all substances',
      'It is independent of temperature',
      'It depends on the type of material'
    ],
    correctAnswer: 3,
    hint: 'Compare steel, aluminum, copper, and glass—each expands by a different amount for the same ΔT.',
    explanation: 'The coefficient of linear thermal expansion (α) is a characteristic property of each substance (e.g., α_Al > α_Cu > α_steel > α_glass). Therefore, it directly **depends on the type of material**.\n\nCorrect Answer: Option D.'
  },

  // =========================================================================
  // Question 26
  // =========================================================================
  {
    id: 'phys-2017-final-q26',
    courseId: 'phys-1011',
    courseCode: 'Phys 1011',
    year: '2017 Final',
    examType: 'final',
    questionType: 'multiple_choice',
    difficulty: 'easy',
    topic: 'Electromagnetism: SI Units',
    points: 1.5,
    question: 'What is the SI unit of magnetic flux?',
    options: [
      'Coulomb',
      'Ampere',
      'Tesla',
      'Weber'
    ],
    correctAnswer: 3,
    hint: '1 unit of magnetic flux = 1 T·m².',
    explanation: 'Since magnetic flux Φ_B = B · A, its SI unit is **tesla·meter² (T·m²)**, which is named the **weber (Wb)**. (Coulomb is charge, Ampere is current, and Tesla is magnetic field strength B.)\n\nCorrect Answer: Option D (Weber).'
  },

  // =========================================================================
  // Question 27
  // =========================================================================
  {
    id: 'phys-2017-final-q27',
    courseId: 'phys-1011',
    courseCode: 'Phys 1011',
    year: '2017 Final',
    examType: 'final',
    questionType: 'multiple_choice',
    difficulty: 'hard',
    topic: 'Electrostatics: Electric Field & Force Superposition',
    points: 2,
    question: 'Two 2.00 μC point charges are located on the x-axis. One is at x = 1.00 m, and the other is at x = −1.00 m (note: the original exam sheet printed both as x = 1.00 m). Determine the electric field on the y-axis at y = 0.500 m and the electric force on a 3.00 μC charge placed there, respectively (k = 9.0 × 10⁹ N·m²/C²).',
    options: [
      '12.9 × 10⁴ ĵ N/C,  38.6 × 10⁻² N',
      '129 × 10⁴ ĵ N/C,  +3.86 × 10⁻² N',
      '−1.29 × 10⁴ ĵ N/C,  386 × 10⁻² N',
      '1.29 × 10⁴ ĵ N/C,  −3.86 × 10⁻² N'
    ],
    correctAnswer: 3,
    hint: 'By symmetry for charges at x = ±1.00 m, the x-components cancel and E_y = 2 · (kq / r²) · (y / r). Then F = q₀ E.',
    explanation: 'Step-by-step calculation (with symmetric placement at x = +1.00 m and x = −1.00 m):\n1. Distance from each charge to (0, 0.500 m):\n   r² = (1.00)² + (0.500)² = 1.25 m²  ⇒  r = √1.25 = 1.118 m.\n\n2. Magnitude of the electric field from each charge:\n   E₁ = kq / r² = (9.0 × 10⁹)(2.00 × 10⁻⁶) / 1.25 = 1.44 × 10⁴ N/C.\n\n3. By symmetry, the horizontal components (E_x) cancel out, and the vertical components add:\n   sin θ = y / r = 0.500 / 1.118 = 0.4472.\n   E_y = 2 · E₁ · sin θ = 2 × (1.44 × 10⁴) × 0.4472 = **+1.288 × 10⁴ ĵ N/C ≈ +1.29 × 10⁴ ĵ N/C**.\n\n4. Electric force on q₀ = +3.00 μC at (0, 0.500 m):\n   F = q₀ E = (3.00 × 10⁻⁶ C)(1.288 × 10⁴ ĵ N/C) = **+3.864 × 10⁻² ĵ N ≈ +3.86 × 10⁻² ĵ N**.\n\nNote on exam typos: the original HULMS question printed both charges at x = 1.00 m (instead of ±1.00 m) and included a stray minus sign on the force in Option D (−3.86 × 10⁻² N). Option D is the only choice matching both exact magnitudes and powers of ten (1.29 × 10⁴ ĵ N/C and 3.86 × 10⁻² N).\n\nCorrect Answer: Option D.'
  },

  // =========================================================================
  // Question 28
  // =========================================================================
  {
    id: 'phys-2017-final-q28',
    courseId: 'phys-1011',
    courseCode: 'Phys 1011',
    year: '2017 Final',
    examType: 'final',
    questionType: 'multiple_choice',
    difficulty: 'easy',
    topic: 'Electronics: NPN Transistor Symbol',
    points: 1.5,
    question: 'From the following standard circuit symbols, which one represents an N-P-N transistor?',
    options: [
      'A triangle pointing into a vertical bar (PN junction diode)',
      'A three-terminal BJT (C, B, E) with the emitter arrow pointing INWARD toward the base',
      'A three-terminal BJT (C, B, E) with the emitter arrow pointing OUTWARD from the base',
      'A filled triangle with two input lines on the left and one output line on the right (amplifier/buffer)'
    ],
    correctAnswer: 2,
    hint: 'Use the classic mnemonic: NPN = "Not Pointing iN" (arrow on Emitter points outward).',
    explanation: 'In bipolar junction transistor (BJT) schematic symbols, the arrow is always drawn on the **Emitter (E)** lead and indicates the direction of conventional current:\n• **NPN transistor**: arrow points **OUTWARD** (away from the base) — mnemonic: "**N**ot **P**ointing i**N**".\n• **PNP transistor**: arrow points **INWARD** (toward the base) — mnemonic: "**P**ointing i**N**".\n\nTherefore Option C represents the N-P-N transistor (while A is a diode, B is PNP, and D is an amplifier symbol).\n\nCorrect Answer: Option C.'
  },

  // =========================================================================
  // Question 29
  // =========================================================================
  {
    id: 'phys-2017-final-q29',
    courseId: 'phys-1011',
    courseCode: 'Phys 1011',
    year: '2017 Final',
    examType: 'final',
    questionType: 'multiple_choice',
    difficulty: 'easy',
    topic: 'DC Circuits: Ohm\'s Law & Series Resistance',
    points: 1.5,
    question: 'The current in a loop circuit with resistance R₁ is 2.0 A. The current is reduced to 1.6 A when an additional resistor R₂ = 3.00 Ω is added in series with R₁. What is the value of R₁?',
    options: [
      '10.0 Ω',
      '15.0 Ω',
      '18.0 Ω',
      '12.0 Ω'
    ],
    correctAnswer: 3,
    hint: 'The battery voltage V stays constant: V = 2.0 R₁ = 1.6 (R₁ + 3.00).',
    explanation: 'Because the voltage source V of the loop does not change, apply Ohm\'s Law to both cases:\n1. Initially: V = I₁ · R₁ = 2.0 R₁\n2. After adding R₂ = 3.00 Ω in series: V = I₂ · (R₁ + 3.00) = 1.6 (R₁ + 3.00)\n\nEquate V:\n2.0 R₁ = 1.6 R₁ + 4.8\n0.4 R₁ = 4.8\nR₁ = 4.8 / 0.4 = **12.0 Ω**.\n\nCheck: V = 2.0 × 12.0 = 24 V; V / (12 + 3) = 24 / 15 = 1.6 A. ✓\n\nCorrect Answer: Option D (12.0 Ω).'
  },

  // =========================================================================
  // Question 30
  // =========================================================================
  {
    id: 'phys-2017-final-q30',
    courseId: 'phys-1011',
    courseCode: 'Phys 1011',
    year: '2017 Final',
    examType: 'final',
    questionType: 'multiple_choice',
    difficulty: 'easy',
    topic: 'Electrostatics: Coulomb\'s Law',
    points: 1.5,
    question: 'According to Coulomb\'s Law, the force between two point charges is:',
    options: [
      'Directly proportional to the square of the distance between them.',
      'Inversely proportional to the square of the distance between them.',
      'Independent of the distance between them.',
      'Inversely proportional to the product of the charges.'
    ],
    correctAnswer: 1,
    hint: 'Recall F = k |q₁ q₂| / r².',
    explanation: 'Coulomb\'s Law states that the magnitude of the electrostatic force between two point charges is:\nF = k |q₁ q₂| / r².\n\nThus the force is **directly** proportional to the product of the magnitudes of the charges and **inversely proportional to the square of the distance** between them.\n\nCorrect Answer: Option B.'
  }
];
