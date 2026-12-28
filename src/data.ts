import { StatItem, CredentialItem, SubjectItem, TestimonialItem, TimelineItem, FAQItem } from './types';

export const STATS_ITEMS: StatItem[] = [
  { id: '1', value: '7', label: 'Years Traditional\nFormation', subtext: '' },
  { id: '2', value: '8+', label: 'Countries •\nStudents Worldwide', subtext: '' },
  { id: '3', value: '500+', label: 'Sessions\nDelivered', subtext: '' },
  { id: '4', value: '5', label: 'Sacred Subjects\nTaught', subtext: '' }
];

export const CREDENTIALS_ITEMS: CredentialItem[] = [
  {
    id: '1',
    title: 'M.A. (Acharya Exam)',
    institution: 'Veda Vijnana Shodha Samsthana Samskrutha Mahapatashala',
    year: '2026',
    description: 'Specialization in Advaita Vedanta and Shastra studies.'
  },
  {
    id: '2',
    title: 'B.A. (Shastri Exam)',
    institution: 'Veda Vijnana Shodha Samsthana',
    year: '2024',
    description: 'First Class. Focus on Sanskrit Literature, Vyakarana (Grammar), and Dharmashastra.'
  },
  {
    id: '3',
    title: '7-Year Traditional Residency',
    institution: 'Traditional Gurukulam',
    year: '2018 - 2025',
    description: 'Immersive residential training in Krishnayajurveda (Samhita & Brahmana), Advaita Vedanta, Vyakarana (Laghu and Siddhanta Kaumudi), Nyaya (Tarkasangraha), Mimamsa, and Yoga.'
  },
  {
    id: '4',
    title: 'Vedanta Paribhaasha Certificate',
    institution: 'Traditional Gurukulam',
    year: '2024',
    description: 'Successfully completed rigorous examination on the seminal text of epistemology.'
  }
];

export const SUBJECTS_ITEMS: SubjectItem[] = [
  {
    id: 'samskrita',
    title: 'Samskrita Language',
    devanagari: 'संस्कृतम्',
    description: 'Comprehensive, structured language training from foundational Devanagari script to advanced grammar, sentence composition, and natural conversational fluency.',
    duration: '6 Months / Level',
    frequency: '2 Sessions / Week',
    topics: ['Devanagari script & pronunciation', 'Shabda & Dhatu rupa (declensions)', 'Sandi & Samasa (compounding)', 'Conversational storytelling & composition'],
    color: 'from-[#1F160D] to-[#2A1E12]'
  },
  {
    id: 'gita',
    title: 'Bhagavad Gita',
    devanagari: 'गीता',
    description: 'In-depth study of Krishna’s teachings, exploring the 700 verses through traditional word-by-word meaning, philosophical commentary, and practical solutions for modern life challenges.',
    duration: 'Ongoing Study',
    frequency: '1 Session / Week',
    topics: ['Traditional chanting & pronunciation', 'Shabdartha (word-by-word analysis)', 'Shankaracharya Bhashya commentary', 'Practical psychological integration'],
    color: 'from-[#2A1E12] to-[#3D0A0A]'
  },
  {
    id: 'veda',
    title: 'Veda Mantra Chanting',
    devanagari: 'वेदः',
    description: 'Traditional chanting of sacred Suktams and mantras with absolute commitment to Svara (phonetic intonation) and ancient Vedic rules of rhythm, ensuring spiritual resonance.',
    duration: '3 Months / Suktam',
    frequency: '2 Sessions / Week',
    topics: ['Shiksha (Vedic phonetics)', 'Svara markings & intonation rules', 'Purusha, Sri, & Durga Suktams chanting', 'Sri Rudram & Camaka recitation'],
    color: 'from-[#3D0A0A] to-[#1F160D]'
  },
  {
    id: 'stotra',
    title: 'Stotras & Suktams',
    devanagari: 'स्तोत्रम्',
    description: 'Learn the core devotional verses composed by Adi Shankaracharya and other great seers, focusing on exact pronunciation, compound analysis, and deep contemplation.',
    duration: 'Flexible',
    frequency: '1 Session / Week',
    topics: ['Devi Mahatmyam selections', 'Vishnu Sahasranama chanting', 'Adi Shankara stotras (Bhaja Govindam)', 'Metrical rhythm & lyrical flow'],
    color: 'from-[#161008] to-[#1F160D]'
  },
  {
    id: 'vedanta',
    title: 'Advaita Vedanta',
    devanagari: 'वेदान्तः',
    description: 'Rigorous exploration of non-dual consciousness through foundational texts (Prakarana Granthas like Tattva Bodha, Atma Bodha) and Upanishadic learning methodologies.',
    duration: 'Ongoing Study',
    frequency: '1 Session / Week',
    topics: ['Tattva Bodha (Introduction)', 'Vivekacudamani (Discrimination)', 'Upanishad selections & chanting', 'Jnana Yoga contemplative practices'],
    color: 'from-[#2A1E12] to-[#161008]'
  }
];

