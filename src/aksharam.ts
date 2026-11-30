// Aksharam IME: product facts in one place (page, download page, prerender).
// Plans: prices are fixed on the server (cloud/download-gate PLANS); these are for display.
export type PlanId = 'month' | 'quarter' | 'years5';
export const AK_PLANS: { id: PlanId; name: string; price: number; length: string; note: string; best?: boolean }[] = [
  { id: 'month', name: 'Monthly', price: 99, length: '1 month', note: 'Try a full month after the free week' },
  { id: 'quarter', name: 'Quarterly', price: 299, length: '3 months', note: 'For a term of study' },
  { id: 'years5', name: '5 years', price: 999, length: '5 years', note: 'Just ₹17 a month', best: true },
];

export const AK = {
  name: 'Aksharam IME',
  price: 99,                       // the lowest plan (per month), used in short texts
  buyUrl: 'https://vishweshwarasanskrit.com/aksharam#plans',
  version: '1.3.0',
  // Private download page and file (not linked from anywhere public; the Razorpay page redirects here).
  downloadPath: '/aksharam/download-e21259fdf0',
  fileUrl: '/aksharam-ime/dl-e21259fdf0/Aksharam-IME-1.2.1.pkg',
  // Download gatekeeper (Cloudflare Worker). When set, the download page verifies the Razorpay payment
  // and the installer is no longer published on this website.
  // Free 7-day trial download (public). A plan's licence key keeps it working for the plan's length.
  trialUrl: '/aksharam-ime/Aksharam-IME-1.3.0.pkg',
  downloadApi: 'https://aksharam-download.vishweshwarasanskrit.workers.dev',
  requirements: 'macOS 12 Monterey or later · Apple Silicon (M1–M4) and Intel Macs',
  video: '/aksharam-ime/aksharam-install-v110.mp4',
  kannadaVideo: '/aksharam-ime/aksharam-kannada-promo.mp4',
  kannadaPoster: '/aksharam-ime/aksharam-kannada-promo.jpg',
  poster: '/aksharam-ime/aksharam-install-v110.jpg',
};

export const AK_EXAMPLES = [
  'saMskRitam',
  'OM namaH shivAya',
  'satyaM vada | dharmaM cara ||',
  'kRiShNaH',
  'a`agnimI`sLe purohitam',
  "so'ham",
];

export const AK_FEATURES = [
  { title: 'Type it the way you say it', body: 'k then a gives क. saMskRitam gives संस्कृतम्. No layout to memorise: the keys follow the sounds you already know, and capital letters give the long and retroflex sounds (A आ, T ट, Sh ष).' },
  { title: 'Halanta and conjuncts done right', body: 'A consonant keeps its halanta until a vowel completes it: rAm gives राम्, rAma gives राम. kSha gives क्ष, tattvam gives तत्त्वम्, zAnam gives ज्ञानम्. The _ key keeps two letters apart when you need it.' },
  { title: 'Vedic svaras', body: 'Mark anudātta, svarita and dīrgha svarita as you type: a`a gives अ॒, devA`s gives देवा॑, ka`d gives क᳚. Made for students of Veda chanting.' },
  { title: 'Every app on your Mac', body: 'Pages, Word, Notes, Mail, WhatsApp, Google Docs, browsers, Keynote. Caps Lock switches to English for a moment; Control + Space switches keyboards.' },
];

export const AK_STEPS = [
  'Download Aksharam IME free on your Mac and try it for 7 days.',
  'Double-click the installer. The first time, macOS stops it: click Done.',
  'Open System Settings → Privacy & Security, click Open Anyway and type your Mac password.',
  'In the installer, click Continue, Agree, then Install. Updates and older Aksharam or SansIME keyboards are handled automatically.',
  'Choose Aksharam (अ) from the input menu at the top right of your screen and type in any app. Space finishes the word; Control + Space switches back to English.',
  'Love it? Choose a plan: ₹99 a month, ₹299 for 3 months or ₹999 for 5 years. Your personal licence key appears right after payment: in the Aksharam IME app, click Licence, paste it and click Activate. The app shows how many days are left.',
];

