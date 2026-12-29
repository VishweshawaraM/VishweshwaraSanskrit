// One-to-one Sanskrit pathway: 18 to 24 months, six stages. Source: Vishweshwara_Sanskrit_Curriculum.pdf.
// Fees: three tiers approved by the Acharya on 18 Nov 2026 ("Yes, great").

export const OO = {
  title: 'Samskrita Samskara Pravesha · One-to-One',
  devanagari: 'संस्कृताध्ययनपरम्परा',
  months: '18 to 24 months',
  stagesCount: 6,
  feeNote: 'There is no fixed syllabus. After a 15-minute video call, the Acharya designs a three-month plan for your child from Sanskrit, Veda, shlokas, stotras and the Bhagavad Gita. Every class is live and one-to-one with him.',
};

export const OO_STAGES = [
  { n: 'I', title: 'Foundation, phonetics and vocabulary', duration: '2 to 3 months', text: 'Every vowel and consonant, short, long and extended sounds, aspiration, and strict Devanagari writing. Pronunciation is corrected again and again until it is pure.' },
  { n: 'II', title: 'Sentence formation', duration: '3 to 4 months', text: 'Pronouns, gender, number, question words and possession. Separate words start to become connected Sanskrit.' },
  { n: 'III', title: 'Noun transformation', duration: '3 to 4 months', text: 'How words change with their job in a sentence: the shabdarupas and the seven vibhaktis, with pronoun forms and applied sentences.' },
  { n: 'IV', title: 'Verb structure', duration: '3 to 4 months', text: 'The architecture of the verb: the main dhatus, present, past, future and command forms, practised in sentences you build yourself.' },
  { n: 'V', title: 'Structured grammar mastery', duration: '3 to 4 months', text: 'From basic grammar to the traditional study of it: sandhi, samasa and the karaka system, with the cases in depth.' },
  { n: 'VI', title: 'Advanced traditional texts', duration: '4 to 5 months', text: 'Direct access to original texts through the Laghu Siddhanta Kaumudi and selected prakaranas.' },
];

export const OO_OUTCOMES = [
  'Speak simple Sanskrit naturally',
  'Understand Sanskrit grammar deeply',
  'Read Sanskrit independently',
  'Understand shlokas and subhashitas directly',
  'Approach smaller granthas with confidence',
  'Stand on a firm base for Gita, Veda and Vedanta study',
];

export const OO_HOW = [
  { title: 'Just you and the Acharya', text: 'Every class is live and one-to-one. Nobody is waiting behind you, and nothing is skipped to keep a group moving.' },
  { title: 'Your pace, your time zone', text: 'Class timings are fixed together. Students join from India, the USA, Australia, the UAE and the UK.' },
  { title: 'Corrected on the spot', text: 'Pronunciation and writing are corrected as they happen, with handwritten explanation on screen.' },
  { title: 'Progress by mastery', text: 'You move to the next stage when the last one is yours, not when the calendar says so. Regular assessments show you where you stand.' },
];

export const OO_FAQ = [
  { question: 'Who is this for?', answer: 'Children whose parents want learning made for their own child, and older learners on request. No earlier Sanskrit is needed.' },
  { question: 'Can we choose what our child learns?', answer: 'Yes. Choose Sanskrit, Veda, shlokas, stotras or the Bhagavad Gita, or a blend of them. The Acharya meets your child first and then writes the plan.' },
  { question: 'How long does it take?', answer: 'We plan three months at a time. The full Sanskrit road, up to reading traditional texts, takes about 18 to 24 months.' },
  { question: 'What is the Guru Dakshina?', answer: 'Any one subject is ₹1,000 a class (₹8,000 a month for 8 live classes): Sanskrit, the Bhagavad Gita, stotras, Krishna Yajurveda or Advaita Vedanta. Sanskrit, shlokas and the Bhagavad Gita together is ₹1,500 a class (₹12,000 a month). For another blend, ask the Acharya on WhatsApp. You get a full refund if you ask before the first class begins. Before you pay, we talk on a 15-minute video call.' },
  { question: 'Can I begin with a trial?', answer: 'Write to the Acharya on WhatsApp and we will fix a 15-minute video call first. There is no obligation, and a full refund is yours until the first class begins.' },
];

// Guru Dakshina set by the Acharya, 27 Dec 2026: Sanskrit 1,000 a class; Sanskrit + shlokas + Gita 1,500 a class.

// Shlokas taught alongside the Sanskrit stages. Source: Vishweshwara_Gita_Curriculum.pdf (Stage I and II).
// Chapters chosen by the Acharya's delegation on 20 Nov 2026: Chapters 12 and 15 in full, key verses of Chapter 2.
export const OO_SHLOKAS = {
  title: 'Sanskrit and shlokas, side by side',
  intro: 'Most classes teach Sanskrit grammar, or chant shlokas by heart without knowing the words. Here your child learns both together, so every shloka is understood while it is being learnt.',
  items: [
    { title: 'From the first classes', text: 'Dhyana shlokas, the Guru Stotram and simple daily prayers, with clean pronunciation and rhythm.' },
    { title: 'Bhagavad Gita, Chapters 12 and 15', text: 'Bhakti Yoga and Purushottama Yoga, chanted accurately and learnt word by word as the grammar grows.' },
    { title: 'Key verses of Chapter 2', text: 'Selected verses on right action and steady wisdom, with their meaning.' },
  ],
};

// What a child can do and by when (cumulative months from the stage durations in the Sanskrit curriculum).
export const OO_MILESTONES = [
  { by: 'Month 2 to 3', stage: 'I', can: 'Pronounces every Sanskrit sound correctly, writes Devanagari, says their name, age and family, and names common things.' },
  { by: 'Month 5 to 7', stage: 'II', can: 'Builds simple sentences, asks questions, and uses pronouns, gender and plural forms.' },
  { by: 'Month 8 to 11', stage: 'III', can: 'Changes words correctly across the seven cases and writes applied sentences.' },
  { by: 'Month 11 to 15', stage: 'IV', can: 'Uses verbs in present, past, future and command forms.' },
  { by: 'Month 14 to 19', stage: 'V', can: 'Understands sandhi, compounds and the case roles, the formal grammar.' },
  { by: 'Month 18 to 24', stage: 'VI', can: 'Reads original texts, beginning with the Laghu Siddhanta Kaumudi.' },
];

