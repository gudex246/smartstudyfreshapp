import { ExamQuestion } from '../types';

/**
 * Haramaya University
 * Social Anthropology (Anth 1012) - Final Examination (2015 E.C.)
 * Complete 47-Item Exam (50 points total):
 * - Part I: True/False (Q1–Q10, 1 pt each = 10 pts)
 * - Part II: Multiple Choice (Q11–Q30, #1–#20, 1 pt each = 20 pts)
 * - Part III: Matching (Q31–Q40, #1–#10, 1 pt each = 10 pts)
 * - Part IV: Fill in the Blank (Q41–Q45, #1–#5, 1 pt each = 5 pts)
 * - Part V: Essay / Short Answer (Q46–Q47, #1–#2, 2 + 3 = 5 pts)
 * with Verified Answers, Hints, and Comprehensive Explanations in 3 Languages:
 * 1. English
 * 2. Amharic (አማርኛ)
 * 3. Afaan Oromo
 */
export const ANTHROPOLOGY_2015_FINAL_QUESTIONS: ExamQuestion[] = [
  // =========================================================================
  // PART I: TRUE / FALSE (Questions 1 - 10, 1 point each)
  // =========================================================================
  {
    id: 'anth-2015-final-q1',
    courseId: 'anth-1012',
    courseCode: 'Anth 1012',
    year: '2015 Final',
    examType: 'final',
    questionType: 'true_false',
    difficulty: 'easy',
    topic: 'Marginalization, Vulnerability, and Minorities',
    points: 1,
    question: 'Part I (True/False): Marginalization, vulnerability and minority groups are discrete where neither of them affects people negatively.',
    options: ['True', 'False'],
    correctAnswer: 1,
    hint: 'Do marginalization and vulnerability leave people unaffected, or do they overlap and cause harm?',
    explanation: 'False. Marginalization, vulnerability, and minority status are closely interrelated and often overlapping concepts that **negatively affect** people by restricting their rights, opportunities, access to resources, and social inclusion. Option B (False) is correct.',
    explanationAmharic: 'ሐሰት (False) ነው። መገለል (marginalization)፣ ተጋላጭነት (vulnerability) እና አናሳ ቡድኖች (minority groups) የማይገናኙ ሳይሆኑ በቅርበት የተሳሰሩና የሚደራረቡ ፅንሰ-ሀሳቦች ሲሆኑ፣ የሰዎችን መብት፣ እድል እና ማኅበራዊ ተሳትፎ **በአሉታዊ መልኩ** ይጎዳሉ። ስለዚህ ትክክለኛው መልስ B (False) ነው።',
    explanationAfaanOromo: 'Soba (False) dha. Moggaatti dhiibamuu (marginalization), saaxilamummaa (vulnerability) fi gareewwan xixiqqaa (minority groups) kan wal hin qunnamne osoo hin taane yaad-rimeewwan walitti dhufeenya qabanii fi mirga, carraa fi hirmaannaa hawaasummaa namootaa **haala gaarii hin taaneen** miidhanidha. Kanaafuu deebiin sirriin B (False) dha.'
  },
  {
    id: 'anth-2015-final-q2',
    courseId: 'anth-1012',
    courseCode: 'Anth 1012',
    year: '2015 Final',
    examType: 'final',
    questionType: 'true_false',
    difficulty: 'easy',
    topic: 'Comparative Approach and Cultural Relativism',
    points: 1,
    question: 'Part I (True/False): Anthropology involves comparative approach in the course of cultural study to identify beautiful culture from the ugly.',
    options: ['True', 'False'],
    correctAnswer: 1,
    hint: 'Does anthropology judge cultures as “beautiful” vs. “ugly”, or study them neutrally?',
    explanation: 'False. Anthropology uses the comparative approach to understand **similarities and differences** across human cultures objectively—never to rank or judge cultures as “beautiful” or “ugly.” Judging cultures by one’s own standards is **ethnocentrism**, which anthropology rejects in favor of cultural relativism. Option B (False) is correct.',
    explanationAmharic: 'ሐሰት (False) ነው። አንትሮፖሎጂ የንጽጽር አቀራረብን (comparative approach) የሚጠቀመው የባሕሎችን **ተመሳሳይነትና ልዩነት** በገለልተኝነት ለመረዳት እንጂ አንድን ባሕል "ውብ" ሌላውን "አስቀያሚ" ብሎ ለመፈረጅ አይደለም። ባሕሎችን መመዘን የኢትኖሴንትሪዝም (ethnocentrism) ዝንባሌ ነው። ስለዚህ ትክክለኛው መልስ B (False) ነው።',
    explanationAfaanOromo: 'Soba (False) dha. Antirooppooloojiin mala wal-bira qabuu (comparative approach) kan fayyadamu **walfakkeenyaa fi garaagarummaa** aadaa addunyaa hubachuuf malee aadaa tokko "bareedaa" isa kaan ammoo "fokkisaa" jedhee madaaluuf miti. Kun gocha ethnocentrism ti. Kanaafuu deebiin sirriin B (False) dha.'
  },
  {
    id: 'anth-2015-final-q3',
    courseId: 'anth-1012',
    courseCode: 'Anth 1012',
    year: '2015 Final',
    examType: 'final',
    questionType: 'true_false',
    difficulty: 'medium',
    topic: 'Race as a Social Construct',
    points: 1,
    question: 'Part I (True/False): When anthropologists say that race is a cultural or social construct, they mean it is created socially by people, not naturally or biologically existing.',
    options: ['True', 'False'],
    correctAnswer: 0,
    hint: 'Recall the Anth 1012 module statement explaining what “social construct” means for race.',
    explanation: 'True. Modern anthropology and genetics confirm that distinct biological human races do not exist. When anthropologists say **race is a social/cultural construct**, they mean racial categories are **created socially by people** through history and power rather than being fixed, natural biological divisions. Option A (True) is correct.',
    explanationAmharic: 'እውነት (True) ነው። ዘመናዊ አንትሮፖሎጂና ጄኔቲክስ እንደሚያረጋግጡት ዘር (race) በተፈጥሮ ወይም በባዮሎጂያዊ መልኩ የተከፋፈለ ነገር አይደለም። "ዘር ማኅበራዊ ወይም ባሕላዊ ግንባታ (social construct) ነው" ማለት በሰዎች የተፈጠረ ምደባ ነው ማለት ነው። ስለዚህ ትክክለኛው መልስ A (True) ነው።',
    explanationAfaanOromo: 'Dhugaa (True) dha. Antirooppooloojii fi jeneetiksiin ammayyaa akka mirkaneessanitti sanyiin (race) uumamaan ykn baayoloojiin qoodame hin jiru. "Sanyiin ijaarsa hawaasummaa (social construct) dha" jechuun namootaan kan uumame malee uumamaan kan hin jirre ta’uu isaati. Kanaafuu deebiin sirriin A (True) dha.'
  },
  {
    id: 'anth-2015-final-q4',
    courseId: 'anth-1012',
    courseCode: 'Anth 1012',
    year: '2015 Final',
    examType: 'final',
    questionType: 'true_false',
    difficulty: 'easy',
    topic: 'Human Biological Variation',
    points: 1,
    question: 'Part I (True/False): Human being’s hereditary physical traits distributed on the basis of clear racial boundaries.',
    options: ['True', 'False'],
    correctAnswer: 1,
    hint: 'Do traits like skin color change abruptly at borders or gradually across geography?',
    explanation: 'False. Human hereditary physical traits (such as skin color, hair texture, and stature) are distributed **gradually and continuously (clinally)** across geographic regions, with **no sharp or clear racial boundaries**. Option B (False) is correct.',
    explanationAmharic: 'ሐሰት (False) ነው። የሰው ልጅ በዘር የሚተላለፉ አካላዊ ባሕርያት (እንደ የቆዳ ቀለምና የፀጉር አይነት) ግልጽ በሆነ የዘር ድንበር ሳይሆን በጂኦግራፊያዊ ቀጣይነት (gradually/clinally) የሚሰራጩ ናቸው። ስለዚህ ትክክለኛው መልስ B (False) ነው።',
    explanationAfaanOromo: 'Soba (False) dha. Amaloowwan qaamaa sanyiin daddarban (kan akka bifa gogaa fi rifeensaa) daangaa sanyii ifa ta’een osoo hin taane haala walitti fufiinsa qabuu fi suuta suutaan (clinally) raabsamu. Kanaafuu deebiin sirriin B (False) dha.'
  },
  {
    id: 'anth-2015-final-q5',
    courseId: 'anth-1012',
    courseCode: 'Anth 1012',
    year: '2015 Final',
    examType: 'final',
    questionType: 'true_false',
    difficulty: 'easy',
    topic: 'Theories of Ethnicity: Constructivism',
    points: 1,
    question: 'Part I (True/False): Constructivism holds that ethnicity is constructed and that ethnic identities are not singular, nor they are fixed.',
    options: ['True', 'False'],
    correctAnswer: 0,
    hint: 'Unlike primordialism, how does social constructivism view ethnic identity?',
    explanation: 'True. The **constructivist** (social constructionist) model, associated with scholars like Fredrik Barth, holds that ethnicity is socially constructed through ongoing interaction—meaning ethnic identities are **multiple (not singular), fluid, and changing (not fixed)**. Option A (True) is correct.',
    explanationAmharic: 'እውነት (True) ነው። የኮንስትራክቲቪዝም (Constructivism) ንድፈ-ሀሳብ ብሔራዊ/ጎሳዊ ማንነት በማኅበራዊ ግንኙነት የሚገነባ እንጂ አንድ አይነት (singular) ወይም የማይለወጥ (fixed) እንዳልሆነ ይገልጻል። ስለዚህ ትክክለኛው መልስ A (True) ነው።',
    explanationAfaanOromo: 'Dhugaa (True) dha. Yaad-rimeen Konistiraaktiviizimii (Constructivism) eenyummaan sabaa walitti dhufeenya hawaasummaatiin kan ijaaramu malee tokko qofa ykn kan hin jijjiiramne (fixed) akka hin taane ibsa. Kanaafuu deebiin sirriin A (True) dha.'
  },
  {
    id: 'anth-2015-final-q6',
    courseId: 'anth-1012',
    courseCode: 'Anth 1012',
    year: '2015 Final',
    examType: 'final',
    questionType: 'true_false',
    difficulty: 'medium',
    topic: 'Customary Governance and Social Harmony',
    points: 1,
    question: 'Part I (True/False): A relatively egalitarian distribution of customary political power underpins the institutions that promote social harmony in Ethiopia.',
    options: ['True', 'False'],
    correctAnswer: 0,
    hint: 'Think of Gadaa, Baalle, and Dere Woga power sharing and consensus building.',
    explanation: 'True. As emphasized in Ethiopian social anthropology (Chapter 7), indigenous governance systems such as Gadaa, Baalle, and Dere Woga rely on **relatively egalitarian, participatory, and consensus-based distribution of customary power**, which promotes social harmony and peaceful conflict resolution. Option A (True) is correct.',
    explanationAmharic: 'እውነት (True) ነው። በኢትዮጵያ የሚገኙ ሀገር በቀል የአስተዳደር ሥርዓቶች (እንደ ገዳ፣ ባሌ እና ደሬ ወጋ) በአንጻራዊ ሁኔታ እኩልነትና ተሳትፎ ላይ የተመሠረተ የሥልጣን ክፍፍል ስላላቸው ማኅበራዊ ሰላምና ስምምነትን ያጠናክራሉ። ስለዚህ ትክክለኛው መልስ A (True) ነው።',
    explanationAfaanOromo: 'Dhugaa (True) dha. Sirnootni bulchiinsa aadaa Itoophiyaa (kan akka Gadaa, Baalle fi Dere Woga) qoodiinsa aangoo walqixxummaa fi hirmaannaa irratti hundaa’e qabaachuun nagaa fi tokkummaa hawaasaa cimsu. Kanaafuu deebiin sirriin A (True) dha.'
  },
  {
    id: 'anth-2015-final-q7',
    courseId: 'anth-1012',
    courseCode: 'Anth 1012',
    year: '2015 Final',
    examType: 'final',
    questionType: 'true_false',
    difficulty: 'easy',
    topic: 'Racial Classifications and Society',
    points: 1,
    question: 'Part I (True/False): The different racial classifications that exist in Ethiopia today and elsewhere are often not based on scientific criteria and common good.',
    options: ['True', 'False'],
    correctAnswer: 0,
    hint: 'Are everyday racial labels grounded in biology or social bias?',
    explanation: 'True. Racial classifications used in society are typically rooted in **social stereotypes, historical prejudice, and power hierarchies** rather than valid scientific/biological criteria or the common good. Option A (True) is correct.',
    explanationAmharic: 'እውነት (True) ነው። በኢትዮጵያም ሆነ በሌላው ዓለም የሚታዩት የዘር ምደባዎች በሳይንሳዊ መመዘኛና በጋራ ጥቅም ላይ ሳይሆን በማኅበራዊ አመለካከትና በታሪካዊ አድልዎ ላይ የተመሠረቱ ናቸው። ስለዚህ ትክክለኛው መልስ A (True) ነው።',
    explanationAfaanOromo: 'Dhugaa (True) dha. Qoodinsi sanyii Itoophiyaa fi biyyoota biroo keessatti argamu ulaagaa saayinsawaa fi faayidaa waliinii irratti osoo hin taane ilaalcha hawaasaa fi loogii seenaa irratti kan hundaa’edha. Kanaafuu deebiin sirriin A (True) dha.'
  },
  {
    id: 'anth-2015-final-q8',
    courseId: 'anth-1012',
    courseCode: 'Anth 1012',
    year: '2015 Final',
    examType: 'final',
    questionType: 'true_false',
    difficulty: 'easy',
    topic: 'Theories of Ethnicity: Primordialism',
    points: 1,
    question: 'Part I (True/False): Primordial model of ethnicity states that a person can change his/her ethnicity through achievement once he/she migrated out of the family he/she born in.',
    options: ['True', 'False'],
    correctAnswer: 1,
    hint: 'Does primordialism see ethnicity as changeable or fixed at birth?',
    explanation: 'False. The **primordial model** asserts that ethnicity is **fixed, immutable, and ascribed at birth** through blood ties, ancestry, and kinship. It claims a person **cannot** change their ethnicity through migration or personal achievement. Option B (False) is correct.',
    explanationAmharic: 'ሐሰት (False) ነው። የፕራይሞርዲያል (Primordial) ንድፈ-ሀሳብ ብሔራዊ/ጎሳዊ ማንነት ከተወለዱ ጀምሮ **የማይለወጥ (fixed/immutable)** እንደሆነ ስለሚገልጽ፣ በስደት ወይም በግል ስኬት መቀየር ይቻላል የሚለው ሀሳብ የተሳሳተ ነው። ስለዚህ ትክክለኛው መልስ B (False) ነው።',
    explanationAfaanOromo: 'Soba (False) dha. Yaad-rimeen Piraayimooridiyaalii (Primordial) eenyummaan sabaa dhalootaan kan kennamuu fi **kan hin jijjiiramne (fixed)** jedhee waan amanuuf godaansaan ykn milkaa’inaan jijjiiramuu ni danda’a kan jedhu dogoggora. Kanaafuu deebiin sirriin B (False) dha.'
  },
  {
    id: 'anth-2015-final-q9',
    courseId: 'anth-1012',
    courseCode: 'Anth 1012',
    year: '2015 Final',
    examType: 'final',
    questionType: 'true_false',
    difficulty: 'easy',
    topic: 'Human Equality in Anthropology',
    points: 1,
    question: 'Part I (True/False): Anthropology assumes that there is no inferiority or superiority between males and females, as well as between the different groups of people in the world.',
    options: ['True', 'False'],
    correctAnswer: 0,
    hint: 'Does anthropology support equality among genders and human groups?',
    explanation: 'True. Anthropology is founded on the principle of **human equality**—it rejects biological determinism and holds that no gender, race, ethnic group, or culture is inherently superior or inferior to another. Option A (True) is correct.',
    explanationAmharic: 'እውነት (True) ነው። አንትሮፖሎጂ በወንዶችና በሴቶች መካከልም ሆነ በተለያዩ የዓለም ሕዝቦችና ባሕሎች መካከል ምንም አይነት የበላይነት ወይም የበታችነት እንደሌለ ያምናል። ስለዚህ ትክክለኛው መልስ A (True) ነው።',
    explanationAfaanOromo: 'Dhugaa (True) dha. Antirooppooloojiin dhiiraa fi dubartii gidduutti akkasumas gareewwan ummata addunyaa gidduutti olaantummaan ykn gadi aantummaan akka hin jirre amana. Kanaafuu deebiin sirriin A (True) dha.'
  },
  {
    id: 'anth-2015-final-q10',
    courseId: 'anth-1012',
    courseCode: 'Anth 1012',
    year: '2015 Final',
    examType: 'final',
    questionType: 'true_false',
    difficulty: 'easy',
    topic: 'Holism in Anthropology',
    points: 1,
    question: 'Part I (True/False): Anthropologists treat humanity merely from biological aspects.',
    options: ['True', 'False'],
    correctAnswer: 1,
    hint: 'Remember the biocultural and holistic approach of anthropology.',
    explanation: 'False. Anthropology is **holistic and biocultural**: it studies humanity from **both biological and socio-cultural** (plus linguistic, historical, and archaeological) aspects—never merely from biological ones. Option B (False) is correct.',
    explanationAmharic: 'ሐሰት (False) ነው። አንትሮፖሎጂ ሁለንተናዊ (holistic) ሳይንስ ስለሆነ የሰውን ልጅ በባዮሎጂያዊ ገጽታ ብቻ ሳይሆን በ**ባሕላዊ፣ ማኅበራዊ፣ ቋንቋዊና ታሪካዊ** ገጽታዎቹም ጭምር ያጠናል። ስለዚህ ትክክለኛው መልስ B (False) ነው።',
    explanationAfaanOromo: 'Soba (False) dha. Antirooppooloojiin saayinsii waliigalaa (holistic) waan ta’eef nama gama baayoloojii qofaan osoo hin taane gama **aadaa, hawaasummaa, afaanii fi seenaatiin** qorata. Kanaafuu deebiin sirriin B (False) dha.'
  },

  // =========================================================================
  // PART II: MULTIPLE CHOICE (Questions 11 - 30, #1 - #20, 1 point each)
  // =========================================================================
  {
    id: 'anth-2015-final-q11',
    courseId: 'anth-1012',
    courseCode: 'Anth 1012',
    year: '2015 Final',
    examType: 'final',
    questionType: 'multiple_choice',
    difficulty: 'medium',
    topic: 'Gedeo Baalle Governance Hierarchy',
    points: 1,
    question: 'Part II (#1): Which of the following is true about the administrative hierarchies in Balle system of Gedeo people in ascending order?',
    options: [
      'A. Roga → Abbaa Gadaa → Hulla Hayyicha → Songo Hayyicha',
      'B. Abbaa Gadaa → Roga → Hulla Hayyicha → Songo Hayyicha',
      'C. Hulla Hayyicha → Songo Hayyicha → Roga → Abbaa Gadaa',
      'D. Songo Hayyicha → Hulla Hayyicha → Roga → Abbaa Gadaa'
    ],
    correctAnswer: 3,
    hint: 'Ascending order means from the lowest village council up to the highest leader.',
    explanation: 'In the **Gedeo Baalle** indigenous governance system, the **ascending** (lowest to highest) administrative hierarchy is: **Songo Hayyicha** (village council) → **Hulla Hayyicha** (higher/district council) → **Roga** (territorial/clan head) → **Abbaa Gadaa** (highest leader of the Baalle system). Option D is correct.',
    explanationAmharic: 'በጌዴኦ **ባሌ (Baalle)** ሀገር በቀል የአስተዳደር ሥርዓት ከዝቅተኛ ወደ ከፍተኛ (ascending order) ያለው ተዋረድ፡ **ሶንጎ ሃይቻ (Songo Hayyicha)** → **ሁላ ሃይቻ (Hulla Hayyicha)** → **ሮጋ (Roga)** → **አባ ገዳ (Abbaa Gadaa)** ነው። ስለዚህ ትክክለኛው መልስ D ነው።',
    explanationAfaanOromo: 'Sirna bulchiinsa aadaa Gedeoo **Baalle** keessatti tartiibni aangoo gadi irraa gara oliitti (ascending order): **Songo Hayyicha** → **Hulla Hayyicha** → **Roga** → **Abbaa Gadaa** dha. Kanaafuu deebiin sirriin D dha.'
  },
  {
    id: 'anth-2015-final-q12',
    courseId: 'anth-1012',
    courseCode: 'Anth 1012',
    year: '2015 Final',
    examType: 'final',
    questionType: 'multiple_choice',
    difficulty: 'easy',
    topic: 'Diversity vs. Negative Ethnic Phenomena',
    points: 1,
    question: 'Part II (#2): Among the following which is odd about the current anthropological situation in Ethiopia?',
    options: [
      'A. Ethnicism',
      'B. Ethnic warfare',
      'C. Ethnocentrism',
      'D. Ethno-cultural diversity',
      'E. None of the above'
    ],
    correctAnswer: 3,
    hint: 'Three options describe divisive/negative phenomena; one describes a natural positive reality.',
    explanation: 'Ethnicism, ethnic warfare, and ethnocentrism are all **negative, divisive, or conflict-generating** phenomena. By contrast, **ethno-cultural diversity** is a natural, positive feature and strength of Ethiopian society, making it the odd one out. Option D is correct.',
    explanationAmharic: 'ኢትኒሲዝም (Ethnicism)፣ የጎሳ ጦርነት (Ethnic warfare) እና ኢትኖሴንትሪዝም (Ethnocentrism) ሦስቱም አሉታዊና ግጭት ፈጣሪ ክስተቶች ናቸው። **የብሔርና የባሕል ብዝሃነት (Ethno-cultural diversity)** ግን ተፈጥሯዊና አዎንታዊ የኢትዮጵያ መገለጫ ስለሆነ የተለየው (odd) እሱ ነው። መልሱ D ነው።',
    explanationAfaanOromo: 'Sanyummaan (Ethnicism), waraanni sabaa (Ethnic warfare) fi ethnocentrism wantoota gadhee fi walitti bu’iinsa uumanidha. **Bittinnaa’inni ykn garaagarummaan sabaa fi aadaa (Ethno-cultural diversity)** garuu uumamaa fi gaarii waan ta’eef isa adda ta’e (odd) dha. Deebiin sirriin D dha.'
  },
  {
    id: 'anth-2015-final-q13',
    courseId: 'anth-1012',
    courseCode: 'Anth 1012',
    year: '2015 Final',
    examType: 'final',
    questionType: 'multiple_choice',
    difficulty: 'medium',
    topic: 'Theories of Ethnicity: Primordialism',
    points: 1,
    question: 'Part II (#3): The following are the central assumption of primordial model of ethnicity except one.',
    options: [
      'A. Ethnicity is birth ascribed identity.',
      'B. Ethnic membership or identities of individuals and groups are subjective.',
      'C. Ethnic boundaries, which demarcate who is a member of an ethnic and who is not, are immutable.',
      'D. Common ancestry determines ethnicity and ethnic identity.'
    ],
    correctAnswer: 1,
    hint: 'Primordialism treats ethnicity as objective and fixed by birth, not subjective.',
    explanation: 'Primordialism assumes that ethnicity is **birth-ascribed (A)**, **immutable (C)**, and determined by **common ancestry/blood ties (D)**. Saying ethnic membership is **subjective (B)** belongs to **constructivism/subjectivist** approaches, not primordialism. Option B is correct.',
    explanationAmharic: 'የፕራይሞርዲያል (Primordial) ንድፈ-ሀሳብ ብሔራዊ ማንነት በትውልድ የሚገኝ (A)፣ የማይለወጥ (C) እና በጋራ የዘር ሐረግ የሚወሰን (D) ነው ይላል። ማንነት **ተጨባጭ ያልሆነ/ግላዊ እይታ (subjective)** ነው የሚለው (B) የኮንስትራክቲቪዝም እንጂ የፕራይሞርዲያል አይደለም። መልሱ B ነው።',
    explanationAfaanOromo: 'Yaad-rimeen Piraayimooridiyaalii eenyummaan sabaa dhalootaan kan kennamu (A), kan hin jijjiiramne (C) fi sanyii waloo irratti kan hundaa’e (D) jedha. Eenyummaan **ilaalcha mataa ofii (subjective)** dha kan jedhu (B) yaada Konistiraaktiviizimii ti. Deebiin sirriin B dha.'
  },
  {
    id: 'anth-2015-final-q14',
    courseId: 'anth-1012',
    courseCode: 'Anth 1012',
    year: '2015 Final',
    examType: 'final',
    questionType: 'multiple_choice',
    difficulty: 'medium',
    topic: 'Race, Prejudice, and Discrimination',
    points: 1,
    question: 'Part II (#4): From anthropological point of view, which of the following is false?',
    options: [
      'A. Race, like ethnicity in general, is a cultural construction rather than a biological reality.',
      'B. Ethnic and racial conflicts often arise in reaction to prejudice or discrimination.',
      'C. Various forms of discrimination still exist in many parts of the world in different subtle ways.',
      'D. All of the above',
      'E. None of the above'
    ],
    correctAnswer: 4,
    hint: 'Check A, B, and C individually—are any of them anthropologically false?',
    explanation: 'All three statements are **true** in anthropology: (A) race is a cultural/social construct rather than a biological reality; (B) ethnic and racial conflicts often arise from prejudice or discrimination; and (C) subtle forms of discrimination still persist globally. Therefore **none** of them are false. Option E is correct.',
    explanationAmharic: 'A፣ B እና C ሦስቱም በአንትሮፖሎጂ **እውነት** ናቸው፡ ዘር ባዮሎጂያዊ እውነታ ሳይሆን ማኅበራዊ ግንባታ ነው (A)፣ ግጭቶች ብዙውን ጊዜ ከጭፍን ጥላቻና አድልዎ ይነሳሉ (B) እና ስውር አድልዎዎች አሁንም በዓለም ላይ አሉ (C)። ስለዚህ ሐሰት የሆነ አንዱም የለም (**E. None of the above**)።',
    explanationAfaanOromo: 'Himoonni A, B fi C sadanuu antirooppooloojii keessatti **dhugaa** dha. Kanaafuu soba kan ta’e tokkollee hin jiru (**E. None of the above**). Deebiin sirriin E dha.'
  },
  {
    id: 'anth-2015-final-q15',
    courseId: 'anth-1012',
    courseCode: 'Anth 1012',
    year: '2015 Final',
    examType: 'final',
    questionType: 'multiple_choice',
    difficulty: 'easy',
    topic: 'Key Anthropological Concepts: Evolution',
    points: 1,
    question: 'Part II (#5): ________ is the key anthropological concept that addresses perplexing questions regarding human being’s distant origin, current stage of growth, forms of adaptation, and predicts future direction of development.',
    options: [
      'A. Evolution',
      'B. Adaptation',
      'C. Comparative approach',
      'D. Cultural relativism',
      'E. C and D are correct'
    ],
    correctAnswer: 0,
    hint: 'Which concept traces distant origins, current development, adaptation, and future direction?',
    explanation: '**Evolution** is the central concept in anthropology and biology that explains human beings’ distant origins, current biological and cultural stage, forms of adaptation to environments, and likely future trajectory. Option A is correct.',
    explanationAmharic: '**ዝግመተ-ለውጥ (Evolution)** የሰው ልጅን የሩቅ አመጣጥ፣ የአሁኑን የዕድገት ደረጃ፣ ከአካባቢ ጋር የመላመድ መንገዶችንና የወደፊት አቅጣጫውን የሚያብራራ ቁልፍ የአንትሮፖሎጂ ፅንሰ-ሀሳብ ነው። ስለዚህ ትክክለኛው መልስ A ነው።',
    explanationAfaanOromo: '**Jijjiiramni suuta suutaa (Evolution)** yaad-rimee ijoo madda namaa kan fagoo, sadarkaa guddinaa ammaa, haala madaquu fi kallattii gara fuulduraa ibsuudha. Kanaafuu deebiin sirriin A dha.'
  },
  {
    id: 'anth-2015-final-q16',
    courseId: 'anth-1012',
    courseCode: 'Anth 1012',
    year: '2015 Final',
    examType: 'final',
    questionType: 'multiple_choice',
    difficulty: 'easy',
    topic: 'Culture as Distinctly Human',
    points: 1,
    question: 'Part II (#6): Which of the following choice shows the difference between human being and other animals?',
    options: [
      'A. Both are relying on instinctive behavior to survive.',
      'B. Culture is distinctive to human while it is missing among lower animals',
      'C. Both have the capacity to create and make use of culture..',
      'D. All are answers.'
    ],
    correctAnswer: 1,
    hint: 'Which statement states a *difference* rather than a similarity?',
    explanation: 'Unlike other animals that rely predominantly on biological instincts, **culture**—learned, shared, symbolic, and cumulative—is **distinctive to human beings** and absent among lower animals. Option B is correct.',
    explanationAmharic: 'ሌሎች እንስሳት በዋናነት በደመ-ነፍስ (instinct) ሲመሩ፣ **ባሕል (Culture)** ለሰው ልጆች ብቻ የተለየ ሲሆን በዝቅተኛ እንስሳት ዘንድ አይገኝም። ስለዚህ ትክክለኛው መልስ B ነው።',
    explanationAfaanOromo: 'Bineensonni biroo baay’inaan amala uumamaa (instinct) irratti yeroo hirkatani, **aadaan (Culture)** namaaf adda ta’ee bineensota gadi aanoo biratti hin argamu. Kanaafuu deebiin sirriin B dha.'
  },
  {
    id: 'anth-2015-final-q17',
    courseId: 'anth-1012',
    courseCode: 'Anth 1012',
    year: '2015 Final',
    examType: 'final',
    questionType: 'multiple_choice',
    difficulty: 'easy',
    topic: 'Theories of Ethnicity: Instrumentalism',
    points: 1,
    question: 'Part II (#7): Ethnicity is politically architected tool that politicians consume for divide and rule. To which of the following approach does this idea belong?',
    options: [
      'A. Constructive approach',
      'B. Instrumentalist approach',
      'C. Primordial approach',
      'D. Biological approach'
    ],
    correctAnswer: 1,
    hint: 'Which theory treats ethnicity literally as a “tool” or “instrument” for political gain?',
    explanation: 'The **Instrumentalist approach** (also called the situational approach) argues that ethnicity is a strategic **tool/instrument** mobilized by elites and politicians to pursue power, economic resources, or divide-and-rule strategies. Option B is correct.',
    explanationAmharic: '**ኢንስትሩሜንታሊስት አቀራረብ (Instrumentalist approach)** ብሔራዊ/ጎሳዊ ማንነትን ፖለቲከኞችና ልሂቃን ለሥልጣን፣ ለኢኮኖሚ ጥቅም እና "ከፋፍለህ ግዛ" ዓላማ እንደ **መሣሪያ (tool)** የሚጠቀሙበት አድርጎ ይመለከታል። ስለዚህ ትክክለኛው መልስ B ነው።',
    explanationAfaanOromo: '**Ilaalchi Instirumentaalistii (Instrumentalist approach)** eenyummaan sabaa meeshaa siyaasaa kan abbootiin aangoo aangoo fi faayidaa argachuuf (qoqqoodanii bulchuuf) itti fayyadaman akka ta’e ibsa. Kanaafuu deebiin sirriin B dha.'
  },
  {
    id: 'anth-2015-final-q18',
    courseId: 'anth-1012',
    courseCode: 'Anth 1012',
    year: '2015 Final',
    examType: 'final',
    questionType: 'multiple_choice',
    difficulty: 'easy',
    topic: 'Marginalized Groups in Ethiopia',
    points: 1,
    question: 'Part II (#8): Which of the following groups are mostly marginalized in Ethiopian societies?',
    options: [
      'A. Females',
      'B. Handcraft occupational groups',
      'C. Children’s',
      'D. People with disabilities',
      'E. All are answers'
    ],
    correctAnswer: 4,
    hint: 'Consider gender, occupational minorities, age, and disability together.',
    explanation: 'All four groups—**women/females**, **handcraft occupational groups** (potters, smiths, tanners, weavers), **children**, and **people with disabilities**—are identified in Anth 1012 as vulnerable and marginalized groups in Ethiopian societies. Option E is correct.',
    explanationAmharic: 'በኢትዮጵያ ማኅበረሰብ ውስጥ ሴቶች (A)፣ የእጅ ጥበብ ሙያተኞች (B)፣ ሕፃናት (C) እና አካል ጉዳተኞች (D) **ሁሉም** ተጋላጭና የተገለሉ ቡድኖች ተብለው ይታወቃሉ። ስለዚህ ትክክለኛው መልስ **E (All are answers)** ነው።',
    explanationAfaanOromo: 'Hawaasa Itoophiyaa keessatti dubartoonni (A), ogeeyyiin ogummaa harkaa (B), daa’imman (C) fi namoonni qaama miidhaman (D) **hunduu** gareewwan moggaatti dhiibamanii fi saaxilamoodha. Deebiin sirriin **E** dha.'
  },
  {
    id: 'anth-2015-final-q19',
    courseId: 'anth-1012',
    courseCode: 'Anth 1012',
    year: '2015 Final',
    examType: 'final',
    questionType: 'multiple_choice',
    difficulty: 'medium',
    topic: 'Gamo Dere Woga Justice Hierarchy',
    points: 1,
    question: 'Part II (#9): In Dere Woga indigenous justice system of Gamo community, which administrative unit is in charge of resolving minor conflicts down at the village level at first?',
    options: [
      'A. Dere Dubusha',
      'B. Sub-Dere dubusha',
      'C. Guta Dubusha',
      'D. Dere Cima'
    ],
    correctAnswer: 2,
    hint: 'Which Dubusha sits at the lowest (neighborhood/village) tier?',
    explanation: 'In the Gamo **Dere Woga** system, conflicts are handled hierarchically: **Guta Dubusha** is the lowest **village/neighborhood-level** assembly that resolves minor disputes first, before escalation to *Sub-Dere Dubusha* and finally *Dere Dubusha*. Option C is correct.',
    explanationAmharic: 'በጋሞ **ደሬ ወጋ (Dere Woga)** ሀገር በቀል የፍትሕ ሥርዓት ቀላል ግጭቶችን መጀመሪያ በመንደር ደረጃ የሚፈታው ዝቅተኛው ጉባኤ **ጉታ ዱቡሻ (Guta Dubusha)** ነው። ስለዚህ ትክክለኛው መልስ C ነው።',
    explanationAfaanOromo: 'Sirna haqaa aadaa Gamo **Dere Woga** keessatti walitti bu’iinsa xixiqqaa sadarkaa gandaatti jalqaba irratti kan furu **Guta Dubusha** dha. Kanaafuu deebiin sirriin C dha.'
  },
  {
    id: 'anth-2015-final-q20',
    courseId: 'anth-1012',
    courseCode: 'Anth 1012',
    year: '2015 Final',
    examType: 'final',
    questionType: 'multiple_choice',
    difficulty: 'medium',
    topic: 'Biocultural Evolution',
    points: 1,
    question: 'Part II (#10): How the bio-cultural evolution does helped humanity to evolve to the current stage?',
    options: [
      'A. The increased consumption of proteins that negatively affect human anatomy.',
      'B. The emergence of cultural artifacts that hindered human biological evolution.',
      'C. The use of clothes helped human bodies to survive in harsher environments.',
      'D. None of the above statements are answers'
    ],
    correctAnswer: 2,
    hint: 'Which option shows culture *helping* human biological survival?',
    explanation: 'In **biocultural evolution**, cultural innovations positively interact with human biology to improve survival. For example, **the use of clothes (a cultural artifact)** helped human bodies survive and expand into colder and harsher environments. Options A and B state negative effects that are incorrect. Option C is correct.',
    explanationAmharic: 'በባዮ-ካልቸራል ዝግመተ-ለውጥ (biocultural evolution) ባሕላዊ ፈጠራዎች የሰው ልጅን በሕይወት የመቆየት ዕድል ያሳድጋሉ። ለምሳሌ **ልብስ መልበስ** የሰው ሰውነት ከባድና ቀዝቃዛ አካባቢዎችን ተቋቁሞ እንዲኖር ረድቷል። ስለዚህ ትክክለኛው መልስ C ነው።',
    explanationAfaanOromo: 'Jijjiirama baayoo-aadaa (biocultural evolution) keessatti kalaqni aadaa jiraachuu namaa gargaara. Fakkeenyaaf **uffata uffachuun** qaamni namaa naannoo qorraa fi cimaa keessa akka jiraatu gargaareera. Kanaafuu deebiin sirriin C dha.'
  },
  {
    id: 'anth-2015-final-q21',
    courseId: 'anth-1012',
    courseCode: 'Anth 1012',
    year: '2015 Final',
    examType: 'final',
    questionType: 'multiple_choice',
    difficulty: 'easy',
    topic: 'Ethiopian Culture Areas',
    points: 1,
    question: 'Part II (#11): ________ refers to cultural area where high mobility of people is its major characteristics.',
    options: [
      'A. Enset Culture',
      'B. Plough culture',
      'C. Cultural area',
      'D. Pastoral culture'
    ],
    correctAnswer: 3,
    hint: 'Which livelihood system moves seasonally in search of pasture and water?',
    explanation: '**Pastoral culture area** (typically found in Ethiopia’s arid and semi-arid lowlands) is characterized by **high seasonal mobility** as herders move with their livestock in search of pasture and water. Option D is correct.',
    explanationAmharic: '**አርብቶ አደር ባሕላዊ አካባቢ (Pastoral culture)** ከብቶችን ይዞ ግጦሽና ውሃ ፍለጋ ከቦታ ቦታ በመንቀሳቀስ (**ከፍተኛ እንቅስቃሴ/mobility**) የሚታወቅ የባሕል ቀጠና ነው። ስለዚህ ትክክለኛው መልስ D ነው።',
    explanationAfaanOromo: '**Aadaan horsiisee bulaa (Pastoral culture)** bishaanii fi dheedicha barbaacha beeylada waliin sochii olaanaa (high mobility) gochuun beekama. Kanaafuu deebiin sirriin D dha.'
  },
  {
    id: 'anth-2015-final-q22',
    courseId: 'anth-1012',
    courseCode: 'Anth 1012',
    year: '2015 Final',
    examType: 'final',
    questionType: 'multiple_choice',
    difficulty: 'easy',
    topic: 'Causes of Marginalization',
    points: 1,
    question: 'Part II (#12): Why do people marginalize others? Because, ________.',
    options: [
      'A. The marginalized people are considered as insignificant.',
      'B. Social interactions with marginalized people are mostly considered as impure.',
      'C. Marginalized people are socially believed as peripheral.',
      'D. All of the above statements are answers.'
    ],
    correctAnswer: 3,
    hint: 'All three attitudes reflect common cultural justifications for exclusion.',
    explanation: 'Marginalization occurs when dominant groups view marginalized people as **insignificant (A)**, treat social interaction with them as **impure (B)**, and consider them **socially peripheral (C)**. Thus all statements apply. Option D is correct.',
    explanationAmharic: 'ሰዎች ሌሎችን የሚያገሉት ዝቅተኛና ዋጋ ቢስ አድርገው ስለሚቆጥሯቸው (A)፣ ከእነሱ ጋር ያለ ግንኙነት "ንጹሕ ያልሆነ" ተብሎ ስለሚታሰብ (B) እና የማኅበረሰቡ ዳር/መጨረሻ ተደርገው ስለሚታዩ (C) ነው። ስለዚህ **D (ሁሉም መልስ ናቸው)** ትክክል ነው።',
    explanationAfaanOromo: 'Namoonni warra kaan moggaatti kan dhiiban akka gatii hin qabnetti ilaaluun (A), walitti dhufeenyi isaanii akka "xuraa’aatti" waan yaadamuuf (B) fi akka daangaa hawaasaa irra jiraataniitti waan ilaalaniif (C). Kanaafuu deebiin sirriin **D** dha.'
  },
  {
    id: 'anth-2015-final-q23',
    courseId: 'anth-1012',
    courseCode: 'Anth 1012',
    year: '2015 Final',
    examType: 'final',
    questionType: 'multiple_choice',
    difficulty: 'medium',
    topic: 'Forms of Marginalization: Social vs. Cultural/Spatial/Economic',
    points: 1,
    question: 'Part II (#13): Which one of the following statement is correct about Social marginalization that craft-workers are facing?',
    options: [
      'A. Stereotypes manifested through negative labels',
      'B. An exclusion from certain production and exchange activities',
      'C. Intentional exclusion of craft workers from the central areas.',
      'D. Exclusion from major networks that connect the community.'
    ],
    correctAnswer: 3,
    hint: 'Distinguish cultural (stereotypes), economic (production/exchange), spatial (central areas), and *social* (community networks).',
    explanation: '**Social marginalization** specifically means **exclusion from major social networks, marriage, burial associations, and institutions that connect the community (D)**. (Option A is *cultural*, B is *economic*, and C is *spatial* marginalization.) Option D is correct.',
    explanationAmharic: '**ማኅበራዊ መገለል (Social marginalization)** ማለት ማኅበረሰቡን ከሚያገናኙ ዋና ዋና ማኅበራዊ ትስስሮች (ጋብቻ፣ እድር፣ ዝግጅቶች) መገለል (D) ነው። (A ባሕላዊ፣ B ኢኮኖሚያዊ፣ C ቦታዊ መገለል ናቸው።) ስለዚህ መልሱ D ነው።',
    explanationAfaanOromo: '**Moggaatti dhiibamuun hawaasummaa (Social marginalization)** hirmaannaa fi tokkummaa hawaasaa (kan akka gaa’elaa, iddirii fi waldaalee) irraa dhorkamuu (D) dha. (A aadaa, B diinagdee, C bakka/iddoo ti.) Deebiin sirriin D dha.'
  },
  {
    id: 'anth-2015-final-q24',
    courseId: 'anth-1012',
    courseCode: 'Anth 1012',
    year: '2015 Final',
    examType: 'final',
    questionType: 'multiple_choice',
    difficulty: 'easy',
    topic: 'Customary Conflict Resolution Institutions',
    points: 1,
    question: 'Part II (#14): Which one of the following statement is correct about customary conflict resolution institutions in Ethiopia?',
    options: [
      'A. Preference and respect for elders incline to be based on dishonesty and bias.',
      'B. Indigenous dispute resolution practices focuses on punishment not restoring social relationships.',
      'C. High involvement of elders at different stages of conflict resolution.',
      'D. Entirely, indigenous justice systems are similar irrespective of differences in location.'
    ],
    correctAnswer: 2,
    hint: 'Customary justice focuses on elders, honesty, restoration, and varies across communities.',
    explanation: 'A defining feature of Ethiopia’s customary conflict resolution institutions is the **high involvement of respected elders** at every stage of mediation, reconciliation, and peacebuilding (C). Unlike formal courts, they prioritize restoring relationships rather than punishment, and they vary across ethnic groups. Option C is correct.',
    explanationAmharic: 'የኢትዮጵያ ሀገር በቀል የግጭት አፈታት ተቋማት ዋነኛ መገለጫ **በተለያዩ የግጭት አፈታት ደረጃዎች የሽማግሌዎች ከፍተኛ ተሳትፎ** (C) ነው። ትኩረታቸው ቅጣት ሳይሆን ማኅበራዊ ግንኙነትን ማደስ ነው። ስለዚህ ትክክለኛው መልስ C ነው።',
    explanationAfaanOromo: 'Amalli ijoon dhaabbilee araaraa aadaa Itoophiyaa sadarkaa adda addaa irratti **hirmaannaa olaanaa jaarsolii** (C) qabaachuu isaati. Xiyyeeffannoon isaanii adabbii osoo hin taane hariiroo hawaasaa deebisanii ijaaruudha. Deebiin sirriin C dha.'
  },
  {
    id: 'anth-2015-final-q25',
    courseId: 'anth-1012',
    courseCode: 'Anth 1012',
    year: '2015 Final',
    examType: 'final',
    questionType: 'multiple_choice',
    difficulty: 'easy',
    topic: 'Features of an Ethnic Group',
    points: 1,
    question: 'Part II (#15): Even if they are distributed across the world, the land of Israel has a large place on the heart of Jewish peoples. Which features of ethnic group can describe more the above statement?',
    options: [
      'A. A link with a homeland',
      'B. A myth of common ancestry',
      'C. Shared historical memories',
      'D. Having one or more elements of common culture'
    ],
    correctAnswer: 0,
    hint: 'Focus on the phrase “the land of Israel has a large place on the heart”.',
    explanation: 'According to Hutchinson & Smith’s six features of an ethnic group (Anth 1012 Chapter 6), attachment to an ancestral territory even while living in diaspora exemplifies **a link with a homeland**. Option A is correct.',
    explanationAmharic: 'በተለያዩ የዓለም ክፍሎች ተበትነው ቢኖሩም ከቀደመው አገር/መሬት (እስራኤል) ጋር ያላቸው ጥልቅ ስሜታዊ ቁርኝት **ከትውልድ አገር ጋር ያለ ትስስር (a link with a homeland)** የተባለውን የብሔር/ጎሳ መገለጫ ያሳያል። ስለዚህ መልሱ A ነው።',
    explanationAfaanOromo: 'Addunyaa irra faffaca’anii jiraatanis biyya abbaa/dachee (Israa’el) waliin hidhata cimaa qabaachuun **hidhata biyya abbaa waliin qabamu (a link with a homeland)** agarsiisa. Kanaafuu deebiin sirriin A dha.'
  },
  {
    id: 'anth-2015-final-q26',
    courseId: 'anth-1012',
    courseCode: 'Anth 1012',
    year: '2015 Final',
    examType: 'final',
    questionType: 'multiple_choice',
    difficulty: 'easy',
    topic: 'Forms of Marginalization: Spatial',
    points: 1,
    question: 'Part II (#16): Due to his job preference as a pottery worker, Mr. Kuwamin placed on the periphery part of the market. What kind of marginalization he faced?',
    options: [
      'A. Economic marginalization',
      'B. Spatial marginalization',
      'C. Cultural marginalization',
      'D. Social marginalization'
    ],
    correctAnswer: 1,
    hint: 'Being placed at the *periphery/edge* refers to physical space/location.',
    explanation: 'Forcing craft-workers to settle or sell their goods at the **physical edge/periphery** of a town, village, or market is **spatial marginalization**. Option B is correct.',
    explanationAmharic: 'አንድ ሰው በሙያው ምክንያት ከገበያው ወይም ከመኖሪያ አካባቢው **ዳር/ጠርዝ (periphery)** ላይ እንዲቀመጥ መገደዱ **ቦታዊ/አካባቢያዊ መገለል (Spatial marginalization)** ይባላል። ስለዚህ ትክክለኛው መልስ B ነው።',
    explanationAfaanOromo: 'Namni tokko ogummaa isaatiin kan ka’e gabaa ykn naannoo jireenyaa **daangaa/qarqara (periphery)** irra akka taa’u godhamuun **moggaatti dhiibamuu bakkaa/iddoo (Spatial marginalization)** jedhama. Deebiin sirriin B dha.'
  },
  {
    id: 'anth-2015-final-q27',
    courseId: 'anth-1012',
    courseCode: 'Anth 1012',
    year: '2015 Final',
    examType: 'final',
    questionType: 'multiple_choice',
    difficulty: 'hard',
    topic: 'Indigenous Governance and Elders’ Councils',
    points: 1,
    question: 'Part II (#17): Which one of the following indigenous system of governance is correctly matched with elders’ council?',
    options: [
      'A. Gadaa → Gurtii',
      'B. Dere Woga → Hulla Hayyicha',
      'C. Dere Woga → Cimuma',
      'D. Baalle → Songo Hayyicha'
    ],
    correctAnswer: 3,
    hint: 'Match each elders’ council with its own ethnic group: Gurtii (Somali), Cimuma (Burji), Songo/Hulla Hayyicha (Gedeo Baalle).',
    explanation: 'In Ethiopia’s indigenous governance systems, **Baalle** (Gedeo) is correctly matched with **Songo Hayyicha**, its local elders’ council. The other pairs are mismatched: *Gurtii* is the Somali elders’ council (not Gadaa), *Hulla Hayyicha* belongs to Gedeo Baalle (not Gamo Dere Woga), and *Cimuma* is the Burji elders’ council (Gamo uses *Dere Cima*). Option D is correct.',
    explanationAmharic: '**ባሌ (Baalle - ጌዴኦ)** ከሽማግሌዎች ጉባኤው **ሶንጎ ሃይቻ (Songo Hayyicha)** ጋር በትክክል ተዛምዷል። ሌሎቹ የተሳሳቱ ናቸው፡ ጉርቲ (Gurtii) የሶማሌ፣ ሁላ ሃይቻ (Hulla Hayyicha) የጌዴኦ፣ ቺሙማ (Cimuma) ደግሞ የቡርጂ ነው። ስለዚህ ትክክለኛው መልስ D ነው።',
    explanationAfaanOromo: '**Baalle (Gedeoo)** yaa’ii jaarsolii isaa **Songo Hayyicha** waliin sirriitti wal-simsiifameera. Kanneen biroo dogoggora: Gurtii kan Somaalee, Hulla Hayyicha kan Gedeoo, Cimuma ammoo kan Burjii ti. Deebiin sirriin D dha.'
  },
  {
    id: 'anth-2015-final-q28',
    courseId: 'anth-1012',
    courseCode: 'Anth 1012',
    year: '2015 Final',
    examType: 'final',
    questionType: 'multiple_choice',
    difficulty: 'medium',
    topic: 'Oromo Gadaa System',
    points: 1,
    question: 'Part II (#18): Which one of the following is false about Gadaa system?',
    options: [
      'A. The Gadaa system is an age grading institution of the Oromo.',
      'B. The role of religion is high in Gadaa system.',
      'C. Gadaa is called a democratic system of governance.',
      'D. Abba Gadaa is the father of law in Gadaa System.'
    ],
    correctAnswer: 3,
    hint: 'Who is the “father of law” in the Gadaa system—Abbaa Gadaa or Abbaa Seeraa?',
    explanation: 'Option D is **false**: in the Oromo Gadaa system, the “father of law” is **Abbaa Seeraa** (while **Abbaa Gadaa / Abbaa Bokkuu** is the president/leader of the Gadaa assembly). Statements A, B, and C are all true. Option D is correct.',
    explanationAmharic: 'D **ሐሰት** ነው፡ በኦሮሞ ገዳ ሥርዓት ውስጥ "የሕግ አባት" (father of law) የሚባለው **አባ ሴራ (Abbaa Seeraa)** እንጂ አባ ገዳ አይደለም (አባ ገዳ የሥርዓቱ/የጉባኤው ርዕስ/መሪ ነው)። ስለዚህ ትክክለኛው መልስ D ነው።',
    explanationAfaanOromo: 'D **soba** dha: Sirna Gadaa Oromoo keessatti "Abbaa Seeraa" kan jedhamu **Abbaa Seeraa** malee Abbaa Gadaa miti (Abbaa Gadaa bulchaa/dura taa’aa Gadaa ti). Kanaafuu deebiin sirriin D dha.'
  },
  {
    id: 'anth-2015-final-q29',
    courseId: 'anth-1012',
    courseCode: 'Anth 1012',
    year: '2015 Final',
    examType: 'final',
    questionType: 'multiple_choice',
    difficulty: 'medium',
    topic: 'Internal vs. External Aspects of Ethnic Identity',
    points: 1,
    question: 'Part II (#19): Which one is odd about aspects of ethnic identity?',
    options: [
      'A. Attitudes and feelings of individual.',
      'B. Speaking an ethnic language.',
      'C. Participation in ethnic personal networks.',
      'D. Participation in ethnic voluntary associations.'
    ],
    correctAnswer: 0,
    hint: 'Three options are observable *external* behaviors; one is an *internal* psychological aspect.',
    explanation: 'In Wsevolod Isajiw’s framework (Anth 1012 Chapter 6), speaking an ethnic language (B), participating in ethnic personal networks (C), and joining ethnic voluntary associations (D) are all **external (observable) aspects** of ethnic identity. **Attitudes and feelings of the individual (A)** is an **internal aspect**, making it the odd one out. Option A is correct.',
    explanationAmharic: 'የብሔር/ጎሳ ቋንቋ መናገር (B)፣ በብሔራዊ ግላዊ ትስስር መሳተፍ (C) እና በበጎ ፈቃድ ማኅበራት መሳተፍ (D) የሚታዩ **ውጫዊ (external) ገጽታዎች** ናቸው። **የግለሰብ አመለካከትና ስሜት (A)** ግን **ውስጣዊ (internal) ገጽታ** ስለሆነ የተለየው እሱ ነው። መልሱ A ነው።',
    explanationAfaanOromo: 'Afaan sabaa dubbachuun (B), qunnamtii dhuunfaa sabaa keessatti hirmaachuun (C) fi waldaalee sabaa keessatti hirmaachuun (D) **gaachana alaa (external aspects)** eenyummaa sabaa ti. **Ilaalchaa fi miira dhuunfaa (A)** garuu **kutaa keessoo (internal aspect)** waan ta’eef isa adda ta’edha. Deebiin sirriin A dha.'
  },
  {
    id: 'anth-2015-final-q30',
    courseId: 'anth-1012',
    courseCode: 'Anth 1012',
    year: '2015 Final',
    examType: 'final',
    questionType: 'multiple_choice',
    difficulty: 'easy',
    topic: 'Gamo Dere Woga Customary Law',
    points: 1,
    question: 'Part II (#20): ________ is a body of rule, norms, and a set of moral values that serve as a wider framework for human conduct and social interactions.',
    options: [
      'A. Dere Cima',
      'B. Dubusha',
      'C. Dere Woga',
      'D. Guta Dubusha'
    ],
    correctAnswer: 2,
    hint: 'Which term literally refers to the customary law and moral code of a Gamo *dere*?',
    explanation: '**Dere Woga** is the indigenous Gamo body of customary rules, norms, and moral values that guides human conduct, governance, and social interactions (*Dere Cima* are the elders, while *Dubusha* is the assembly ground). Option C is correct.',
    explanationAmharic: '**ደሬ ወጋ (Dere Woga)** የሰው ልጅን ባሕርይና ማኅበራዊ ግንኙነት የሚመሩ የጋሞ ሕዝብ ሀገር በቀል ሕጎች፣ ደንቦችና የሞራል እሴቶች ስብስብ ነው። ስለዚህ ትክክለኛው መልስ C ነው።',
    explanationAfaanOromo: '**Dere Woga** seerota, dambiiwwanii fi safuuwwan hawaasummaa Gamo kan amala namaa fi hariiroo hawaasaa qajeelchanidha. Kanaafuu deebiin sirriin C dha.'
  },

  // =========================================================================
  // PART III: MATCHING (Questions 31 - 40, #1 - #10, 1 point each)
  // Column B Pool:
  // A. Comparative approach        J. Cultural Marginalization
  // B. Plough culture area         K. Yakka
  // C. Pastoral culture area       L. Replication
  // D. No answer                   M. Ethnic identity
  // E. Homo sapiens                N. Homo sapiens sapiens
  // F. Abbo Gereb                  O. Cognitive dimensions of ethnic identity
  // G. Variation                   P. Adaption
  // H. Survival of the fittest     Q. Affective dimension of ethnic identity
  // I. Social Marginalization      R. Siqqo
  // =========================================================================
  {
    id: 'anth-2015-final-q31',
    courseId: 'anth-1012',
    courseCode: 'Anth 1012',
    year: '2015 Final',
    examType: 'final',
    questionType: 'matching',
    difficulty: 'medium',
    topic: 'Women’s Indigenous Institutions: Sidama Yakka',
    points: 1,
    question: 'Part III Matching (#1): Match “Sidama women’s association or unity group” with the correct term from Column B.',
    options: [
      'A. Yakka (K)',
      'B. Siqqo (R)',
      'C. Abbo Gereb (F)',
      'D. No answer (D)'
    ],
    correctAnswer: 0,
    hint: 'Do not confuse the women’s *association* with the sacred *stick*.',
    explanation: '**Yakka (K)** is the Sidama women’s indigenous association/unity group that protects women’s rights and promotes peace. By contrast, *Siqqo* is the sacred stick symbolizing women’s dignity and authority. Option A (K. Yakka) is correct.',
    explanationAmharic: '**ያካ (Yakka - K)** የሲዳማ ሴቶች ሀገር በቀል ማኅበር ወይም የአንድነት ቡድን ነው። (ሲቆ/Siqqo ግን ሴቶች መብታቸውን ለማስከበር የሚይዙት የተከበረ በትር ነው።) ስለዚህ ትክክለኛው መልስ K (Yakka) ነው።',
    explanationAfaanOromo: '**Yakka (K)** waldaa ykn garee tokkummaa dubartoota Sidaamaa kan mirga isaanii kabachiisudha. (Siqqo garuu ulee kabajaa dubartootaa ti.) Kanaafuu deebiin sirriin K (Yakka) dha.'
  },
  {
    id: 'anth-2015-final-q32',
    courseId: 'anth-1012',
    courseCode: 'Anth 1012',
    year: '2015 Final',
    examType: 'final',
    questionType: 'matching',
    difficulty: 'medium',
    topic: 'Human Evolution: Replication',
    points: 1,
    question: 'Part III Matching (#2): Match “The process by which living species have children.” with the correct term from Column B.',
    options: [
      'A. Variation (G)',
      'B. Adaption (P)',
      'C. Replication (L)',
      'D. Survival of the fittest (H)'
    ],
    correctAnswer: 2,
    hint: 'In Darwin’s three principles (variation, replication, selection), which term means reproduction?',
    explanation: '**Replication (L)** corresponds to reproduction—the biological process by which living species produce offspring and pass on hereditary traits to the next generation. Option C (L. Replication) is correct.',
    explanationAmharic: '**ሪፕሊኬሽን (Replication - L)** ሕያዋን ፍጥረታት ልጆችን የሚወልዱበትና ዘራቸውን የሚቀጥሉበት ሂደት (መራባት/reproduction) ነው። ስለዚህ ትክክለኛው መልስ L (Replication) ነው።',
    explanationAfaanOromo: '**Replikeshinii (Replication - L)** adeemsa lubbu qabeeyyiin ijoollee ittiin horanii fi sanyii isaanii itti fufsiisan (wal-hormaata) agarsiisa. Kanaafuu deebiin sirriin L (Replication) dha.'
  },
  {
    id: 'anth-2015-final-q33',
    courseId: 'anth-1012',
    courseCode: 'Anth 1012',
    year: '2015 Final',
    examType: 'final',
    questionType: 'matching',
    difficulty: 'easy',
    topic: 'Natural Selection',
    points: 1,
    question: 'Part III Matching (#3): Match “The one does not fit the environment will perish.” with the correct term from Column B.',
    options: [
      'A. Variation (G)',
      'B. Survival of the fittest (H)',
      'C. Adaption (P)',
      'D. Replication (L)'
    ],
    correctAnswer: 1,
    hint: 'Only the best-adapted organisms survive to reproduce.',
    explanation: '**Survival of the fittest (H)** describes natural selection’s principle that organisms best suited to their environment survive and reproduce, while those ill-suited perish. Option B (H. Survival of the fittest) is correct.',
    explanationAmharic: '**ሰርቫይቫል ኦፍ ዘ ፊተስት (Survival of the fittest - H)** ከአካባቢው ጋር የተላመደው በሕይወት እንደሚተርፍና ያልተላመደው እንደሚጠፋ የሚገልጽ የዝግመተ-ለውጥ መርሕ ነው። ስለዚህ ትክክለኛው መልስ H ነው።',
    explanationAfaanOromo: '**Survival of the fittest (H)** lubbu qabeeyyiin naannootti madaqan akka jiraatanii fi kan hin madaqne akka badan ibsa. Kanaafuu deebiin sirriin H dha.'
  },
  {
    id: 'anth-2015-final-q34',
    courseId: 'anth-1012',
    courseCode: 'Anth 1012',
    year: '2015 Final',
    examType: 'final',
    questionType: 'matching',
    difficulty: 'medium',
    topic: 'Human Evolution: Modern Humans',
    points: 1,
    question: 'Part III Matching (#4): Match “Modern human species.” with the correct term from Column B.',
    options: [
      'A. Homo sapiens (E)',
      'B. Homo sapiens sapiens (N)',
      'C. Variation (G)',
      'D. No answer (D)'
    ],
    correctAnswer: 1,
    hint: 'Choose the exact subspecies label for *anatomically modern* humans.',
    explanation: '**Homo sapiens sapiens (N)** is the specific taxonomic designation used in Anth 1012 to distinguish **modern human beings** from earlier archaic *Homo sapiens*. Option B (N. Homo sapiens sapiens) is correct.',
    explanationAmharic: '**ሆሞ ሳፒየንስ ሳፒየንስ (Homo sapiens sapiens - N)** የዘመናዊውን የሰው ልጅ ዝርያ (modern human species) ከቀደሙት ጥንታዊ ሆሞ ሳፒየንስ የሚለይ ሳይንሳዊ ስያሜ ነው። ስለዚህ ትክክለኛው መልስ N ነው።',
    explanationAfaanOromo: '**Homo sapiens sapiens (N)** moggaasa saayinsawaa sanyii namaa ammayyaa (modern human species) Homo sapiens durii irraa adda baasudha. Kanaafuu deebiin sirriin N dha.'
  },
  {
    id: 'anth-2015-final-q35',
    courseId: 'anth-1012',
    courseCode: 'Anth 1012',
    year: '2015 Final',
    examType: 'final',
    questionType: 'matching',
    difficulty: 'medium',
    topic: 'Concept of Ethnic Identity',
    points: 1,
    question: 'Part III Matching (#5): Match “An affiliate construct.” with the correct term from Column B.',
    options: [
      'A. Replication (L)',
      'B. Ethnic identity (M)',
      'C. Cognitive dimensions of ethnic identity (O)',
      'D. Affective dimension of ethnic identity (Q)'
    ],
    correctAnswer: 1,
    hint: 'Recall the module phrase: “... is an affiliate construct, where an individual is viewed by themselves or by others as belonging to a particular ethnic group.”',
    explanation: '**Ethnic identity (M)** is defined in Anth 1012 as **an affiliate construct** in which individuals are viewed—by themselves or by others—as belonging to a particular ethnic or cultural group. Option B (M. Ethnic identity) is correct.',
    explanationAmharic: '**ብሔራዊ/ጎሳዊ ማንነት (Ethnic identity - M)** አንድ ግለሰብ በራሱ ወይም በሌሎች ከተወሰነ ብሔር/ባሕል ቡድን ጋር የተቆራኘ ተደርጎ የሚታይበት "የቁርኝት ግንባታ (affiliate construct)" ነው። ስለዚህ ትክክለኛው መልስ M ነው።',
    explanationAfaanOromo: '**Eenyummaan sabaa (Ethnic identity - M)** namni tokko ofii isaatiin ykn warra kaaniin akka miseensa garee sabaa tokkootti itti ilaalamu "ijaarsa hidhataa (affiliate construct)" dha. Kanaafuu deebiin sirriin M dha.'
  },
  {
    id: 'anth-2015-final-q36',
    courseId: 'anth-1012',
    courseCode: 'Anth 1012',
    year: '2015 Final',
    examType: 'final',
    questionType: 'matching',
    difficulty: 'easy',
    topic: 'Ethiopian Culture Areas',
    points: 1,
    question: 'Part III Matching (#6): Match “Represent communities that are highly dependent on their herds and cattle’s for living.” with the correct term from Column B.',
    options: [
      'A. Plough culture area (B)',
      'B. Pastoral culture area (C)',
      'C. Adaption (P)',
      'D. Comparative approach (A)'
    ],
    correctAnswer: 1,
    hint: 'Which culture area depends mainly on livestock herding?',
    explanation: '**Pastoral culture area (C)** represents communities whose livelihood depends primarily on livestock herds and cattle. Option B (C. Pastoral culture area) is correct.',
    explanationAmharic: '**አርብቶ አደር ባሕላዊ አካባቢ (Pastoral culture area - C)** ኑሯቸው በዋናነት በከብቶችና በመንጋዎች ላይ የተመሠረተ ማኅበረሰቦችን ይወክላል። ስለዚህ ትክክለኛው መልስ C ነው።',
    explanationAfaanOromo: '**Naannoo aadaa horsiisee bulaa (Pastoral culture area - C)** hawaasa jireenyi isaa beeyladaa fi loon irratti hundaa’e bakka bu’a. Kanaafuu deebiin sirriin C dha.'
  },
  {
    id: 'anth-2015-final-q37',
    courseId: 'anth-1012',
    courseCode: 'Anth 1012',
    year: '2015 Final',
    examType: 'final',
    questionType: 'matching',
    difficulty: 'medium',
    topic: 'Cultural Marginalization of Craft-Workers',
    points: 1,
    question: 'Part III Matching (#7): Match “Seeing craft workers as having evil eyes.” with the correct term from Column B.',
    options: [
      'A. Social Marginalization (I)',
      'B. Cultural Marginalization (J)',
      'C. No answer (D)',
      'D. Variation (G)'
    ],
    correctAnswer: 1,
    hint: 'Stereotypes, negative labels, and evil-eye beliefs belong to *cultural* marginalization.',
    explanation: '**Cultural Marginalization (J)** is manifested through negative labels, stereotypes, purity/impurity beliefs, and accusations such as labeling craft-workers as possessing the **“evil eye” (buda)**. Option B (J. Cultural Marginalization) is correct.',
    explanationAmharic: 'የእጅ ጥበብ ባለሙያዎችን እንደ **"ቡዳ/ክፉ ዓይን" (evil eye)** አድርጎ መመልከት በአሉታዊ ስያሜዎችና አመለካከቶች የሚገለጽ **ባሕላዊ መገለል (Cultural Marginalization - J)** ነው። ስለዚህ ትክክለኛው መልስ J ነው።',
    explanationAfaanOromo: 'Ogeeyyii ogummaa harkaa akka **"buda/ija hamtuu" (evil eye)** qabanitti ilaaluun maqaa badaa fi ilaalcha dogoggoraatiin kan mul’atu **moggaatti dhiibamuu aadaa (Cultural Marginalization - J)** dha. Kanaafuu deebiin sirriin J dha.'
  },
  {
    id: 'anth-2015-final-q38',
    courseId: 'anth-1012',
    courseCode: 'Anth 1012',
    year: '2015 Final',
    examType: 'final',
    questionType: 'matching',
    difficulty: 'medium',
    topic: 'Internal Dimensions of Ethnic Identity',
    points: 1,
    question: 'Part III Matching (#8): Match “The self image of the people towards their own ethnic group.” with the correct term from Column B.',
    options: [
      'A. Affective dimension of ethnic identity (Q)',
      'B. Cognitive dimensions of ethnic identity (O)',
      'C. Ethnic identity (M)',
      'D. Comparative approach (A)'
    ],
    correctAnswer: 1,
    hint: '“Self-image” and knowledge of one’s group belong to the *cognitive* dimension, whereas feelings of attachment belong to the *affective* dimension.',
    explanation: '**Cognitive dimensions of ethnic identity (O)** include a person’s **self-image**, image of their ethnic group, and knowledge of their group’s history, heritage, and values. (Emotional attachment belongs to the *affective* dimension.) Option B (O. Cognitive dimensions of ethnic identity) is correct.',
    explanationAmharic: 'ሰዎች ስለ ራሳቸውና ስለ ብሔራዊ/ጎሳዊ ቡድናቸው ያላቸው ምስል (self-image) እና የታሪክ/እሴት እውቀት **የብሔር ማንነት የእውቀት/አእምሮ ገጽታ (Cognitive dimensions of ethnic identity - O)** ይባላል። ስለዚህ ትክክለኛው መልስ O ነው።',
    explanationAfaanOromo: 'Suuraa ofii (self-image) fi beekumsa seenaa, aadaa fi duudhaa garee sabaa ofii **kutaa beekumsaa eenyummaa sabaa (Cognitive dimensions of ethnic identity - O)** jedhama. Kanaafuu deebiin sirriin O dha.'
  },
  {
    id: 'anth-2015-final-q39',
    courseId: 'anth-1012',
    courseCode: 'Anth 1012',
    year: '2015 Final',
    examType: 'final',
    questionType: 'matching',
    difficulty: 'hard',
    topic: 'Cultural Relativism',
    points: 1,
    question: 'Part III Matching (#9): Match “Entail that culture of various societies should be viewed in terms of their own qualities rather than other’s culture.” with the correct term from Column B.',
    options: [
      'A. Comparative approach (A)',
      'B. No answer (D)',
      'C. Adaption (P)',
      'D. Social Marginalization (I)'
    ],
    correctAnswer: 1,
    hint: 'This is the definition of *Cultural Relativism*—check carefully whether it appears in Column B!',
    explanation: 'This statement defines **Cultural Relativism** (judging each culture by its own context and standards rather than another’s). Because “Cultural relativism” is **not listed** anywhere in Column B (only *Comparative approach* is), the correct match is **D. No answer**. Option B is correct.',
    explanationAmharic: 'ይህ ትርጉም የ**ባሕላዊ አንጻራዊነት (Cultural relativism)** እንጂ የንጽጽር አቀራረብ (Comparative approach) አይደለም። "Cultural relativism" በአምድ B ውስጥ ስላልተካተተ ትክክለኛው መልስ **D (No answer / መልስ የለም)** ነው።',
    explanationAfaanOromo: 'Hiikni kun kan **Cultural Relativism** malee kan Comparative approach miti. "Cultural relativism" tarree B keessatti waan hin argamneef deebiin sirriin **D (No answer)** dha.'
  },
  {
    id: 'anth-2015-final-q40',
    courseId: 'anth-1012',
    courseCode: 'Anth 1012',
    year: '2015 Final',
    examType: 'final',
    questionType: 'matching',
    difficulty: 'easy',
    topic: 'Inter-Ethnic Conflict Resolution: Abbo Gereb',
    points: 1,
    question: 'Part III Matching (#10): Match “Inter-ethnic conflict resolution institution.” with the correct term from Column B.',
    options: [
      'A. Yakka (K)',
      'B. Siqqo (R)',
      'C. Abbo Gereb (F)',
      'D. Comparative approach (A)'
    ],
    correctAnswer: 2,
    hint: 'Which institution resolves disputes between Tigrayan and Afar communities?',
    explanation: '**Abbo Gereb (F)** (literally “father of the river”) is a renowned indigenous **inter-ethnic conflict resolution institution** operating between Tigrayan and Afar communities in northern Ethiopia. Option C (F. Abbo Gereb) is correct.',
    explanationAmharic: '**አቦ ገረብ (Abbo Gereb - F)** በትግራይና በአፋር ማኅበረሰቦች መካከል የሚነሱ ግጭቶችን የሚፈታ ታዋቂ **የብሔር-ተሻጋሪ (inter-ethnic) የግጭት አፈታት ተቋም** ነው። ስለዚህ ትክክለኛው መልስ F ነው።',
    explanationAfaanOromo: '**Abbo Gereb (F)** dhaabbata araaraa aadaa kan walitti bu’iinsa hawaasa Tigraayii fi Affaar gidduu jiru furu (inter-ethnic conflict resolution institution) dha. Kanaafuu deebiin sirriin F dha.'
  },

  // =========================================================================
  // PART IV: FILL IN THE BLANK (Questions 41 - 45, #1 - #5, 1 point each)
  // =========================================================================
  {
    id: 'anth-2015-final-q41',
    courseId: 'anth-1012',
    courseCode: 'Anth 1012',
    year: '2015 Final',
    examType: 'final',
    questionType: 'multiple_choice',
    difficulty: 'easy',
    topic: 'Legal Pluralism',
    points: 1,
    question: 'Part IV (Fill in the Blank #1): ________ refers to the existence of two or more justice systems in a given society or country.',
    options: [
      'A. Legal pluralism',
      'B. Cultural relativism',
      'C. Ethnocentrism',
      'D. Dere Woga'
    ],
    correctAnswer: 0,
    hint: 'In Ethiopia, state courts and customary courts coexist under this concept.',
    explanation: '**Legal pluralism** refers to the coexistence of **two or more legal/justice systems** (such as formal state courts alongside customary and religious courts) within a single society or country. Option A (**Legal pluralism**) is correct.',
    explanationAmharic: '**የሕግ ብዝሃነት (Legal pluralism)** በአንድ ማኅበረሰብ ወይም አገር ውስጥ ሁለት ወይም ከዚያ በላይ የፍትሕ/ሕግ ሥርዓቶች (ለምሳሌ መደበኛ ፍርድ ቤትና ባሕላዊ ፍርድ ቤት) በአንድነት መኖራቸውን ያመለክታል። ስለዚህ መልሱ **Legal pluralism** ነው።',
    explanationAfaanOromo: '**Hedduumminni seeraa (Legal pluralism)** biyya ykn hawaasa tokko keessatti sirnootni haqaa lama ykn isaa ol (kan akka mana murtii mootummaa fi kan aadaa) waliin jiraachuu agarsiisa. Deebiin sirriin **Legal pluralism** dha.'
  },
  {
    id: 'anth-2015-final-q42',
    courseId: 'anth-1012',
    courseCode: 'Anth 1012',
    year: '2015 Final',
    examType: 'final',
    questionType: 'multiple_choice',
    difficulty: 'easy',
    topic: 'Concept of Race',
    points: 1,
    question: 'Part IV (Fill in the Blank #2): ________ refers to a group of people who have common some visible physical trait, such as skin colors, hair texture, facial features and eye formation.',
    options: [
      'A. Ethnicity',
      'B. Race (Racial group)',
      'C. Caste',
      'D. Nationality'
    ],
    correctAnswer: 1,
    hint: 'Ethnicity highlights shared culture/ancestry; which term highlights visible physical traits?',
    explanation: '**Race (or Racial group)** refers socially to a group of people classified together on the basis of shared visible physical traits such as skin color, hair texture, facial features, and eye formation. Option B (**Race / Racial group**) is correct.',
    explanationAmharic: '**ዘር (Race / Racial group)** እንደ የቆዳ ቀለም፣ የፀጉር አይነት፣ የፊትና የዓይን ቅርጽ ባሉ የሚታዩ አካላዊ ባሕርያት ላይ ተመሥርቶ የሚመደብ የሰዎች ቡድን ነው። ስለዚህ መልሱ **Race (Racial group)** ነው።',
    explanationAfaanOromo: '**Sanyiin (Race / Racial group)** garee namootaa amaloowwan qaamaa mul’atan (bifa gogaa, rifeensa, bocaa fuulaa fi ijaa) irratti hundaa’uun ramadamu agarsiisa. Deebiin sirriin **Race (Racial group)** dha.'
  },
  {
    id: 'anth-2015-final-q43',
    courseId: 'anth-1012',
    courseCode: 'Anth 1012',
    year: '2015 Final',
    examType: 'final',
    questionType: 'multiple_choice',
    difficulty: 'easy',
    topic: 'Definition of Marginalization',
    points: 1,
    question: 'Part IV (Fill in the Blank #3): ________ is the process of making a group or class of people less important or relegated to a secondary position.',
    options: [
      'A. Assimilation',
      'B. Acculturation',
      'C. Marginalization',
      'D. Stratification'
    ],
    correctAnswer: 2,
    hint: 'Think of pushing a group to the “margins” or secondary status.',
    explanation: '**Marginalization** is the process of treating a group or class of people as insignificant, less important, or pushing them to a secondary/peripheral position in society. Option C (**Marginalization**) is correct.',
    explanationAmharic: '**መገለል (Marginalization)** አንድን ቡድን ወይም የሕብረተሰብ ክፍል ዋጋ ቢስ ማድረግ ወይም ወደ ሁለተኛ/ዳር ደረጃ የመግፋት ሂደት ነው። ስለዚህ መልሱ **Marginalization** ነው።',
    explanationAfaanOromo: '**Moggaatti dhiibamuun (Marginalization)** garee ykn kutaa hawaasaa tokko gadi xiqqeessuu fi sadarkaa lammaffaatti dhiibuu dha. Deebiin sirriin **Marginalization** dha.'
  },
  {
    id: 'anth-2015-final-q44',
    courseId: 'anth-1012',
    courseCode: 'Anth 1012',
    year: '2015 Final',
    examType: 'final',
    questionType: 'multiple_choice',
    difficulty: 'medium',
    topic: 'Definition of Ethnic Identity',
    points: 1,
    question: 'Part IV (Fill in the Blank #4): A manner in which persons, on account of their ethnic origin, locate themselves psychologically in relation to one or more social systems is called ________.',
    options: [
      'A. Ethnic identity',
      'B. Cultural area',
      'C. Legal pluralism',
      'D. Primordialism'
    ],
    correctAnswer: 0,
    hint: 'This is Isajiw’s classic definition of personal belonging to an ethnic group.',
    explanation: '**Ethnic identity** is defined by Wsevolod Isajiw (cited in Anth 1012 Chapter 6) as “a manner in which persons, on account of their ethnic origin, locate themselves psychologically in relation to one or more social systems.” Option A (**Ethnic identity**) is correct.',
    explanationAmharic: '**ብሔራዊ/ጎሳዊ ማንነት (Ethnic identity)** ሰዎች በብሔር/ጎሳ መነሻቸው ምክንያት ራሳቸውን በስነ-ልቦና ከአንድ ወይም ከዚያ በላይ ማኅበራዊ ሥርዓቶች ጋር የሚያስተሳስሩበት መንገድ ነው። ስለዚህ መልሱ **Ethnic identity** ነው።',
    explanationAfaanOromo: '**Eenyummaan sabaa (Ethnic identity)** akkaataa namoonni madda sabaa isaaniitiin xiinsammuudhaan sirna hawaasummaa tokko ykn isaa ol keessatti of ramadanidha. Deebiin sirriin **Ethnic identity** dha.'
  },
  {
    id: 'anth-2015-final-q45',
    courseId: 'anth-1012',
    courseCode: 'Anth 1012',
    year: '2015 Final',
    examType: 'final',
    questionType: 'multiple_choice',
    difficulty: 'easy',
    topic: 'Biocultural Evolution',
    points: 1,
    question: 'Part IV (Fill in the Blank #5): ________ evolves both as a result of biological and cultural factors.',
    options: [
      'A. Humanity',
      'B. Marginalization',
      'C. Legal pluralism',
      'D. Ethnocentrism'
    ],
    correctAnswer: 0,
    hint: 'Note the singular verb “evolves” and the Anth 1012 statement about biocultural evolution.',
    explanation: '**Humanity** (human beings) evolves both as a result of **biological and cultural factors**—the foundational concept of **biocultural evolution**. Option A (**Humanity**) is correct.',
    explanationAmharic: '**የሰው ልጅ/ሰብአዊነት (Humanity)** በባዮሎጂያዊም ሆነ በባሕላዊ ምክንያቶች (biocultural evolution) አማካኝነት ይዳብራል/ዝግመተ-ለውጥ ያደርጋል። ስለዚህ መልሱ **Humanity** ነው።',
    explanationAfaanOromo: '**Ilmaan namootaa (Humanity)** sababa baayoloojii fi aadaa lamaaniin (biocultural evolution) jijjiiramaa fi guddachaa dhufe. Deebiin sirriin **Humanity** dha.'
  },

  // =========================================================================
  // PART V: ESSAY / SHORT ANSWER (Questions 46 - 47, #1 - #2, 5 points total)
  // =========================================================================
  {
    id: 'anth-2015-final-q46',
    courseId: 'anth-1012',
    courseCode: 'Anth 1012',
    year: '2015 Final',
    examType: 'final',
    questionType: 'workout',
    difficulty: 'medium',
    topic: 'Purposes of Customary Courts',
    points: 2,
    question: 'Part V (Essay #1 – 2 pts): List the two major purposes that customary courts are serving.',
    options: [
      'A. (1) Resolving disputes/conflicts peacefully to restore social harmony, and (2) Maintaining social order and upholding customary laws, norms, and moral values.',
      'B. (1) Collecting federal taxes, and (2) Conducting national parliamentary elections.',
      'C. (1) Replacing all national constitutions, and (2) Punishing minor errors solely with imprisonment.',
      'D. (1) Promoting ethnocentrism, and (2) Enforcing spatial marginalization of minorities.'
    ],
    correctAnswer: 0,
    hint: 'Think of peace/reconciliation and maintaining social order/customary norms.',
    explanation: 'Model Essay Answer (2 pts): Customary courts in Ethiopia serve two major purposes:\n1. **Resolving disputes and conflicts peacefully** (through mediation, arbitration, and restorative reconciliation to rebuild broken social relationships).\n2. **Maintaining social order, peace, and customary norms** (interpreting and enforcing unwritten laws, moral values, and community harmony). Option A is correct.',
    explanationAmharic: 'የድርሰት መልስ (2 ነጥብ)፡ ባሕላዊ ፍርድ ቤቶች (Customary courts) ሁለት ዋና ዓላማዎችን ያገለግላሉ፡\n1. **ግጭቶችንና አለመግባባቶችን በሰላም መፍታት** (በእርቅና ሽምግልና የተበላሹ ማኅበራዊ ግንኙነቶችን ማደስ)።\n2. **ማኅበራዊ ሰላምንና ሥርዓትን ማስጠበቅ** (ሀገር በቀል ሕጎችን፣ ወጎችንና የሞራል እሴቶችን ማስከበር)። ስለዚህ መልሱ A ነው።',
    explanationAfaanOromo: 'Deebii gabaabaa (Qabxii 2): Manneen murtii aadaa (Customary courts) kaayyoowwan guguddoo lama tajaajilu:\n1. **Walitti bu’iinsa nagaan furuu** (araaraan hariiroo hawaasaa miidhame deebisanii ijaaruu).\n2. **Nagaa fi seera hawaasaa eegsisuu** (seerota aadaa, duudhaa fi safuu hawaasaa kabachiisuu). Kanaafuu deebiin sirriin A dha.'
  },
  {
    id: 'anth-2015-final-q47',
    courseId: 'anth-1012',
    courseCode: 'Anth 1012',
    year: '2015 Final',
    examType: 'final',
    questionType: 'workout',
    difficulty: 'medium',
    topic: 'Internal Aspects of Ethnic Identity',
    points: 3,
    question: 'Part V (Essay #2 – 3 pts): Mention down types of internal aspects of ethnic identity.',
    options: [
      'A. (1) Cognitive dimension, (2) Moral dimension, and (3) Affective dimension.',
      'B. (1) Speaking an ethnic language, (2) Practicing traditions, and (3) Joining voluntary associations.',
      'C. (1) Economic marginalization, (2) Spatial marginalization, and (3) Cultural marginalization.',
      'D. (1) Primordialism, (2) Instrumentalism, and (3) Constructivism.'
    ],
    correctAnswer: 0,
    hint: 'Recall Isajiw’s three *internal* dimensions: thinking/self-image, obligation, and emotional attachment.',
    explanation: 'Model Essay Answer (3 pts): According to Wsevolod Isajiw (Anth 1012 Chapter 6), the **three internal aspects** of ethnic identity are:\n1. **Cognitive dimension** — self-image, image of one’s group, and knowledge of the group’s heritage, history, and values (1 pt).\n2. **Moral dimension** — feelings of group obligation, solidarity, and mutual responsibility toward fellow members (1 pt).\n3. **Affective dimension** — feelings of emotional attachment, security, sympathy, and preference for one’s own ethnic group (1 pt). Option A is correct.',
    explanationAmharic: 'የድርሰት መልስ (3 ነጥብ)፡ የብሔራዊ/ጎሳዊ ማንነት ሦስቱ **ውስጣዊ ገጽታዎች (internal aspects)**፡\n1. **የእውቀት/አእምሮ ገጽታ (Cognitive dimension)** — የራስ ምስልና ስለ ቡድኑ ታሪክ፣ ቅርስና እሴቶች ያለ እውቀት።\n2. **የሞራል/ግዴታ ገጽታ (Moral dimension)** — ለቡድኑ አባላት የሚሰማ የአብሮነትና የኃላፊነት ግዴታ ስሜት።\n3. **የስሜት/ቁርኝት ገጽታ (Affective dimension)** — ለራስ ቡድን የሚኖር የደኅንነት፣ የመቀራረብና የስሜት ቁርኝት። ስለዚህ መልሱ A ነው።',
    explanationAfaanOromo: 'Deebii gabaabaa (Qabxii 3): Kutaawwan keessoo (internal aspects) eenyummaa sabaa sadan:\n1. **Kutaa beekumsaa (Cognitive dimension)** — suuraa ofii fi beekumsa seenaa, aadaa fi duudhaa garee ofii.\n2. **Kutaa safuu/dirqamaa (Moral dimension)** — miira itti gaafatamummaa fi tokkummaa miseensota garee ofiif qabamu.\n3. **Kutaa miiraa (Affective dimension)** — miira jaalalaa, nageenyaa fi hidhataa garee sabaa ofiif qabamu. Kanaafuu deebiin sirriin A dha.'
  }
];
