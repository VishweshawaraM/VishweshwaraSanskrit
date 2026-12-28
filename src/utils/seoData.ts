import { COURSES } from '../courses';

export const PAGE_META: Record<string, { title: string; description: string; image?: string }> = {
  '/': {
    title: 'Learn Sanskrit Online · Live 1:1 Classes | Vishweshwara Sanskrit',
    description: 'Live one-to-one online Sanskrit classes for kids and adults: Sanskrit grammar, Bhagavad Gita, Vedic chanting and Advaita Vedanta with a Gurukula-trained Acharya.',
  },
  '/about': {
    title: 'Sanskrit Acharya Vishweshwara M | Gurukula-Trained',
    description: 'Acharya Vishweshwara M — 7 years residential Gurukula training in Krishna Yajur Veda, Advaita Vedanta, and Sanskrit. Traditional lineage, modern teaching.',
  },
  '/schedule': {
    title: 'Book a Class Time | Vishweshwara Sanskrit',
    description: 'See the free weekly one-to-one class times with Acharya Vishweshwara M, choose yours, and reserve it. The Acharya confirms and shares the Guru Dakshina.',
  },
  '/courses': {
    title: 'Online Sanskrit, Bhagavad Gita & Vedic Chanting Courses',
    description: 'Sanskrit from scratch, Bhagavad Gita, Krishna Yajurveda chanting, Advaita Vedanta and stotras. Live online classes, one-to-one or in a small cohort, taught the Gurukula way.',
  },
  '/teachings': {
    title: 'Online Sanskrit, Bhagavad Gita & Vedic Chanting Courses',
    description: 'Sanskrit for beginners, Laghu Siddhanta Kaumudi grammar, Bhagavad Gita classes, Vedic chanting (Sri Suktam, Rudram) and Advaita Vedanta. Live one-to-one online.',
  },
  '/dakshina': {
    title: 'Guru Dakshina | Vishweshwara Sanskrit',
    description: 'Guru Dakshina is the student’s offering to the Acharya in gratitude for what is learnt. How it works at Vishweshwara Sanskrit, and how to offer it securely online.',
  },
  '/testimonials': {
    title: 'Student Testimonials | Vishweshwara Sanskrit',
    description: 'Read what students from India, USA, Australia, UAE, UK and more say about learning Sanskrit and Vedanta with Acharya Vishweshwara M.',
  },
  '/begin': {
    title: 'Begin: Talk to the Sanskrit Acharya | Vishweshwara Sanskrit',
    description: 'Begin with a short conversation on WhatsApp, or book a one-to-one class time: Sanskrit, Bhagavad Gita, Veda chanting, Vedanta and stotras, live from anywhere.',
  },
  '/samskara-pravesha': {
    title: 'Kids’ Sanskrit in Kannada & English | Vishweshwara Sanskrit',
    description: 'Samskrita Samskara Pravesha: 18-month live Sanskrit for children 8–14, with Gita and value shlokas, in Kannada and English. The Dhruva cohort is enrolling now.',
  },
  '/one-on-one': {
    title: 'One-to-One Sanskrit, Veda & Gita for Your Child | Vishweshwara',
    description: 'A Gurukula path made for your child: Sanskrit, Veda, shlokas, stotras and the Bhagavad Gita, one to one and live online with Acharya Vishweshwara M.',
  },
  '/products': {
    title: 'Products: Picture Charts, Svara Guide, Aksharam | Vishweshwara',
    description: 'Tools for learning Sanskrit by Acharya Vishweshwara: picture charts for children, the Svara Guide with every Vedic svara in colour, and the Aksharam keyboard for Mac.',
  },
  '/svara-guide': {
    title: 'Svara Guide: Vedic Svaras in Colour | Vishweshwara Sanskrit',
    description: 'Every Vedic svara marked in colour: Gayatri, Shanti mantras, Suktas, Rudra, Chamaka and more, in Devanagari, Kannada and English. Free samples. From ₹199.',
  },
  '/picture-charts': {
    title: 'Sanskrit Picture Charts for Children | Vishweshwara Sanskrit',
    description: 'Eleven Sanskrit picture charts for children: family tree, fruits, food, school, home and more. Over 400 words, a sentence game, and A4 or A3 printing. ₹299.',
  },
  '/aksharam': {
    title: 'Aksharam IME: Sanskrit & Kannada Keyboard for Mac | Vishweshwara Sanskrit',
    description: 'Type Sanskrit and Kannada on your Mac the way you say it: saMskRitam → संस्कृतम्, kannaDa → ಕನ್ನಡ. Baraha-style keys, Vedic svaras. Free 7-day trial, then passes from ₹99.',
    image: '/aksharam-ime/aksharam-icon.png',
  },
  '/aksharam/download-e21259fdf0': {
    title: 'Download Aksharam IME | Vishweshwara Sanskrit',
    description: 'Your Aksharam IME download.',
  },
  '/aksharam/terms': {
    title: 'Aksharam IME: Terms, Licence & Refunds | Vishweshwara Sanskrit',
    description: 'What an Aksharam pass gives you, the personal licence for up to 2 Macs, the 7-day free trial and the 7-day refund if Aksharam does not work on your Mac.',
  },
  '/terms': {
    title: 'Terms, Guru Dakshina and Refunds for Classes | Vishweshwara Sanskrit',
    description: 'How live online classes are delivered, how Guru Dakshina is offered, and when it is refunded: full refund if you cancel before the first class.',
  },
  '/privacy': {
    title: 'Privacy Notice | Vishweshwara Sanskrit',
    description: 'What this website collects when you book a class time, how WhatsApp enquiries, payments and children’s information are handled, and how to ask for deletion.',
  },
  ...Object.fromEntries(COURSES.map(c => [`/courses/${c.slug}`, c.meta])),
  '/admin': {
    title: 'Admin | Vishweshwara Sanskrit',
    description: 'Administration panel.',
  },
};
