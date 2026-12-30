import { ExamQuestion } from '../types';

/**
 * Haramaya University - College of Natural and Computational Sciences
 * Department of Physics
 * General Physics (Phys 1011) - Final Examination (2021 G.C. / 2014 E.C.)
 * Complete 32-Item Examination (50.0 points exact):
 *   Part I:   Multiple Choice (Q1-Q15, 1.5 pts each = 22.5 pts)
 *   Part II:  Fill in the Blank (Q16-Q22 / #1A-#1C, #2-#5 = 6.0 pts)
 *   Part III: Short Answer (Q23-Q26 / #1-#4 = 5.5 pts)
 *   Part IV:  Work Out (Q27-Q32 / #1, #2a, #2b, #3i, #3ii, #4 = 16.0 pts)
 * Answers, hints, and step-by-step explanations in English.
 */
export const PHYSICS_2014_FINAL_QUESTIONS: ExamQuestion[] = [
  // =========================================================================
  // PART I: MULTIPLE CHOICE (15 questions × 1.5 pts = 22.5 pts)
  // =========================================================================
  {
    id: 'phys-2014-final-q1',
    courseId: 'phys-1011',
    courseCode: 'Phys 1011',
    year: '2014 Final',
    examType: 'final',
    questionType: 'multiple_choice',
    difficulty: 'easy',
    topic: 'DC Circuits: Kirchhoff\'s Laws',
    points: 1.5,
    question: 'Part I #1: Kirchhoff\'s loop rule is a result of:',
    options: [
      'The law of conservation of energy',
      'The law of conservation of charge',
      'The law of conservation of current',
      'All of the above'
    ],
    correctAnswer: 0,
    hint: 'Around a closed loop, the sum of electric potential rises equals the sum of potential drops.',
    explanation: 'Kirchhoff\'s loop rule (voltage law) states that the algebraic sum of potential differences around any closed circuit loop is zero (∑ΔV = 0). Because electric potential is potential energy per unit charge, a charge returning to its starting point has zero net change in energy—a direct consequence of **conservation of energy**. (By contrast, Kirchhoff\'s junction rule follows from conservation of charge.)\n\nCorrect Answer: Option A.'
  },
  {
    id: 'phys-2014-final-q2',
    courseId: 'phys-1011',
    courseCode: 'Phys 1011',
    year: '2014 Final',
    examType: 'final',
    questionType: 'multiple_choice',
    difficulty: 'easy',
    topic: 'Elasticity: Stress & Deformation',
    points: 1.5,
    question: 'Part I #2: Which one of the following stresses causes volume deformation on an object?',
    options: [
      'Volume stress',
      'Shear stress',
      'Tensile stress',
      'None'
    ],
    correctAnswer: 0,
    hint: 'Match the stress type with the change in length, shape, or volume it causes.',
    explanation: '**Volume (bulk) stress** acts uniformly perpendicular to every surface of a body (such as uniform fluid pressure), causing a change in its **volume** (volume strain ΔV/V₀). Tensile stress changes length, and shear stress changes shape without changing volume.\n\nCorrect Answer: Option A (Volume stress).'
  },
  {
    id: 'phys-2014-final-q3',
    courseId: 'phys-1011',
    courseCode: 'Phys 1011',
    year: '2014 Final',
    examType: 'final',
    questionType: 'multiple_choice',
    difficulty: 'easy',
    topic: 'Electrostatics: Coulomb\'s Law Scaling',
    points: 1.5,
    question: 'Part I #3: Two point charges attract each other with an electric force of magnitude F. If the charge on one of the particles is reduced to one-third its original value and the distance between the particles is doubled, what is the resulting magnitude of the electric force between them?',
    options: [
      '(1/12)F',
      '(1/3)F',
      '(1/6)F',
      '(3/4)F'
    ],
    correctAnswer: 0,
    hint: 'Use F = k|q₁q₂|/r² with q₁\' = q₁/3 and r\' = 2r.',
    explanation: 'Start from Coulomb\'s Law: F = k |q₁ q₂| / r².\nSubstitute the new values q₁\' = q₁/3 and r\' = 2r:\nF\' = k |(q₁/3) q₂| / (2r)²\n   = [(1/3) / 4] · (k |q₁ q₂| / r²)\n   = (1/12) F.\n\nCorrect Answer: Option A ((1/12)F).'
  },
  {
    id: 'phys-2014-final-q4',
    courseId: 'phys-1011',
    courseCode: 'Phys 1011',
    year: '2014 Final',
    examType: 'final',
    questionType: 'multiple_choice',
    difficulty: 'easy',
    topic: 'Thermal Properties: Anomalous Expansion of Water',
    points: 1.5,
    question: 'Part I #4: The temperature at which water behaves abnormally and is used to define relative density (specific gravity) is:',
    options: [
      '0 K',
      '4°C',
      '100°C',
      '20°C'
    ],
    correctAnswer: 1,
    hint: 'Water reaches its maximum density (1000 kg/m³ = 1.00 g/cm³) just above freezing.',
    explanation: 'Between 0°C and **4°C**, water anomalously contracts as it warms and reaches its **maximum density (1000 kg/m³)** at **4°C**. For this reason, pure water at 4°C is the standard reference used to define specific gravity (relative density).\n\nCorrect Answer: Option B (4°C).'
  },
  {
    id: 'phys-2014-final-q5',
    courseId: 'phys-1011',
    courseCode: 'Phys 1011',
    year: '2014 Final',
    examType: 'final',
    questionType: 'multiple_choice',
    difficulty: 'easy',
    topic: 'Waves: Transverse Waves',
    points: 1.5,
    question: 'Part I #5: In a transverse wave, the motion of the particles is _____ the wave\'s direction of propagation.',
    options: [
      'along',
      'perpendicular to',
      'opposite from',
      'parallel to'
    ],
    correctAnswer: 1,
    hint: 'Think of shaking a jump rope up and down while the wave travels horizontally.',
    explanation: 'In a **transverse wave**, the medium\'s particles oscillate **perpendicular to** (at 90° to) the direction in which the wave propagates (e.g., waves on a string or electromagnetic waves). In a longitudinal wave, particle motion is parallel to propagation.\n\nCorrect Answer: Option B (perpendicular to).'
  },
  {
    id: 'phys-2014-final-q6',
    courseId: 'phys-1011',
    courseCode: 'Phys 1011',
    year: '2014 Final',
    examType: 'final',
    questionType: 'multiple_choice',
    difficulty: 'easy',
    topic: 'Thermodynamics: First Law',
    points: 1.5,
    question: 'Part I #6: In the first law of thermodynamics:',
    options: [
      'Temperature of objects in thermal contact is introduced',
      'The total energy of the system (and surroundings) is always constant',
      'Nature always favors reversible processes',
      'State variables such as entropy are introduced'
    ],
    correctAnswer: 1,
    hint: 'The First Law is the thermodynamic statement of conservation of energy.',
    explanation: 'The First Law of Thermodynamics expresses **conservation of energy**: energy cannot be created or destroyed, only converted between heat, work, and internal energy (ΔU = Q − W), so total energy remains constant.\n• Option A describes the Zeroth Law.\n• Options C and D relate to the Second Law.\n\nCorrect Answer: Option B.'
  },
  {
    id: 'phys-2014-final-q7',
    courseId: 'phys-1011',
    courseCode: 'Phys 1011',
    year: '2014 Final',
    examType: 'final',
    questionType: 'multiple_choice',
    difficulty: 'medium',
    topic: 'Waves: Maximum Particle Velocity',
    points: 1.5,
    question: 'Part I #7: If the amplitude of a wave is doubled, what will be the maximum velocity of a particle in the wave with no other changes made to the wave?',
    options: [
      'Halved',
      'Doubled',
      'Quadrupled',
      'Tripled'
    ],
    correctAnswer: 1,
    hint: 'Use v_max = ωA for the oscillating particles of a sinusoidal wave.',
    explanation: 'For a sinusoidal wave y(x, t) = A sin(kx − ωt), each particle executes simple harmonic motion with maximum transverse speed:\nv_max = ω · A.\n\nWith no other changes (ω fixed), doubling the amplitude A → 2A **doubles** v_max (note: this refers to maximum *particle* velocity; the wave propagation speed v = fλ is independent of amplitude).\n\nCorrect Answer: Option B (Doubled).'
  },
  {
    id: 'phys-2014-final-q8',
    courseId: 'phys-1011',
    courseCode: 'Phys 1011',
    year: '2014 Final',
    examType: 'final',
    questionType: 'multiple_choice',
    difficulty: 'easy',
    topic: 'Waves: Wave Speed Relation',
    points: 1.5,
    question: 'Part I #8: A wave has a speed of 10 m/s and a frequency of 10 Hz. What is its wavelength?',
    options: [
      '0.1 m',
      '1 m',
      '10 m',
      '100 m'
    ],
    correctAnswer: 1,
    hint: 'Use λ = v / f.',
    explanation: 'From the wave equation v = f · λ:\nλ = v / f = (10 m/s) / (10 Hz) = 1 m.\n\nCorrect Answer: Option B (1 m).'
  },
  {
    id: 'phys-2014-final-q9',
    courseId: 'phys-1011',
    courseCode: 'Phys 1011',
    year: '2014 Final',
    examType: 'final',
    questionType: 'multiple_choice',
    difficulty: 'easy',
    topic: 'DC Circuits: Equal Resistors in Series & Parallel',
    points: 1.5,
    question: 'Part I #9: Three equal resistances when combined in series are equivalent to 90 Ω. Their equivalent resistance when combined in parallel will be:',
    options: [
      '270 Ω',
      '30 Ω',
      '810 Ω',
      '10 Ω'
    ],
    correctAnswer: 3,
    hint: 'Find one resistor R = 90/3, then compute R_parallel = R/3.',
    explanation: '1. In series, three equal resistors give:\n   R_series = 3R = 90 Ω  ⇒  R = 30 Ω.\n\n2. In parallel, three equal resistors give:\n   R_parallel = R / 3 = 30 Ω / 3 = 10 Ω.\n\nCorrect Answer: Option D (10 Ω).'
  },
  {
    id: 'phys-2014-final-q10',
    courseId: 'phys-1011',
    courseCode: 'Phys 1011',
    year: '2014 Final',
    examType: 'final',
    questionType: 'multiple_choice',
    difficulty: 'medium',
    topic: 'Electrostatics: Electric Field of Two Identical Charges',
    points: 1.5,
    question: 'Part I #10: Consider two equal negative point charges (−q and −q) separated by a distance 2d along the x-axis (at x = −d and x = +d). Which of the following statements is NOT true about the net electric field?',
    options: [
      'The net electric field is maximum between the two charges',
      'The net electric field becomes zero midway between the two charges',
      'The field will never be zero to the left and right of the charges',
      'All'
    ],
    correctAnswer: 0,
    hint: 'At the midpoint between two identical charges, their electric field vectors cancel out.',
    explanation: 'For two identical negative charges (−q) at x = −d and x = +d:\n• **Option B is TRUE**: at the midpoint (x = 0), the two fields have equal magnitude kq/d² and point in opposite directions, so E_net = 0.\n• **Option C is TRUE**: to the left of −d, both fields point right (toward the charges); to the right of +d, both point left. Thus they add and never cancel outside.\n• **Option A is FALSE**: the net field drops to **zero** (minimum) at the midpoint between the two charges—it is not maximum there.\n\nCorrect Answer: Option A.'
  },
  {
    id: 'phys-2014-final-q11',
    courseId: 'phys-1011',
    courseCode: 'Phys 1011',
    year: '2014 Final',
    examType: 'final',
    questionType: 'multiple_choice',
    difficulty: 'easy',
    topic: 'Heat & Phase Change: Latent Heat',
    points: 1.5,
    question: 'Part I #11: The heat required per unit mass of a substance to produce a phase change at constant temperature is called:',
    options: [
      'Latent heat',
      'Phase change',
      'Specific heat capacity',
      'None'
    ],
    correctAnswer: 0,
    hint: 'Recall Q = mL (energy per unit mass with ΔT = 0).',
    explanation: '**Latent heat (L = Q / m)** is the heat energy absorbed or released per unit mass during a phase change (solid↔liquid or liquid↔gas) at constant temperature. Specific heat capacity involves a temperature change without a phase change.\n\nCorrect Answer: Option A (Latent heat).'
  },
  {
    id: 'phys-2014-final-q12',
    courseId: 'phys-1011',
    courseCode: 'Phys 1011',
    year: '2014 Final',
    examType: 'final',
    questionType: 'multiple_choice',
    difficulty: 'easy',
    topic: 'Fluid Mechanics: Hydrostatic Pressure',
    points: 1.5,
    question: 'Part I #12: If the density is kept constant, the pressure of a fluid increases with increasing:',
    options: [
      'Volume',
      'Base area',
      'Mass',
      'Depth'
    ],
    correctAnswer: 3,
    hint: 'Apply the hydrostatic pressure formula P = P₀ + ρgh.',
    explanation: 'Hydrostatic pressure in a static fluid of constant density ρ is given by:\nP = P₀ + ρgh.\n\nPressure depends only on density (ρ), gravity (g), and **depth (h)**—not on container volume, base area, or total fluid mass.\n\nCorrect Answer: Option D (Depth).'
  },
  {
    id: 'phys-2014-final-q13',
    courseId: 'phys-1011',
    courseCode: 'Phys 1011',
    year: '2014 Final',
    examType: 'final',
    questionType: 'multiple_choice',
    difficulty: 'easy',
    topic: 'Calorimetry: Specific Heat Calculation',
    points: 1.5,
    question: 'Part I #13: Given that 1 cal (about 4.2 J) of heat is required to raise the temperature of 1 g of water by 1°C, what will be the final temperature when 50.0 calories of heat are added to 5 g of water at 25°C?',
    options: [
      '22.6°C',
      '27.4°C',
      '35.0°C',
      '15.0°C'
    ],
    correctAnswer: 2,
    hint: 'Use Q = m c ΔT to find ΔT, then add ΔT to 25°C.',
    explanation: 'Using Q = m · c · ΔT with c = 1 cal/(g·°C):\nΔT = Q / (m · c) = 50.0 cal / [5 g × 1 cal/(g·°C)] = 10.0°C.\n\nFinal temperature:\nT_f = T_i + ΔT = 25°C + 10.0°C = **35.0°C**.\n\nCorrect Answer: Option C (35.0°C).'
  },
  {
    id: 'phys-2014-final-q14',
    courseId: 'phys-1011',
    courseCode: 'Phys 1011',
    year: '2014 Final',
    examType: 'final',
    questionType: 'multiple_choice',
    difficulty: 'easy',
    topic: 'Thermal Expansion: Linear, Area, and Volume Coefficients',
    points: 1.5,
    question: 'Part I #14: Which one is FALSE about the relationship between the coefficients of thermal expansion (α, β, γ)?',
    options: [
      'β = 2α',
      'γ = 3α',
      'β = 2γ / 3',
      'γ = 2β / 3'
    ],
    correctAnswer: 3,
    hint: 'Remember β = 2α and γ = 3α, so express γ in terms of β.',
    explanation: 'For isotropic solids, the coefficients of linear (α), area (β), and volume (γ) expansion satisfy:\n• β = 2α  (Option A: TRUE)\n• γ = 3α  (Option B: TRUE)\n• Since α = γ/3, β = 2(γ/3) = 2γ/3  (Option C: TRUE)\n• Solving for γ gives γ = 3β/2, NOT 2β/3  (Option D: **FALSE**).\n\nCorrect Answer: Option D (γ = 2β / 3).'
  },
  {
    id: 'phys-2014-final-q15',
    courseId: 'phys-1011',
    courseCode: 'Phys 1011',
    year: '2014 Final',
    examType: 'final',
    questionType: 'multiple_choice',
    difficulty: 'easy',
    topic: 'Thermal Physics: Temperature & Kinetic Energy',
    points: 1.5,
    question: 'Part I #15: If a substance is hot, its particles will move:',
    options: [
      'Faster than the cooler object',
      'At the same speed as the cooler object',
      'Slower than the cooler object',
      'Faster or slower than the cooler object'
    ],
    correctAnswer: 0,
    hint: 'Higher temperature corresponds to higher average translational kinetic energy of particles.',
    explanation: 'Temperature is a measure of the **average kinetic energy** of the microscopic particles in a substance (KE_avg = (3/2)k_B T). A hotter substance has higher average kinetic energy, so its particles move **faster** than those of a cooler object.\n\nCorrect Answer: Option A.'
  },

  // =========================================================================
  // PART II: FILL IN THE BLANK (6.0 points total)
  // =========================================================================
  {
    id: 'phys-2014-final-q16',
    courseId: 'phys-1011',
    courseCode: 'Phys 1011',
    year: '2014 Final',
    examType: 'final',
    questionType: 'multiple_choice',
    difficulty: 'easy',
    topic: 'Thermodynamics: First Law (Isochoric Process)',
    points: 0.5,
    question: 'Part II #1A (Fill in the blank): Write the mathematical equation of the First Law of Thermodynamics for an **isochoric process**.',
    options: [
      'ΔU = Q',
      'ΔU = −W',
      'ΔU = 0',
      'Q = W'
    ],
    correctAnswer: 0,
    hint: 'In an isochoric process, volume is constant (ΔV = 0), so work W = 0.',
    explanation: 'In an **isochoric (constant-volume)** process, ΔV = 0, so no work is done (W = PΔV = 0).\nSubstituting W = 0 into the First Law (ΔU = Q − W) gives:\n**ΔU = Q** (all heat added goes directly into internal energy).\n\nCorrect Answer: Option A (ΔU = Q).'
  },
  {
    id: 'phys-2014-final-q17',
    courseId: 'phys-1011',
    courseCode: 'Phys 1011',
    year: '2014 Final',
    examType: 'final',
    questionType: 'multiple_choice',
    difficulty: 'easy',
    topic: 'Thermodynamics: First Law (Isobaric Process)',
    points: 0.5,
    question: 'Part II #1B (Fill in the blank): Write the mathematical equation of the First Law of Thermodynamics for an **isobaric process**.',
    options: [
      'ΔU = Q',
      'ΔU = Q − PΔV',
      'ΔU = 0',
      'Q = 0'
    ],
    correctAnswer: 1,
    hint: 'At constant pressure P, boundary work done by the gas is W = PΔV.',
    explanation: 'In an **isobaric (constant-pressure)** process, work done by the system is W = PΔV.\nSubstituting into the First Law (ΔU = Q − W) yields:\n**ΔU = Q − PΔV** (equivalently, Q = ΔU + PΔV).\n\nCorrect Answer: Option B (ΔU = Q − PΔV).'
  },
  {
    id: 'phys-2014-final-q18',
    courseId: 'phys-1011',
    courseCode: 'Phys 1011',
    year: '2014 Final',
    examType: 'final',
    questionType: 'multiple_choice',
    difficulty: 'easy',
    topic: 'Thermodynamics: First Law (Isolated Process)',
    points: 0.5,
    question: 'Part II #1C (Fill in the blank): Write the mathematical equation of the First Law of Thermodynamics for an **isolated process/system**.',
    options: [
      'ΔU = Q',
      'ΔU = −W',
      'ΔU = 0',
      'PΔV = Q'
    ],
    correctAnswer: 2,
    hint: 'An isolated system exchanges neither heat (Q = 0) nor work (W = 0) with its surroundings.',
    explanation: 'For an **isolated system**, there is no heat transfer (Q = 0) and no work done (W = 0).\nTherefore:\n**ΔU = 0** (internal energy remains constant).\n\nCorrect Answer: Option C (ΔU = 0).'
  },
  {
    id: 'phys-2014-final-q19',
    courseId: 'phys-1011',
    courseCode: 'Phys 1011',
    year: '2014 Final',
    examType: 'final',
    questionType: 'multiple_choice',
    difficulty: 'medium',
    topic: 'Electricity: Factors Affecting Resistivity',
    points: 1.5,
    question: 'Part II #2 (Fill in the blank): Electrical resistivity (ρ) depends on _______, _______, and _______.',
    options: [
      'Nature/type of material, temperature, and impurities (or atomic structure/strain)',
      'Length, cross-sectional area, and voltage',
      'Current, voltage, and power',
      'Mass, volume, and density only'
    ],
    correctAnswer: 0,
    hint: 'Resistivity ρ is an intrinsic material property—it does NOT depend on length or area (those affect resistance R).',
    explanation: 'Electrical **resistivity (ρ)** is an intrinsic material property, independent of wire geometry (length or cross-sectional area) and independent of applied voltage or current. It depends on:\n1. **Nature / type of material** (atomic structure & free-electron density),\n2. **Temperature** (ρ = ρ₀[1 + α(T − T₀)]),\n3. **Impurities / lattice defects / mechanical strain**.\n\nCorrect Answer: Option A.'
  },
  {
    id: 'phys-2014-final-q20',
    courseId: 'phys-1011',
    courseCode: 'Phys 1011',
    year: '2014 Final',
    examType: 'final',
    questionType: 'multiple_choice',
    difficulty: 'easy',
    topic: 'Simple Harmonic Motion: Amplitude',
    points: 1,
    question: 'Part II #3 (Fill in the blank): The maximum displacement of a vibrating body from its mean position is called _______.',
    options: [
      'Frequency',
      'Amplitude',
      'Period',
      'Wavelength'
    ],
    correctAnswer: 1,
    hint: 'It is denoted by A in x(t) = A cos(ωt + φ).',
    explanation: '**Amplitude (A)** is defined as the maximum magnitude of displacement of a vibrating/oscillating body from its equilibrium (mean) position.\n\nCorrect Answer: Option B (Amplitude).'
  },
  {
    id: 'phys-2014-final-q21',
    courseId: 'phys-1011',
    courseCode: 'Phys 1011',
    year: '2014 Final',
    examType: 'final',
    questionType: 'multiple_choice',
    difficulty: 'easy',
    topic: 'Temperature Scales: Celsius–Fahrenheit Crossover',
    points: 1,
    question: 'Part II #4 (Fill in the blank): _______ is the temperature value where the Fahrenheit and Celsius scales meet.',
    options: [
      '0°',
      '−40°',
      '32°',
      '−273°'
    ],
    correctAnswer: 1,
    hint: 'Set T_F = T_C = T in T_F = (9/5)T_C + 32 and solve for T.',
    explanation: 'Set T_F = T_C = T:\nT = (9/5)T + 32  ⇒  −(4/5)T = 32  ⇒  T = −32 × (5/4) = **−40**.\nThus **−40°C = −40°F**.\n\nCorrect Answer: Option B (−40°).'
  },
  {
    id: 'phys-2014-final-q22',
    courseId: 'phys-1011',
    courseCode: 'Phys 1011',
    year: '2014 Final',
    examType: 'final',
    questionType: 'multiple_choice',
    difficulty: 'easy',
    topic: 'Waves: Definition of a Wave',
    points: 1,
    question: 'Part II #5 (Fill in the blank): _______ is a disturbance from equilibrium condition that propagates carrying energy and momentum through space without the net transport of matter.',
    options: [
      'Pulse pressure',
      'Wave',
      'Particle stream',
      'Electric current'
    ],
    correctAnswer: 1,
    hint: 'A classic textbook definition of oscillatory propagation.',
    explanation: 'A **wave** is a disturbance from equilibrium that travels through a medium (or space, for EM waves), transferring **energy and momentum** without transferring matter over long distances.\n\nCorrect Answer: Option B (Wave).'
  },

  // =========================================================================
  // PART III: WRITE THE ANSWER / SHORT ANSWER (5.5 points total)
  // =========================================================================
  {
    id: 'phys-2014-final-q23',
    courseId: 'phys-1011',
    courseCode: 'Phys 1011',
    year: '2014 Final',
    examType: 'final',
    questionType: 'multiple_choice',
    difficulty: 'easy',
    topic: 'Thermodynamics: Zeroth Law',
    points: 1,
    question: 'Part III #1 (Short Answer, 1 pt): State the Zeroth Law of Thermodynamics.',
    options: [
      'If two systems are each in thermal equilibrium with a third system, they are in thermal equilibrium with each other',
      'Energy can neither be created nor destroyed in any isolated system',
      'Heat cannot flow spontaneously from a colder body to a hotter body',
      'The entropy of a perfect crystal approaches zero at absolute zero'
    ],
    correctAnswer: 0,
    hint: 'This law gives the logical foundation for temperature and thermometers.',
    explanation: 'The **Zeroth Law of Thermodynamics** states that if system A is in thermal equilibrium with system C, and system B is also in thermal equilibrium with system C, then **system A and system B are in thermal equilibrium with each other**. This transitivity allows us to define **temperature** and use a thermometer (system C) to compare temperatures.\n\nCorrect Answer: Option A.'
  },
  {
    id: 'phys-2014-final-q24',
    courseId: 'phys-1011',
    courseCode: 'Phys 1011',
    year: '2014 Final',
    examType: 'final',
    questionType: 'multiple_choice',
    difficulty: 'easy',
    topic: 'Simple Harmonic Motion: Key Characteristics',
    points: 1.5,
    question: 'Part III #2 (Short Answer, 1.5 pts): Which set correctly lists three defining characteristics of Simple Harmonic Motion (SHM)?',
    options: [
      'Periodic oscillation, restoring force proportional to displacement (F = −kx), and acceleration always directed toward equilibrium',
      'Constant velocity, zero acceleration, and straight-line motion without returning',
      'Non-periodic motion, force increasing exponentially with time, and no equilibrium position',
      'Acceleration directly proportional to time and directed away from equilibrium'
    ],
    correctAnswer: 0,
    hint: 'Recall the defining equation a = −ω²x.',
    explanation: 'Key characteristics of Simple Harmonic Motion (SHM):\n1. It is **periodic** (repeats identically in equal time intervals T).\n2. It oscillates back and forth about a fixed **equilibrium position**.\n3. The **restoring force** (and acceleration) is **directly proportional to displacement** from equilibrium and **oppositely directed** toward equilibrium: **F = −kx**, **a = −ω²x**.\n4. Total mechanical energy (E = ½kA²) is conserved in the absence of damping.\n\nCorrect Answer: Option A.'
  },
  {
    id: 'phys-2014-final-q25',
    courseId: 'phys-1011',
    courseCode: 'Phys 1011',
    year: '2014 Final',
    examType: 'final',
    questionType: 'multiple_choice',
    difficulty: 'easy',
    topic: 'Waves: Key Characteristics',
    points: 1.5,
    question: 'Part III #3 (Short Answer, 1.5 pts): Which set correctly lists three fundamental characteristics of waves?',
    options: [
      'Amplitude, wavelength, and frequency (or period and wave speed)',
      'Mass, volume, and specific heat capacity',
      'Resistance, capacitance, and inductance',
      'Charge, potential difference, and magnetic flux'
    ],
    correctAnswer: 0,
    hint: 'Think of the parameters in v = fλ and y = A sin(kx − ωt).',
    explanation: 'Fundamental characteristics of a wave include:\n1. **Amplitude (A)**: maximum displacement from equilibrium.\n2. **Wavelength (λ)**: distance between two successive identical points in phase (e.g., crest to crest).\n3. **Frequency (f)** / **Period (T = 1/f)**: number of complete cycles per second / time per cycle.\n4. **Wave speed (v = fλ)**: speed at which the wave disturbance propagates.\n(Waves also exhibit reflection, refraction, diffraction, and interference.)\n\nCorrect Answer: Option A.'
  },
  {
    id: 'phys-2014-final-q26',
    courseId: 'phys-1011',
    courseCode: 'Phys 1011',
    year: '2014 Final',
    examType: 'final',
    questionType: 'multiple_choice',
    difficulty: 'easy',
    topic: 'Thermal Physics: Heat Capacity vs. Specific Heat Capacity',
    points: 1.5,
    question: 'Part III #4 (Short Answer, 1.5 pts): What is the difference between heat capacity (C) and specific heat capacity (c)?',
    options: [
      'Heat capacity (C = Q/ΔT, J/K) applies to an entire object and depends on mass; specific heat capacity (c = Q/(mΔT), J/(kg·K)) is per unit mass and depends only on the material',
      'Heat capacity is measured per kilogram, while specific heat capacity applies to the whole object',
      'Specific heat capacity changes the phase without changing temperature',
      'Both have the exact same definition and SI units'
    ],
    correctAnswer: 0,
    hint: 'Compare their formulas: C = m·c = Q/ΔT vs. c = Q/(mΔT).',
    explanation: '• **Heat capacity (C = Q / ΔT)**: the heat needed to raise the temperature of the **entire object** by 1 K (or 1°C). It is an **extensive** property (depends on mass, C = mc) with SI unit **J/K**.\n• **Specific heat capacity (c = Q / (mΔT))**: the heat needed to raise the temperature of **1 kg of a substance** by 1 K (or 1°C). It is an **intensive** property (depends only on material) with SI unit **J/(kg·K)**.\n\nCorrect Answer: Option A.'
  },

  // =========================================================================
  // PART IV: WORK OUT (16.0 points total)
  // =========================================================================
  {
    id: 'phys-2014-final-q27',
    courseId: 'phys-1011',
    courseCode: 'Phys 1011',
    year: '2014 Final',
    examType: 'final',
    questionType: 'workout',
    difficulty: 'medium',
    topic: 'Calorimetry: Specific Heat of an Unknown Metal',
    points: 4,
    question: 'Part IV #1 (Workout, 4 pts): An insulated cup contains 75.0 g of water at 24.00°C. A 26.00 g sample of metal at 82.25°C is added. The final temperature of the water and metal is 28.34°C. What is the specific heat of the metal? (Use c_water = 4.186 J/(g·°C).)',
    options: [
      '0.972 J/(g·°C)  (≈ 972 J/(kg·°C))',
      '0.450 J/(g·°C)  (≈ 450 J/(kg·°C))',
      '1.85 J/(g·°C)  (≈ 1850 J/(kg·°C))',
      '0.232 J/(g·°C)  (≈ 232 J/(kg·°C))'
    ],
    correctAnswer: 0,
    hint: 'Apply conservation of heat in an insulated cup: Q_lost(metal) = Q_gained(water).',
    explanation: 'Full Worked Solution:\nIn an insulated calorimeter, heat lost by the hot metal equals heat gained by the water:\nm_m · c_m · (T_m − T_f) = m_w · c_w · (T_f − T_w)\n\nSubstitute the given values:\n• m_w = 75.0 g,  c_w = 4.186 J/(g·°C),  ΔT_w = 28.34 − 24.00 = 4.34°C\n• m_m = 26.00 g,  ΔT_m = 82.25 − 28.34 = 53.91°C\n\nSolve for c_m:\nc_m = (75.0 × 4.186 × 4.34) / (26.00 × 53.91)\n    = 1362.543 / 1401.66\n    = **0.972 J/(g·°C)** = **972 J/(kg·°C)**.\n(Note: in calories, this equals 0.232 cal/(g·°C); using c_w = 4.2 J/(g·°C) gives 0.975 J/(g·°C).)\n\nCorrect Answer: Option A.'
  },
  {
    id: 'phys-2014-final-q28',
    courseId: 'phys-1011',
    courseCode: 'Phys 1011',
    year: '2014 Final',
    examType: 'final',
    questionType: 'workout',
    difficulty: 'easy',
    topic: 'Simple Harmonic Motion: Frequency',
    points: 1.5,
    question: 'Part IV #2a (Workout, 1.5 pts): The position of a mass m = 4 kg in SHM is given by x(t) = 4 cos(2πt + π) (in meters and seconds). Calculate the frequency.',
    options: [
      '0.5 Hz',
      '1 Hz',
      '2 Hz',
      'π Hz'
    ],
    correctAnswer: 1,
    hint: 'Compare with x(t) = A cos(ωt + φ) and use f = ω / (2π).',
    explanation: 'Full Worked Solution:\nComparing x(t) = 4 cos(2πt + π) with x(t) = A cos(ωt + φ):\n• Amplitude: A = 4 m\n• Angular frequency: ω = 2π rad/s\n• Phase constant: φ = π rad\n\nFrequency:\nf = ω / (2π) = (2π) / (2π) = **1 Hz**.\n\nCorrect Answer: Option B (1 Hz).'
  },
  {
    id: 'phys-2014-final-q29',
    courseId: 'phys-1011',
    courseCode: 'Phys 1011',
    year: '2014 Final',
    examType: 'final',
    questionType: 'workout',
    difficulty: 'medium',
    topic: 'Simple Harmonic Motion: Velocity & Acceleration at t = 0',
    points: 2.5,
    question: 'Part IV #2b (Workout, 2.5 pts): For the same SHM x(t) = 4 cos(2πt + π), calculate the velocity and acceleration at t = 0 s.',
    options: [
      'v(0) = 0 m/s,  a(0) = +16π² m/s² (≈ +157.9 m/s²)',
      'v(0) = −8π m/s,  a(0) = 0 m/s²',
      'v(0) = 0 m/s,  a(0) = −16π² m/s² (≈ −157.9 m/s²)',
      'v(0) = +8π m/s,  a(0) = −4π² m/s²'
    ],
    correctAnswer: 0,
    hint: 'Differentiate x(t) once for v(t) and twice for a(t), then substitute t = 0 and use sin π = 0, cos π = −1.',
    explanation: 'Full Worked Solution:\n1. Velocity v(t) = dx/dt:\n   v(t) = −4(2π) sin(2πt + π) = −8π sin(2πt + π)\n   At t = 0: v(0) = −8π sin(π) = −8π(0) = **0 m/s**.\n\n2. Acceleration a(t) = dv/dt:\n   a(t) = −8π(2π) cos(2πt + π) = −16π² cos(2πt + π)\n   At t = 0: a(0) = −16π² cos(π) = −16π²(−1) = **+16π² m/s² ≈ +157.9 m/s²**.\n\n(Sanity check: at t = 0, x(0) = 4 cos π = −4 m, the negative extreme, so velocity is momentarily 0 and acceleration points positively back toward equilibrium.)\n\nCorrect Answer: Option A.'
  },
  {
    id: 'phys-2014-final-q30',
    courseId: 'phys-1011',
    courseCode: 'Phys 1011',
    year: '2014 Final',
    examType: 'final',
    questionType: 'workout',
    difficulty: 'medium',
    topic: 'DC Circuits: Equivalent Resistance Reduction',
    points: 2,
    question: 'Part IV #3i (Workout, 2 pts): Consider a ladder resistor network powered by a 9 V battery in series with a 5 kΩ resistor. Across the main node to ground are: (1) a 6 kΩ resistor, and (2) an 8 kΩ resistor in series with a parallel pair of 5 kΩ and 20 kΩ resistors. Find the total resistance of the circuit.',
    options: [
      '9 kΩ',
      '12 kΩ',
      '15 kΩ',
      '7 kΩ'
    ],
    correctAnswer: 0,
    hint: 'Reduce from the rightmost branch inward: (5 kΩ ∥ 20 kΩ) → + 8 kΩ → ∥ 6 kΩ → + 5 kΩ.',
    explanation: 'Full Worked Solution (step-by-step reduction from right to left):\n1. Parallel combination of 5 kΩ and 20 kΩ:\n   R₁ = (5 × 20) / (5 + 20) = 100 / 25 = 4 kΩ.\n\n2. In series with the 8 kΩ resistor:\n   R₂ = 8 kΩ + 4 kΩ = 12 kΩ.\n\n3. In parallel with the 6 kΩ resistor:\n   R₃ = (6 × 12) / (6 + 12) = 72 / 18 = 4 kΩ.\n\n4. In series with the 5 kΩ resistor on the battery branch:\n   R_total = 5 kΩ + 4 kΩ = **9 kΩ**.\n\nCorrect Answer: Option A (9 kΩ).'
  },
  {
    id: 'phys-2014-final-q31',
    courseId: 'phys-1011',
    courseCode: 'Phys 1011',
    year: '2014 Final',
    examType: 'final',
    questionType: 'workout',
    difficulty: 'easy',
    topic: 'DC Circuits: Total Battery Current',
    points: 2,
    question: 'Part IV #3ii (Workout, 2 pts): For the same 9 V ladder circuit with total resistance R_total = 9 kΩ, find the current through the battery.',
    options: [
      '1 mA (1 × 10⁻³ A)',
      '1 A',
      '0.5 mA',
      '2 mA'
    ],
    correctAnswer: 0,
    hint: 'Apply Ohm\'s Law I = V / R_total, remembering kΩ = 10³ Ω.',
    explanation: 'Full Worked Solution:\nUsing Ohm\'s Law with V = 9 V and R_total = 9 kΩ = 9000 Ω:\nI = V / R_total = 9 V / 9000 Ω = 0.001 A = **1 mA**.\n\nCorrect Answer: Option A (1 mA).'
  },
  {
    id: 'phys-2014-final-q32',
    courseId: 'phys-1011',
    courseCode: 'Phys 1011',
    year: '2014 Final',
    examType: 'final',
    questionType: 'workout',
    difficulty: 'hard',
    topic: 'DC Circuits: Kirchhoff\'s Rules with Ammeter Reading',
    points: 4,
    question: 'Part IV #4 (Workout, 4 pts): In a three-branch parallel circuit:\n• Top branch: 7.00 Ω resistor in series with a 15.0 V battery (+ on left, − on right), with current I₁ flowing right-to-left (down into the left junction).\n• Middle branch: 5.00 Ω resistor in series with an ammeter reading 2.00 A flowing left-to-right.\n• Bottom branch: 2.00 Ω resistor in series with an unknown emf ε (+ on left, − on right), with current I₂ flowing right-to-left (up into the left junction).\nFind I₁, I₂, and ε.',
    options: [
      'I₁ = 5/7 A (≈ 0.714 A),  I₂ = 9/7 A (≈ 1.29 A),  ε = 88/7 V (≈ 12.6 V)',
      'I₁ = 1.00 A,  I₂ = 1.00 A,  ε = 12.0 V',
      'I₁ = 9/7 A (≈ 1.29 A),  I₂ = 5/7 A (≈ 0.714 A),  ε = 15.0 V',
      'I₁ = 0.500 A,  I₂ = 1.50 A,  ε = 10.0 V'
    ],
    correctAnswer: 0,
    hint: 'Use the junction rule I₁ + I₂ = 2.00 A and note the voltage drop across the middle 5.00 Ω resistor is 10.0 V.',
    explanation: 'Full Worked Solution:\n1. Potential difference between left node (L) and right node (R) via the middle branch:\n   The ammeter reads I₃ = 2.00 A going left-to-right through 5.00 Ω, so:\n   V_L − V_R = 5.00 Ω × 2.00 A = 10.0 V.\n\n2. Top loop (R → L through 15.0 V battery and 7.00 Ω resistor, then L → R through 5.00 Ω):\n   +15.0 − 7.00 I₁ − 5.00(2.00) = 0\n   15.0 − 10.0 = 7.00 I₁\n   I₁ = 5.00 / 7.00 = **5/7 A ≈ 0.714 A**.\n\n3. Junction Rule at the left node:\n   I₁ + I₂ = I₃ = 2.00 A\n   I₂ = 2.00 − 5/7 = **9/7 A ≈ 1.29 A**.\n\n4. Bottom loop (R → L through ε and 2.00 Ω resistor, then L → R through 5.00 Ω):\n   +ε − 2.00 I₂ − 5.00(2.00) = 0\n   ε = 10.0 + 2.00(9/7) = 10.0 + 18/7 = **88/7 V ≈ 12.6 V**.\n\nCorrect Answer: Option A.'
  }
];
