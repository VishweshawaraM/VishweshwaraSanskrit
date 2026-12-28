// Terms for classes: Guru Dakshina, refunds and delivery (plain English).
// Shared by the /terms page. Update the date and version when the meaning changes.
import { PRIVACY_EMAIL } from './privacy';

export const CLASS_TERMS_VERSION = '2026-12-28';
export const CLASS_TERMS_UPDATED = '28 December 2026';

export interface ClassTermsSection { id: string; title: string; paragraphs?: string[]; points?: string[] }

export const CLASS_TERMS_INTRO =
  'These terms explain how classes with Vishweshwara Sanskrit work: how Guru Dakshina is offered, when it is refunded, and how classes are delivered. They are written in plain English. By offering Guru Dakshina for a class or course, you agree to them.';

export const CLASS_TERMS_SECTIONS: ClassTermsSection[] = [
  {
    id: 'who',
    title: 'Who teaches',
    paragraphs: [`Classes are given by Acharya Vishweshwara M (Vishweshwara Sanskrit), Bengaluru, Karnataka, India. Contact: ${PRIVACY_EMAIL} or WhatsApp +91 94826 98612.`],
  },
  {
    id: 'classes',
    title: 'How classes are delivered',
    points: [
      'Every class is live and online, on a video call. Nothing physical is shipped.',
      'After your Guru Dakshina is received, the Acharya confirms your class times and joining link on WhatsApp.',
      'One-to-one classes are held twice a week at a time agreed with you. Cohort classes follow the published days and times.',
      'You need a stable internet connection and a quiet place to learn. Children join with a parent or guardian\'s permission.',
    ],
  },
  {
    id: 'dakshina',
    title: 'Guru Dakshina',
    points: [
      'Guru Dakshina is offered before classes begin, through Razorpay or as arranged with the Acharya on WhatsApp.',
      'For the children\'s cohort, the Acharya shares the Guru Dakshina personally on WhatsApp before you decide.',
      'For one-to-one learning, the Guru Dakshina is shown on the one-to-one page and begins at ₹1,000 a class. The Acharya confirms the amount for your learner on WhatsApp before you pay.',
    ],
  },
  {
    id: 'refunds',
    title: 'Cancellations and refunds',
    points: [
      'Cancel before your first class and you receive a full refund.',
      'After classes have begun, Guru Dakshina already offered is not refunded.',
      'To stop one-to-one classes, please tell the Acharya before the next month begins; nothing further is due after that.',
      'Refunds go back to the original payment method within 7 working days of approval.',
      'If a class is missed because of the Acharya, it is rescheduled.',
    ],
  },
  {
    id: 'conduct',
    title: 'Respect in class',
    paragraphs: ['Classes follow the Gurukula way: punctuality, respect and attention. Class recordings, notes and materials are for your own learning and may not be shared or sold.'],
  },
  {
    id: 'privacy',
    title: 'Your information',
    paragraphs: ['How we handle your details, and your child\'s, is explained in the Privacy Notice.'],
  },
  {
    id: 'grievance',
    title: 'Complaints (Grievance Officer)',
    paragraphs: [`Grievance Officer: Acharya Vishweshwara M, ${PRIVACY_EMAIL}, WhatsApp +91 94826 98612. We acknowledge every complaint within 48 hours and resolve it within one month.`],
  },
  {
    id: 'law',
    title: 'Law',
    paragraphs: ['These terms follow the laws of India. Courts in Bengaluru, Karnataka have jurisdiction.'],
  },
];