// Only what each person agreed to show, and never a child's name: this file is public.
export const TESTIMONIALS_ITEMS: TestimonialItem[] = [
  { id: 'g1', name: 'Marlene', role: 'Sanskrit student', location: 'Italy', flag: '', subject: 'Samskrita', featured: true, source: 'google', content: "I've really enjoyed my lessons so far. He is very kind, patient, and always willing to help. I really appreciate his gentle and respectful way of teaching. I would definitely recommend him to anyone who wants to learn Sanskrit online." },
  { id: '1', name: 'Nagaraj', role: 'Parent', location: 'Abu Dhabi, UAE', flag: '', subject: 'Veda', featured: true, content: 'Your ability to break down complex mantras and shlokas into accessible yet deeply insightful explanations has fostered a sense of discipline and spiritual connection.' },
  { id: '2', name: 'Manohar', role: 'Parent of two', location: 'Florida, USA', flag: '', subject: 'Samskrita', featured: true, content: "He has been teaching our two children, ages 7 and 10, and we've been very impressed. He is exceptionally dedicated, patient, and genuinely cares about sharing cultural and traditional values." },
  { id: '3', name: 'K V Bharath', role: 'Parent', location: 'Bengaluru', flag: '', subject: 'Stotra', featured: true, content: 'Myself and my 8-year-old son are taking Mantra & Shloka classes from Guruji. I was able to understand in-depth about the Mantras and Sookthas with meaning.' },
];

export const TIMELINE_ITEMS: TimelineItem[] = [
  {
    id: 't1',
    year: '2018',
    title: 'Pratishtha (The Entrance)',
    subtitle: 'Traditional Gurukulam',
    description: 'Began 7 years of traditional, fully residential residency living under the direct guidance of revered Acharyas, disconnecting from modern distractions to focus on scriptural study.'
  },
  {
    id: 't2',
    year: '2020',
    title: 'Adhyayana (Vedic Foundation)',
    subtitle: 'Krishnayajurveda & Vyakarana',
    description: 'Mastered the oral recitation of the Taittiriya Samhita and Brahmana with correct Svaras, paired with continuous studies of classical Sanskrit syntax.'
  },
  {
    id: 't3',
    year: '2022',
    title: 'Darsana (Philosophy & Shastra)',
    subtitle: 'Advaita Vedanta & Nyaya',
    description: 'Began rigorous study of Prakarana Granthas and Tarkasangraha, learning to structure philosophical arguments using ancient Indian epistemology.'
  },
  {
    id: 't4',
    year: '2024',
    title: 'Shastri (Graduation & Initiation)',
    subtitle: 'B.A. in Shastri & Teaching',
    description: 'Successfully graduated with a First Class Shastri degree. Commenced mentoring younger students in Sanskrit literature and teaching neighborhood workshops.'
  },
  {
    id: 't5',
    year: '2025',
    title: 'Vistarana (Spreading the Light)',
    subtitle: 'Digital Sanctuary Inception',
    description: 'Completed 7 years of full residential training. Commenced postgraduate studies (M.A. Acharya) and established a digital classroom to bring unaltered traditional wisdom to global seekers.'
  }
];