export const AK_FAQ = [
  { id: 'ak1', question: 'Why does my Mac warn me the first time?', answer: 'Aksharam IME is sold directly from this website, not through the App Store, so macOS asks you to confirm once in System Settings → Privacy & Security → Open Anyway. After that it opens like any other app. The install video on this page shows every click.' },
  { id: 'ak0', question: 'I installed it but it still types English. What do I do?', answer: 'Restart your Mac once after installing. Apps that were already open keep an old connection to the keyboard; a restart clears it. Then choose Aksharam (अ) from the input menu and type rAmaH followed by a space: you get रामः.' },
  { id: 'ak2', question: 'Does it need the internet?', answer: 'Only once, to activate your licence key: the Aksharam app sends the key and an anonymous ID for your Mac, nothing else. The keyboard itself works fully offline and never sends anything you type anywhere.' },
  { id: 'ak3', question: 'Which Macs does it work on?', answer: 'macOS 12 Monterey or later, on both Apple Silicon (M1 and newer) and Intel Macs.' },
  { id: 'ak4', question: 'Is there a version for Windows, iPhone or iPad?', answer: 'Not yet. The Mac keyboard comes first. Windows and other Indian scripts such as Kannada are planned.' },
  { id: 'ak9', question: 'Does Aksharam type Kannada?', answer: 'Yes. Version 1.2 adds Aksharam Kannada, a second keyboard in the same app, with the familiar Baraha / Nudi keys (ch ಚ, z ಝ, Gy ಜ್ಞ), short and long e/o, and both nasal styles: Anusvara (ಮುಂಜಾನೆ) or Panchamakshar (ಮುಞ್ಜಾನೆ). It types standard Unicode Kannada and is included in every plan.' },
  { id: 'ak8', question: 'Can I try it before I buy?', answer: 'Yes. Download Aksharam IME free and use it fully for 7 days. If you like it, choose a plan and activate your key in the app; nothing needs to be reinstalled. Without a key, after 7 days it types plain English.' },
  { id: 'ak10', question: 'What are the plans?', answer: '₹99 for 1 month, ₹299 for 3 months, or ₹999 for 5 years (about ₹17 a month). Every plan has the Sanskrit and Kannada keyboards, all updates during the plan, and works on up to 2 Macs. Each purchase gives a new licence key. The Aksharam IME app shows the days left, and reminds you 7 days and 1 day before the end.' },
  { id: 'ak11', question: 'What happens when my plan ends?', answer: 'Aksharam types plain English until you activate a new key. Nothing on your Mac is deleted. If you renew before the end, the new plan starts after the days you still have, so you never lose a day. Plans do not renew automatically, so you are never charged without asking.' },
  { id: 'ak12', question: 'Will it work on my Mac?', answer: 'Yes, on any Mac with macOS 12 Monterey or later: Apple Silicon Macs (M1, M2, M3, M4) and Intel Macs. Most Intel Macs from 2015 onwards can run macOS 12 (MacBook Air and MacBook Pro 2015+, MacBook 2016+, iMac late 2015+, Mac mini 2014+, Mac Pro 2013+). To check, click the Apple menu → About This Mac. Try it free for 7 days first; if it does not work on your Mac after you pay, we refund you in full within 7 days.' },
  { id: 'ak7', question: 'Can I get a refund?', answer: 'Yes. If Aksharam IME does not work on your Mac, message us within 7 days of payment with your payment ID. We first try to help you set it up; if it still does not work, you get a full refund. Full terms: vishweshwarasanskrit.com/aksharam/terms' },
  { id: 'ak5', question: 'What if it does not work on my Mac?', answer: 'Message us on WhatsApp from this website with a screenshot. The Acharya’s team will help you set it up.' },
  { id: 'ak6', question: 'Can I use it on more than one Mac?', answer: 'Yes. Your personal licence key works on 2 of your own Macs. It carries your name, so please keep it private. Changed your Mac? Message us on WhatsApp and we will move it for you.' },
];
