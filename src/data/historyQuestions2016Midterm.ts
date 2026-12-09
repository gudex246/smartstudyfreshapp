import { ExamQuestion } from '../types';

/**
 * Haramaya University
 * History of Ethiopia and the Horn (Hist 1012) - Midterm Examination (2016 E.C.)
 * Complete 20-Question Multiple Choice Examination with English Explanations Only.
 */
export const HISTORY_2016_MIDTERM_QUESTIONS: ExamQuestion[] = [
  {
    id: 'hist-2016-mid-q1',
    courseId: 'hist-1012',
    courseCode: 'Hist 1012',
    year: '2016 Midterm',
    examType: 'midterm',
    questionType: 'multiple_choice',
    difficulty: 'easy',
    topic: 'Abuses of History',
    points: 1,
    question: 'Authors may abuse, distort, exaggerate and degrade historical data for',
    options: [
      'The benefit of personal or group interests',
      'The influence of the existing historiographical tradition',
      'Influence of established system',
      'All'
    ],
    correctAnswer: 3,
    hint: 'Historical accounts can suffer distortion from personal, historiographical, and systemic ideological pressures.',
    explanation: 'Authors may intentionally or unintentionally abuse, distort, exaggerate, or degrade historical evidence to serve personal or group interests, conform to prevailing historiographical traditions, or satisfy an established political or social system. Therefore, all listed factors apply. Option D is correct.'
  },
  {
    id: 'hist-2016-mid-q2',
    courseId: 'hist-1012',
    courseCode: 'Hist 1012',
    year: '2016 Midterm',
    examType: 'midterm',
    questionType: 'multiple_choice',
    difficulty: 'medium',
    topic: 'Uses vs Abuses of History',
    points: 1,
    question: 'Which one of the following statements is not among the functions/uses of history',
    options: [
      'History provides identities to old and new nations',
      'It serves governments to legitimize their power',
      'History teaches moral and practical lessons',
      'History provides education that help us understand ourselves in time'
    ],
    correctAnswer: 1,
    hint: 'Distinguish between the genuine scholarly/educational uses of history and its political misuse/propaganda.',
    explanation: 'Genuine academic uses of history include providing a sense of identity, offering moral and practical lessons, and helping us understand ourselves in time. Using history as a political tool for governments to legitimize their power is an abuse or ideological manipulation of history rather than a true academic function. Option B is correct.'
  },
  {
    id: 'hist-2016-mid-q3',
    courseId: 'hist-1012',
    courseCode: 'Hist 1012',
    year: '2016 Midterm',
    examType: 'midterm',
    questionType: 'multiple_choice',
    difficulty: 'easy',
    topic: 'Factors Shaping the History of Ethiopia and the Horn',
    points: 1,
    question: 'Which one of the following played important role in shaping history of Ethiopia and the Horn?',
    options: [
      'Contacts and interactions among the different groups, peoples and cultures through commerce and other phenomenon',
      'Longstanding relations, both conflictual and peaceful interactions among the various groups of people in the course of the waxing and waning of the state system',
      'Geopolitical location of the region and diverse topographical and climatic condition of the region',
      'All'
    ],
    correctAnswer: 3,
    hint: 'Consider how trade, inter-group relations, state formation, and geography together shape regional history.',
    explanation: 'The history of Ethiopia and the Horn has been profoundly shaped by commercial and cultural contacts among diverse peoples, both peaceful and conflictual interactions across changing state systems, and the region’s strategic geopolitical location alongside its varied topography and climate. Option D is correct.'
  },
  {
    id: 'hist-2016-mid-q4',
    courseId: 'hist-1012',
    courseCode: 'Hist 1012',
    year: '2016 Midterm',
    examType: 'midterm',
    questionType: 'multiple_choice',
    difficulty: 'medium',
    topic: 'Academic vs Popular History',
    points: 1,
    question: 'Academic history is different from popular history in',
    options: [
      'Its purpose which is directed to satisfy the political need of certain political elites',
      'It is written for entertainment and for profit',
      'Meticulous methodology that seek to uncover the truth of what happened in the past.',
      'Its involvement, publication, dissemination of historical knowledge for the wider audience,'
    ],
    correctAnswer: 2,
    hint: 'Think of the scientific source criticism and rigorous research standards required by professional historians.',
    explanation: 'Academic history is distinguished from popular or politically motivated writing by its rigorous, meticulous research methodology—including critical evaluation and cross-checking of primary and secondary sources—aimed at uncovering evidence-based historical truth rather than entertaining or serving elite agendas. Option C is correct.'
  },
  {
    id: 'hist-2016-mid-q5',
    courseId: 'hist-1012',
    courseCode: 'Hist 1012',
    year: '2016 Midterm',
    examType: 'midterm',
    questionType: 'multiple_choice',
    difficulty: 'medium',
    topic: 'Historiography',
    points: 1,
    question: 'Which one of the following is not correct about historiography?',
    options: [
      'It is the history of historical writing',
      'It studies how knowledge of the past either recent or distant is obtained and transmitted',
      'It is an organized and systematic study of human society and its interaction with the natural environment',
      'It is an intentional endeavor to understand and represent the evolution of historical studies'
    ],
    correctAnswer: 2,
    hint: 'Notice which option defines "History" itself rather than "Historiography".',
    explanation: 'Historiography refers to the history of historical writing—studying how historical knowledge is obtained, interpreted, transmitted, and evolved over time. In contrast, describing the organized and systematic study of human society and its interaction with the natural environment defines History itself, not historiography. Option C is correct.'
  },
  {
    id: 'hist-2016-mid-q6',
    courseId: 'hist-1012',
    courseCode: 'Hist 1012',
    year: '2016 Midterm',
    examType: 'midterm',
    questionType: 'multiple_choice',
    difficulty: 'easy',
    topic: 'Earliest Written Sources on the Horn',
    points: 1,
    question: 'The earliest known document on the history of Ethiopia and the Horn is:',
    options: [
      'Christian Topography',
      'The Periplus of the Erythrean Sea',
      'Travels to Discover the Source of Nile',
      'Historia Aethiopica'
    ],
    correctAnswer: 1,
    hint: 'Written in Greek by an anonymous merchant/sailor in the 1st century CE describing Red Sea ports like Adulis.',
    explanation: 'The Periplus of the Erythrean Sea, composed in the first century CE by an anonymous Greek-speaking sailor, is the earliest surviving written document describing the Red Sea coast, the port of Adulis, and the Aksumite state. Christian Topography dates to the 6th century CE, Historia Aethiopica to 1681, and James Bruce’s travelogue to 1790. Option B is correct.'
  },
  {
    id: 'hist-2016-mid-q7',
    courseId: 'hist-1012',
    courseCode: 'Hist 1012',
    year: '2016 Midterm',
    examType: 'midterm',
    questionType: 'multiple_choice',
    difficulty: 'easy',
    topic: 'Ethiopian Historiography: Religious Sources',
    points: 1,
    question: 'Which groups of sources are best associated with religion, either Ethiopian Orthodox Church or Islam/Muslim saints and contributed for medieval Ethiopian history',
    options: [
      'Hagiographies',
      'Chronicles',
      'Inscriptions',
      'Futuh al Habesha'
    ],
    correctAnswer: 0,
    hint: 'These spiritual biographies (such as Gadl in Ge’ez and Muslim saint biographies) comprise the largest group of medieval religious writings.',
    explanation: 'Hagiographies (biographies of saints, known as Gadl in the Ethiopian Orthodox Church tradition and corresponding accounts of Muslim saints such as Shaykh Ja’far Bukko) form the largest category of medieval Ethiopian religious sources, offering valuable insights into social, religious, and political life. Option A is correct.'
  },
  {
    id: 'hist-2016-mid-q8',
    courseId: 'hist-1012',
    courseCode: 'Hist 1012',
    year: '2016 Midterm',
    examType: 'midterm',
    questionType: 'multiple_choice',
    difficulty: 'easy',
    topic: 'Nature of Original Historical Documents',
    points: 1,
    question: 'Which one of the following statement is NOT correct about the nature of original documents as sources of historical studies?',
    options: [
      'They are traces of historical remains of any event in the past',
      'They are free from personal perception, biases and selective survival',
      'They are limited to specific groups of people in society whose account survived',
      'All'
    ],
    correctAnswer: 1,
    hint: 'Ask whether primary eyewitness sources are ever completely unbiased or survive equally for all social classes.',
    explanation: 'Original (primary) documents are NOT free from personal perception, bias, and selective survival; every author writes from a specific standpoint and only certain records endure over time, which is precisely why historians apply internal and external source criticism. Option B is correct.'
  },
  {
    id: 'hist-2016-mid-q9',
    courseId: 'hist-1012',
    courseCode: 'Hist 1012',
    year: '2016 Midterm',
    examType: 'midterm',
    questionType: 'multiple_choice',
    difficulty: 'easy',
    topic: 'Classification of Historical Sources',
    points: 1,
    question: 'Which one of the following historical sources is odd?',
    options: [
      'Chronicles',
      'Fossils',
      'History books',
      'Coins'
    ],
    correctAnswer: 2,
    hint: 'Identify which option is a secondary source rather than a primary/direct historical source.',
    explanation: 'Chronicles, fossils, and coins are primary historical sources produced during or directly surviving from the period under study. History books, by contrast, are secondary sources written later by historians who analyze and interpret primary evidence. Option C is correct.'
  },
  {
    id: 'hist-2016-mid-q10',
    courseId: 'hist-1012',
    courseCode: 'Hist 1012',
    year: '2016 Midterm',
    examType: 'midterm',
    questionType: 'multiple_choice',
    difficulty: 'easy',
    topic: 'Relation of Past, Present, and Future',
    points: 1,
    question: 'Which one of the following statements is not correct about the relation of the past, the present and the future in historical studies?',
    options: [
      'What happened in the past can affect lives in the present directly or indirectly',
      'Past experience is a lesson for new discoveries of the present',
      'What happened in the past is dead and have no effect on the present',
      'The past served as a source from which the psychological makeup of the present is formed'
    ],
    correctAnswer: 2,
    hint: 'History continuously shapes contemporary institutions, culture, and challenges.',
    explanation: 'Claiming that the past is completely dead and has no effect on the present is false. Past events, institutions, and experiences directly and indirectly shape present-day society, inform modern discoveries, and help mold our contemporary outlook. Option C is correct.'
  },
  {
    id: 'hist-2016-mid-q11',
    courseId: 'hist-1012',
    courseCode: 'Hist 1012',
    year: '2016 Midterm',
    examType: 'midterm',
    questionType: 'multiple_choice',
    difficulty: 'easy',
    topic: 'Definition and Dimensions of History',
    points: 1,
    question: 'Which one of the following statements describes history?',
    options: [
      'The process of inquiry into the past',
      'Interpretation produced by the process of inquiry',
      'Accumulated body of knowledge about the past',
      'All'
    ],
    correctAnswer: 3,
    hint: 'Think of history as both an investigative method, its written interpretation, and the cumulative knowledge produced.',
    explanation: 'History encompasses three interconnected dimensions: the systematic process of inquiry into the past, the reasoned interpretation generated from that inquiry, and the accumulated body of verified knowledge about past human societies. Option D is correct.'
  },
  {
    id: 'hist-2016-mid-q12',
    courseId: 'hist-1012',
    courseCode: 'Hist 1012',
    year: '2016 Midterm',
    examType: 'midterm',
    questionType: 'multiple_choice',
    difficulty: 'easy',
    topic: 'Characteristics of Primary Sources',
    points: 1,
    question: 'Which one is false about primary sources?',
    options: [
      'They are sources extremely close to the event under study in time and space',
      'They are more reliable sources of historical research',
      'They are among the categories of data cooked by historical researchers',
      'None'
    ],
    correctAnswer: 2,
    hint: 'Which type of source is processed or "cooked" later by scholars—primary or secondary?',
    explanation: 'Primary sources are raw, firsthand evidence originating close in time and space to the event under study and are generally considered more direct and reliable when verified. Secondary sources—not primary sources—are the "cooked" or processed interpretations compiled later by historical researchers. Option C is correct.'
  },
  {
    id: 'hist-2016-mid-q13',
    courseId: 'hist-1012',
    courseCode: 'Hist 1012',
    year: '2016 Midterm',
    examType: 'midterm',
    questionType: 'multiple_choice',
    difficulty: 'medium',
    topic: 'Human Evolution: Dispersal Out of Africa',
    points: 1,
    question: 'Which of the following genus Homo seems to have originated in Africa and then spread out to the rest of the world?',
    options: [
      'Homo erectus',
      'Homo Habilis',
      'Homo Sapiens',
      'Homo Sapien Sapiens'
    ],
    correctAnswer: 0,
    hint: 'Associated with Acheulean stone tools, upright posture, fire control, and sites like Melka Kunture and Konso Gardula.',
    explanation: 'According to the Ethiopian freshman History module, Homo erectus (walking upright, dated around 1.6 million years BP) originated in Africa—with key fossils and Acheulean tools found at Melka Kunture, Konso Gardula, and Gadeb—and was the first hominin species to spread out from Africa to the rest of the Old World. Option A is correct.'
  },
  {
    id: 'hist-2016-mid-q14',
    courseId: 'hist-1012',
    courseCode: 'Hist 1012',
    year: '2016 Midterm',
    examType: 'midterm',
    questionType: 'multiple_choice',
    difficulty: 'medium',
    topic: 'Human Evolution & Fossil Evidence',
    points: 1,
    question: 'Which of the following is correct statement about the Human evolution?',
    options: [
      'Charles Darwin advocated the creationist theory.',
      'Australopithecines had small brains in large faces.',
      'Homo habilis was an upright walking hominid.',
      'Lucy’s fossil is the oldest of Australopithecine fossils.'
    ],
    correctAnswer: 1,
    hint: 'Evaluate Darwin’s actual theory, which Homo species is defined as "upright walking", and whether older Australopithecines than Lucy exist.',
    explanation: 'Australopithecines possessed small brains (~400–500 cc) paired with large, projecting faces and jaws. In contrast, Charles Darwin championed evolution by natural selection rather than creationism, Homo erectus (not habilis) is designated as the upright walking species, and older Australopithecine fossils (such as Australopithecus anamensis and Selam) predate Lucy. Option B is correct.'
  },
  {
    id: 'hist-2016-mid-q15',
    courseId: 'hist-1012',
    courseCode: 'Hist 1012',
    year: '2016 Midterm',
    examType: 'midterm',
    questionType: 'multiple_choice',
    difficulty: 'easy',
    topic: 'Languages and Peoples of Ethiopia',
    points: 1,
    question: 'Which of the following is correct about the languages of Ethiopia?',
    options: [
      'They are the only elements on which the nation is constituted.',
      'They fall under two super-families and sub-families',
      'A large number of Semitic languages are disappearing',
      'Languages belonging to a given super-family are geographically contiguous.'
    ],
    correctAnswer: 1,
    hint: 'Recall Afro-Asiatic and Nilo-Saharan and their respective sub-branches.',
    explanation: 'Ethiopian languages belong to two major language superfamilies—Afro-Asiatic (comprising Cushitic, Semitic, and Omotic sub-families) and Nilo-Saharan (Chari-Nile and Koman sub-families). They are not always geographically contiguous, nor is language the sole element constituting a nation. Option B is correct.'
  },
  {
    id: 'hist-2016-mid-q16',
    courseId: 'hist-1012',
    courseCode: 'Hist 1012',
    year: '2016 Midterm',
    examType: 'midterm',
    questionType: 'multiple_choice',
    difficulty: 'medium',
    topic: 'Economic Formations in Ethiopia and the Horn',
    points: 1,
    question: 'Which of the following parts of Ethiopia is associated with the economic formation like pastoralism, shifting agriculture, fishing, apiculture and hunting?',
    options: [
      'Eastern lowland region',
      'Western lowland region',
      'Plateaus',
      'Central highland massif'
    ],
    correctAnswer: 1,
    hint: 'Think of the riverine and woodland economies in Gambella and Benishangul-Gumuz along the Baro-Akobo basin.',
    explanation: 'While the eastern lowlands were characterized predominantly by nomadic pastoralism and the highlands/plateaus by settled plough agriculture, peoples in the sparsely populated western lowlands (such as along the Baro-Akobo basin) practiced a combination of pastoralism, shifting cultivation, fishing, apiculture (beekeeping), and hunting. Option B is correct.'
  },
  {
    id: 'hist-2016-mid-q17',
    courseId: 'hist-1012',
    courseCode: 'Hist 1012',
    year: '2016 Midterm',
    examType: 'midterm',
    questionType: 'multiple_choice',
    difficulty: 'medium',
    topic: 'Indigenous Religions in Ethiopia',
    points: 1,
    question: 'Which of the following does NOT properly express a distinctive mark of indigenous religion in Ethiopia?',
    options: [
      'Belief in Supreme Being and special power is attributed to natural phenomena, which are considered sacred.',
      'Spiritual functionaries officiate over rituals, propitiate divinities, and are held in a lot of respect as intermediaries between the society and spirits.',
      'An interesting feature of indigenous religion is the way its practices and beliefs are fused (syncretism) with Christianity and Islam',
      'Commonalities among indigenous religions of Ethiopia is less'
    ],
    correctAnswer: 3,
    hint: 'Indigenous religions across Ethiopia actually share many notable structural commonalities despite regional variation.',
    explanation: 'Distinctive marks of indigenous religions in Ethiopia include belief in a Supreme Being alongside sacred natural phenomena, respected spiritual intermediaries (such as Qaallu/Qallicha), syncretism with Christianity and Islam, and strong underlying commonalities across communities—so claiming commonalities are "less" is inaccurate. Option D is correct.'
  },
  {
    id: 'hist-2016-mid-q18',
    courseId: 'hist-1012',
    courseCode: 'Hist 1012',
    year: '2016 Midterm',
    examType: 'midterm',
    questionType: 'multiple_choice',
    difficulty: 'easy',
    topic: 'Early 20th-Century Ethiopian Historians',
    points: 1,
    question: 'The works of Gebre-Hiwot and Hiruy’s writing differ from their predecessors in that they:',
    options: [
      'showed relative objectivity',
      'Exhibited methodological superiority',
      'continued the chroniclers tradition',
      'A and B'
    ],
    correctAnswer: 3,
    hint: 'Pioneers such as Gebre-Hiwot Baykedagn and Blattengeta Hiruy Walda-Selassie moved beyond uncritical royal praise.',
    explanation: 'Early 20th-century Ethiopian historians such as Gebre-Hiwot Baykedagn and Blattengeta Hiruy Walda-Selassie marked a major shift away from traditional royal chroniclers by demonstrating greater relative objectivity and methodological superiority in their analytical writings. Option D is correct.'
  },
  {
    id: 'hist-2016-mid-q19',
    courseId: 'hist-1012',
    courseCode: 'Hist 1012',
    year: '2016 Midterm',
    examType: 'midterm',
    questionType: 'multiple_choice',
    difficulty: 'medium',
    topic: 'Post-Liberation Ethiopian Historiography',
    points: 1,
    question: 'A prolific writer that formed a bridge between writers in pre-1935 and post liberation professional historians was:',
    options: [
      'Negadras Afework Gebreyesus',
      'Tekle-Tsadik Mekuria',
      'Kebede Tesema',
      'Geber-Hiwot Baykedagne'
    ],
    correctAnswer: 1,
    hint: 'He authored multi-volume Amharic works covering Aksum through Tewodros II, Yohannes IV, Menilek II, and Haile Selassie.',
    explanation: 'Tekle-Tsadik Mekuria was the most prolific Ethiopian historical writer of the early post-1941 liberation era, bridging the gap between pre-1935 Ethiopian writers and the post-1960s university-trained professional historians. Option B is correct.'
  },
  {
    id: 'hist-2016-mid-q20',
    courseId: 'hist-1012',
    courseCode: 'Hist 1012',
    year: '2016 Midterm',
    examType: 'midterm',
    questionType: 'multiple_choice',
    difficulty: 'easy',
    topic: 'Geographic Context & Human Diversity',
    points: 1,
    question: 'Which one is wrong with regard to the role of the various Geographical features, physical environment, and drainage systems in Ethiopia and the Horn:',
    options: [
      'contributed to the movement of people which caused a continuous process of interaction and integration',
      'Created a very complex picture of settlement pattern',
      'Resulted in Linguistic and cultural affinities or exchange of ideas as well as ethnic linkage',
      'Resulted to the formation of homogeneous society in all aspects of life'
    ],
    correctAnswer: 3,
    hint: 'Does Ethiopia’s varied geography produce uniformity ("homogeneous society in all aspects") or rich diversity?',
    explanation: 'The varied geography, drainage basins, and environmental zones of Ethiopia and the Horn fostered migration, complex settlement patterns, cultural exchange, and linguistic affinities, yet they produced remarkable cultural, ecological, and social diversity rather than a single homogeneous society in all aspects of life. Option D is correct.'
  }
];