export const FAQ_ITEMS: FAQItem[] = [
  {
    id: 'faq1',
    question: 'What is Guru Dakshina, and how does it work here?',
    answer: 'Guru Dakshina is the student’s offering to the Acharya in gratitude for what is learnt. One-to-one Sanskrit is ₹1,000 a class (₹8,000 a month for 8 live classes); Sanskrit, shlokas and the Bhagavad Gita together is ₹1,500 a class. For the children’s cohort and other blends, the Acharya shares it personally on WhatsApp. It is refunded in full if you cancel before the first class.'
  },
  {
    id: 'faq2',
    question: 'I have zero prior knowledge of Sanskrit. Can I join?',
    answer: 'Absolutely. We start from the very basics—the shapes of letters, the sound frequencies, and phonetic structures. Our curriculum is designed to build confidence step-by-step.'
  },
  {
    id: 'faq3',
    question: 'Are classes live, or are they recorded videos?',
    answer: 'All classes are 100% live and interactive over video conference. Sanskrit, especially chanting, requires real-time feedback, correction of tongue positions, and direct human connection.'
  },
  {
    id: 'faq4',
    question: 'What is the schedule and time commitment?',
    answer: 'One-to-one classes are twice a week, 60 minutes each, at times fixed together with your family. The children’s cohort meets on Mondays and Fridays, 6 to 7 PM IST.'
  },
  {
    id: 'faq6',
    question: 'How do I schedule a personal consultation?',
    answer: 'You can request a free 15-minute consultation on WhatsApp from the "Begin" page. We will discuss your current background, interests, and select the optimal subject and level for you.'
  },
  {
    id: 'faq7',
    question: "Can children learn Sanskrit online?",
    answer: "Yes. The Samskara Pravesha programme teaches children aged 8 to 14 in a small live online group, Monday and Friday, 6 to 7 PM IST. Children also learn shlokas and correct pronunciation in one-to-one classes."
  },
  {
    id: 'faq8',
    question: "Do you teach Bhagavad Gita classes online?",
    answer: "Yes. Bhagavad Gita classes are live and one to one: correct chanting, memorising chapters such as 12 and 15, word-by-word meaning, the teachings of karma, bhakti and jnana yoga, and applying the Gita in daily life. Advanced students study the Gita Bhashya of Adi Shankaracharya."
  },
  {
    id: 'faq9',
    question: "Can I learn Vedic chanting online, such as Sri Suktam and Rudram?",
    answer: "Yes. Krishna Yajurveda chanting is taught live, one to one, with correction of every svara. Students progress from the Shanti Mantras and Ganapati Suktam to Sri Suktam, Purusha Suktam, Sri Rudram, Chamakam and the Upanishad vallis."
  },
  {
    id: 'faq10',
    question: "Do you teach Sanskrit grammar such as Laghu Siddhanta Kaumudi?",
    answer: "Yes. Sanskrit grammar (Vyakarana) is the backbone of the course: sandhi, samasa, karaka and the vibhaktis, leading to the study of Laghu Siddhanta Kaumudi, the traditional Paninian grammar text."
  },
  {
    id: 'faq11',
    question: "I live in the USA, UK, Australia or UAE. Can I join?",
    answer: "Yes. Classes are online and scheduled across time zones, so students in the USA, Canada, the UK, Europe, Australia and the Gulf learn live with the Acharya from home."
  },
  {
    id: 'faq12',
    question: "Is there an online Advaita Vedanta course?",
    answer: "Yes. Advaita Vedanta is taught online from the introductory prakarana granthas to Vedanta Paribhasha and the Prasthanatraya with Shankara Bhashya, in the traditional Gurukula way."
  }
];
