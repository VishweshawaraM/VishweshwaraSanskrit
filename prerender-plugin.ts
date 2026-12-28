import fs from 'fs';
import path from 'path';
import type { Plugin } from 'vite';
import { PAGE_META } from './src/utils/seoData';
import { COURSES, ACHARYA_NAME, whatsappLink } from './src/courses';
import { SP, SP_GAINS, SP_HOW, SP_FAQ } from './src/samskaraPravesha';
import { OO, OO_STAGES, OO_OUTCOMES, OO_HOW, OO_FAQ, OO_SHLOKAS, OO_MILESTONES } from './src/oneOnOne';
import { AK, AK_FEATURES, AK_STEPS, AK_FAQ } from './src/aksharam';
import { PRIVACY_INTRO, PRIVACY_SECTIONS, PRIVACY_UPDATED } from './src/privacy';
import { TERMS_INTRO, TERMS_SECTIONS, TERMS_UPDATED } from './src/aksharamTerms';
import { CLASS_TERMS_INTRO, CLASS_TERMS_SECTIONS, CLASS_TERMS_UPDATED } from './src/classTerms';
import { ABOUT_STORY, ABOUT_STUDIES, ABOUT_DEGREES, ABOUT_FAQ } from './src/aboutContent';
import { STATS_ITEMS, CREDENTIALS_ITEMS, TESTIMONIALS_ITEMS, TIMELINE_ITEMS, FAQ_ITEMS } from './src/data';

/**
 * Static page shells for crawlers.
 *
 * The site is a client-rendered React app on GitHub Pages, so every URL used to
 * return an EMPTY <div id="root"> with the homepage's title/description. Search
 * engines that skip JavaScript, AI crawlers, and WhatsApp/LinkedIn link previews
 * therefore saw nothing page-specific.
 *
 * After `vite build` this plugin writes one HTML file per route (about.html,
 * teachings.html, ...; GitHub Pages serves them at /about, /teachings, ...) with:
 *   - the page's own <title>, description, canonical and Open Graph tags
 *   - the page's real content (from src/data.ts) inside #root as plain HTML
 * React then replaces #root as usual, so nothing changes for visitors.
 * It runs inside the normal `vite build`, so the deploy workflow is unchanged.
 * Any failure only logs a warning; it can never break the build.
 */

const SITE = 'https://vishweshwarasanskrit.com';

const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const nav =
  '<nav aria-label="Main"><a href="/">Home</a> · <a href="/about">About the Acharya</a> · ' +
  '<a href="/courses">Courses</a> · <a href="/testimonials">Testimonials</a> · ' +
  COURSES.map(c => `<a href="/courses/${c.slug}">${c.title}</a> · `).join('') +
  '<a href="/dakshina">Guru Dakshina</a> · <a href="/begin">Begin</a></nav>';

const faq = (count?: number) =>
  '<h2>Frequently asked questions</h2>' +
  FAQ_ITEMS.slice(0, count).map(f => `<h3>${esc(f.question)}</h3><p>${esc(f.answer)}</p>`).join('');

const subjects = () =>
  COURSES.map(c =>
    `<h3><a href="/courses/${c.slug}">${esc(c.title)}</a> (${esc(c.devanagari)})</h3><p>${esc(c.meta.description)}</p>`
  ).join('');

const credentials = () =>
  '<h2>Credentials and training</h2><ul>' +
  CREDENTIALS_ITEMS.map(c =>
    `<li><strong>${esc(c.title)}</strong>, ${esc(c.institution)} (${esc(c.year)}). ${esc(c.description)}</li>`
  ).join('') + '</ul>';

const timeline = () =>
  '<h2>The Acharya’s journey</h2><ul>' +
  TIMELINE_ITEMS.map(t =>
    `<li><strong>${esc(t.year)} · ${esc(t.title)}</strong> (${esc(t.subtitle)}). ${esc(t.description)}</li>`
  ).join('') + '</ul>';

const stats = () =>
  '<ul>' + STATS_ITEMS.map(s => `<li><strong>${esc(s.value)}</strong> ${esc(s.label.replace(/\n/g, ' '))}</li>`).join('') + '</ul>';

const testimonials = () =>
  TESTIMONIALS_ITEMS.map(t =>
    `<blockquote><p>${esc(t.content)}</p><footer>${esc(t.name)}, ${esc(t.role)}, ${esc(t.location)}</footer></blockquote>`
  ).join('');

interface Route { path: string; file: string; h1: string; body: () => string; schema?: () => object[]; }

// ── Per-page structured data (JSON-LD) ──────────────────────────────────────
const ORG_ID = SITE + '/#organization';
const PERSON_ID = SITE + '/about#acharya';

const person = () => ({
  '@type': 'Person',
  '@id': PERSON_ID,
  name: 'Vishweshwara M',
  honorificPrefix: 'Acharya',
  jobTitle: 'Sanskrit and Vedic Acharya',
  description: 'Gurukula-trained Sanskrit Acharya who studied for seven years (2018–2025) at Veda Vijnana Gurukulam, Bengaluru, and teaches Sanskrit, Krishna Yajurveda, Bhagavad Gita and Advaita Vedanta online.',
  image: SITE + '/acharya-portrait.webp',
  url: SITE + '/about',
  worksFor: { '@id': ORG_ID },
  alumniOf: { '@type': 'EducationalOrganization', name: 'Veda Vijnana Gurukulam', address: { '@type': 'PostalAddress', addressLocality: 'Bengaluru', addressCountry: 'IN' } },
  hasCredential: ABOUT_DEGREES.map(d => ({ '@type': 'EducationalOccupationalCredential', credentialCategory: 'degree', name: d })),
  knowsAbout: ['Sanskrit', 'Vyakarana', 'Krishna Yajurveda', 'Vedic chanting', 'Bhagavad Gita', 'Advaita Vedanta', 'Nyaya', 'Mimamsa', 'Shankara Bhashya'],
  knowsLanguage: ['sa', 'en', 'kn', 'hi'],
  homeLocation: { '@type': 'Place', name: 'Bengaluru, Karnataka, India' },
  sameAs: ['https://www.instagram.com/acharya_vishweshwara/', 'https://www.facebook.com/profile.php?id=61596235136897', 'https://share.google/YJDHCZgoFpiePUgA6'],
});

const faqPage = (items: { question: string; answer: string }[]) => ({
  '@type': 'FAQPage',
  mainEntity: items.map(f => ({ '@type': 'Question', name: f.question, acceptedAnswer: { '@type': 'Answer', text: f.answer } })),
});

const breadcrumbs = (trail: [string, string][]) => ({
  '@type': 'BreadcrumbList',
  itemListElement: trail.map(([name, p], i) => ({ '@type': 'ListItem', position: i + 1, name, item: SITE + p })),
});

const courseSchema = (c: typeof COURSES[number]) => ({
  '@type': 'Course',
  '@id': `${SITE}/courses/${c.slug}#course`,
  name: `${c.title} with ${ACHARYA_NAME}`,
  description: c.meta.description,
  url: `${SITE}/courses/${c.slug}`,
  inLanguage: 'en',
  educationalLevel: c.path.map(s => s.label).join(' · '),
  teaches: c.path.flatMap(s => s.items).slice(0, 12),
  provider: { '@id': ORG_ID },
  instructor: { '@id': PERSON_ID },
  hasCourseInstance: c.formats.map(f => ({
    '@type': 'CourseInstance',
    name: f.title,
    courseMode: 'online',
    instructor: { '@id': PERSON_ID },
    courseWorkload: f.kind === 'group' ? 'Live small-group classes' : 'Live one-to-one classes',
  })),
});


const ROUTES: Route[] = [
  {
    path: '/', file: 'index.html',
    h1: 'Learn Sanskrit, Vedas & Bhagavad Gita Online with a Gurukula-Trained Acharya',
    body: () =>
      `<p>${esc(PAGE_META['/'].description)}</p>` +
      '<h2>Our mission</h2><p>Reviving Indian Knowledge Systems through education, technology and innovation: Sanskrit, the Bhagavad Gita, Veda and Vedanta taught the traditional Gurukula way, live online, to children and adults worldwide.</p>' +
      '<h2>How learning works</h2><ol><li>A short, free orientation conversation with the Acharya on WhatsApp or a call</li><li>The right learning path: subject, level and format</li><li>Live classes, one-to-one or in a small cohort</li><li>Daily practice between classes</li><li>A review at the end of each level</li><li>Advanced study of grammar, texts and commentaries</li></ol>' +
      '<h2>Two ways to learn</h2><p>One-to-one: only you with the Acharya, at a time set to your week and time zone, twice a week. Cohort: a small group of up to 15 children aged 8 to 14, on fixed days and times.</p>' +
      stats() +
      '<h2>Subjects taught</h2>' + subjects() + credentials() + faq(),
  },
  {
    path: '/about', file: 'about.html',
    h1: 'About Acharya Vishweshwara M',
    body: () =>
      `<p>${esc(PAGE_META['/about'].description)}</p>` +
      '<h2>My story</h2>' + ABOUT_STORY.map(p => `<p>${esc(p)}</p>`).join('') +
      '<h2>What I studied</h2><ul>' + ABOUT_STUDIES.map(s => `<li><strong>${esc(s.subject)}</strong>: ${esc(s.detail)}</li>`).join('') + '</ul>' +
      `<p>${ABOUT_DEGREES.map(esc).join(' · ')}</p>` + timeline() +
      '<h2>Questions parents ask</h2>' + ABOUT_FAQ.map(f => `<h3>${esc(f.question)}</h3><p>${esc(f.answer)}</p>`).join(''),
    schema: () => [
      { '@type': 'ProfilePage', '@id': SITE + '/about#page', url: SITE + '/about', name: PAGE_META['/about'].title, mainEntity: { '@id': PERSON_ID } },
      person(),
      faqPage(ABOUT_FAQ),
      breadcrumbs([['Home', '/'], ['About', '/about']]),
    ],
  },
  {
    path: '/schedule', file: 'schedule.html',
    h1: 'Book a one-to-one class time',
    body: () => `<p>${esc(PAGE_META['/schedule'].description)}</p>`,
  },
  {
    path: '/courses', file: 'courses.html',
    h1: 'Courses: Sanskrit, Bhagavad Gita & Vedic Studies',
    body: () => `<p>${esc(PAGE_META['/courses'].description)}</p>` + subjects(),
  },
  {
    path: '/testimonials', file: 'testimonials.html',
    h1: 'Student Testimonials',
    body: () => `<p>${esc(PAGE_META['/testimonials'].description)}</p>` + testimonials(),
  },
  {
    path: '/dakshina', file: 'dakshina.html',
    h1: 'Guru Dakshina: an offering, not a fee',
    body: () =>
      `<p>${esc(PAGE_META['/dakshina'].description)}</p>` +
      '<p>In the Gurukula, learning is not a product. The Guru Dakshina is an offering that supports the Acharya and honours the knowledge. One-to-one classes begin at ₹1,000 a class; for the children’s cohort the Acharya shares it personally on WhatsApp.</p>' + faq(4),
  },
  {
    path: '/begin', file: 'begin.html',
    h1: 'Begin your journey: enquire about Sanskrit classes',
    body: () =>
      `<p>${esc(PAGE_META['/begin'].description)}</p>` +
      '<p>Message the Acharya on WhatsApp to begin.</p>' +
      '<p><a href="https://wa.me/919482698612">WhatsApp</a> · <a href="mailto:acharya@vishweshwarasanskrit.com">acharya@vishweshwarasanskrit.com</a></p>' +
      faq(),
  },
  {
    path: '/terms', file: 'terms.html',
    h1: 'Terms, Guru Dakshina and Refunds for Classes',
    schema: () => [breadcrumbs([['Home', '/'], ['Terms', '/terms']])],
    body: () =>
      `<p>Updated ${esc(CLASS_TERMS_UPDATED)}</p><p>${esc(CLASS_TERMS_INTRO)}</p>` +
      CLASS_TERMS_SECTIONS.map(s =>
        `<h2>${esc(s.title)}</h2>` + (s.paragraphs ?? []).map(p => `<p>${esc(p)}</p>`).join('') +
        (s.points ? `<ul>${s.points.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : '')).join(''),
  },
  {
    path: '/privacy', file: 'privacy.html',
    h1: 'Privacy Notice',
    schema: () => [breadcrumbs([['Home', '/'], ['Privacy Notice', '/privacy']])],
    body: () =>
      `<p>Updated ${esc(PRIVACY_UPDATED)}</p><p>${esc(PRIVACY_INTRO)}</p>` +
      PRIVACY_SECTIONS.map(s =>
        `<h2>${esc(s.title)}</h2>` + (s.paragraphs ?? []).map(p => `<p>${esc(p)}</p>`).join('') +
        (s.points ? `<ul>${s.points.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : '')).join(''),
  },
  {
    path: '/aksharam/terms', file: 'aksharam/terms.html',
    h1: 'Aksharam IME: Terms, Licence & Refunds',
    schema: () => [breadcrumbs([['Home', '/'], ['Aksharam IME', '/aksharam'], ['Terms', '/aksharam/terms']])],
    body: () =>
      `<p>Updated ${esc(TERMS_UPDATED)}</p><p>${esc(TERMS_INTRO)}</p>` +
      TERMS_SECTIONS.map(s =>
        `<h2>${esc(s.title)}</h2>` + (s.paragraphs ?? []).map(p => `<p>${esc(p)}</p>`).join('') +
        (s.points ? `<ul>${s.points.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : '')).join(''),
  },
  {
    path: '/samskara-pravesha', file: 'samskara-pravesha.html',
    h1: `${SP.name}: Sanskrit for children aged ${SP.ages}`,
    body: () =>
      `<p lang="kn">${esc(SP.kannadaLine)}</p><p>${esc(SP.name)} is an 18-month live online Sanskrit programme for children aged 8 to 14, taught in Kannada and English, led by Acharya Vishweshwara M of Bengaluru. The first cohort, the Dhruva cohort, is enrolling now.</p>` +
      `<p>${esc(SP.start)} · ${esc(SP.schedule)} · ${SP.levels} levels × ${SP.sessionsPerLevel} classes · ${SP.months} months.</p>` +
      '<h2>What will my child gain?</h2>' + SP_GAINS.map(g => `<h3>${esc(g.title)}</h3><p>${esc(g.text)}</p>`).join('') +
      '<h2>How do the live classes run?</h2>' + SP_HOW.map(h => `<h3>${esc(h.title)}</h3><p>${esc(h.text)}</p>`).join('') +
      '<h2>What is the Guru Dakshina?</h2><p>The Acharya shares it personally on WhatsApp, with the plan that suits your family.</p>' +
      '<h2>Refunds</h2><p>You receive a full refund if you ask before the first class begins. Once classes have begun, the Guru Dakshina is not refunded.</p>' +
      '<h2>Questions parents ask</h2>' + SP_FAQ.map(f => `<h3>${esc(f.question)}</h3><p>${esc(f.answer)}</p>`).join(''),
    schema: () => [
      {
        '@type': 'Course', '@id': SITE + '/samskara-pravesha#course', name: SP.name,
        description: PAGE_META['/samskara-pravesha'].description, url: SITE + '/samskara-pravesha',
        inLanguage: ['kn', 'en', 'sa'], provider: { '@id': ORG_ID }, instructor: { '@id': PERSON_ID },
        audience: { '@type': 'EducationalAudience', educationalRole: 'student', audienceType: 'Children aged 8–14' },
        hasCourseInstance: { '@type': 'CourseInstance', courseMode: 'online', courseSchedule: { '@type': 'Schedule', byDay: ['https://schema.org/Monday', 'https://schema.org/Friday'], startTime: '18:00', endTime: '19:00', scheduleTimezone: 'Asia/Kolkata', repeatFrequency: 'P1W' }, instructor: { '@id': PERSON_ID } },
      },
      person(),
      faqPage(SP_FAQ),
      breadcrumbs([['Home', '/'], ['Samskrita Samskara Pravesha', '/samskara-pravesha']]),
    ],
  },
  {
    path: '/one-on-one', file: 'one-on-one.html',
    h1: 'A Gurukula path made for your child, one to one',
    body: () =>
      `<p>${esc(PAGE_META['/one-on-one'].description)}</p><p>${esc(OO.feeNote)}</p>` +
      `<h2>${esc(OO_SHLOKAS.title)}</h2><p>${esc(OO_SHLOKAS.intro)}</p>` + OO_SHLOKAS.items.map(i => `<h3>${esc(i.title)}</h3><p>${esc(i.text)}</p>`).join('') +
      '<h2>Six stages</h2>' + OO_STAGES.map(s => `<h3>Stage ${s.n}: ${esc(s.title)} (${esc(s.duration)})</h3><p>${esc(s.text)}</p>`).join('') +
      '<h2>What your child can do, and by when</h2>' + OO_MILESTONES.map(m => `<p><strong>${esc(m.by)}, Stage ${m.stage}:</strong> ${esc(m.can)}</p>`).join('') +
      '<h2>How it works</h2>' + OO_HOW.map(h => `<h3>${esc(h.title)}</h3><p>${esc(h.text)}</p>`).join('') +
      '<h2>After the journey, you can</h2><ul>' + OO_OUTCOMES.map(o => `<li>${esc(o)}</li>`).join('') + '</ul>' +
      '<h2>Questions</h2>' + OO_FAQ.map(f => `<h3>${esc(f.question)}</h3><p>${esc(f.answer)}</p>`).join(''),
    schema: () => [person(), faqPage(OO_FAQ), breadcrumbs([['Home', '/'], ['One-to-one Sanskrit', '/one-on-one']])],
  },
  {
    path: '/products', file: 'products.html',
    h1: 'Products for learning Sanskrit',
    body: () => `<p>${esc(PAGE_META['/products'].description)}</p><p><a href="/picture-charts">Sanskrit Picture Charts</a> · <a href="/svara-guide">Svara Guide</a> · <a href="/aksharam">Aksharam keyboard</a></p>`,
    schema: () => [breadcrumbs([['Home', '/'], ['Products', '/products']])],
  },
  {
    path: '/svara-guide', file: 'svara-guide.html',
    h1: 'Svara Guide: Vedic svaras in colour',
    body: () => `<p>${esc(PAGE_META['/svara-guide'].description)}</p><p>Basic, one volume, from ₹199. Standard, all four volumes, ₹899. Premium, with printing, ₹999. <a href="https://rzp.io/rzp/zkXj3bd">Buy</a>.</p>`,
    schema: () => [breadcrumbs([['Home', '/'], ['Svara Guide', '/svara-guide']])],
  },
  {
    path: '/picture-charts', file: 'picture-charts.html',
    h1: 'Sanskrit Picture Charts for children',
    body: () => `<p>${esc(PAGE_META['/picture-charts'].description)}</p><p>The family tree, fruits, vegetables, food and spices, school items, clothes, home, kitchen, places, vehicles and people. Each word has a picture, its Sanskrit name in a gender colour and the English word. Price: ₹299, paid once. <a href="/charts/">Free sample</a>.</p>`,
    schema: () => [
      { '@type': 'Product', '@id': SITE + '/picture-charts#product', name: 'Sanskrit Picture Charts', url: SITE + '/picture-charts', description: PAGE_META['/picture-charts'].description, image: SITE + '/charts-img/p-family.webp', brand: { '@id': ORG_ID }, offers: { '@type': 'Offer', price: '299', priceCurrency: 'INR', url: SITE + '/picture-charts', availability: 'https://schema.org/InStock' } },
      breadcrumbs([['Home', '/'], ['Products', '/products'], ['Sanskrit Picture Charts', '/picture-charts']]),
    ],
  },
  {
    path: '/aksharam', file: 'aksharam.html',
    h1: 'Aksharam IME: type Sanskrit on your Mac the way you say it',
    body: () =>
      `<p>${esc(PAGE_META['/aksharam'].description)}</p><p>Built by ${esc(ACHARYA_NAME)}. ${esc(AK.requirements)}. <a href="${AK.trialUrl}">Download free: 7-day trial</a>. Then a pass: 1 month ₹99, 3 months ₹299 or 5 years ₹999. <a href="${AK.buyUrl}">Buy a pass</a>. <a href="/aksharam/terms">Terms, licence &amp; refunds</a>.</p>` +
      '<h2>Why Aksharam IME</h2>' + AK_FEATURES.map(f => `<h3>${esc(f.title)}</h3><p>${esc(f.body)}</p>`).join('') +
      '<h2>How to install</h2><ol>' + AK_STEPS.map(s => `<li>${esc(s)}</li>`).join('') + '</ol>' +
      '<h2>Questions</h2>' + AK_FAQ.map(f => `<h3>${esc(f.question)}</h3><p>${esc(f.answer)}</p>`).join(''),
    schema: () => [
      {
        '@type': 'SoftwareApplication', '@id': SITE + '/aksharam#app', name: AK.name, url: SITE + '/aksharam',
        applicationCategory: 'UtilitiesApplication', operatingSystem: 'macOS 12 or later', softwareVersion: AK.version,
        description: PAGE_META['/aksharam'].description, image: SITE + '/aksharam-ime/aksharam-icon.png', inLanguage: ['sa', 'en'],
        offers: { '@type': 'AggregateOffer', lowPrice: '99', highPrice: '1499', offerCount: 4, priceCurrency: 'INR', url: AK.buyUrl, availability: 'https://schema.org/InStock' },
        author: { '@id': PERSON_ID }, publisher: { '@id': ORG_ID },
      },
      faqPage(AK_FAQ),
      breadcrumbs([['Home', '/'], ['Aksharam IME', '/aksharam']]),
    ],
  },
  ...COURSES.map((c): Route => ({
    path: `/courses/${c.slug}`, file: `courses/${c.slug}.html`,
    schema: () => [courseSchema(c), person(), breadcrumbs([['Home', '/'], ['Courses', '/courses'], [c.title, `/courses/${c.slug}`]])],
    h1: `${c.title} (${c.devanagari}) with ${ACHARYA_NAME}`,
    body: () =>
      `<p><a href="/courses">All courses</a> › ${esc(c.title)}</p>` +
      `<p><em>${esc(c.tagline)}</em></p>` + c.intro.map(p => `<p>${esc(p)}</p>`).join('') +
      `<h2>${esc(c.methodTitle)}</h2>` +
      (c.verse ? `<blockquote><p lang="sa">${c.verse.devanagari.map(esc).join('<br>')}</p><p><em>${esc(c.verse.iast)}</em></p><p>${esc(c.verse.meaning)}</p><footer>${esc(c.verse.source)}</footer></blockquote>` : '') + c.method.map(m => `<h3>${esc(m.title)}</h3><p>${esc(m.text)}</p>`).join('') +
      (c.audiences ?? []).map(a =>
        `<h2>${esc(a.label)}: ${esc(a.title)}</h2><p>${esc(a.text)}</p><ul>${a.points.map(x => `<li>${esc(x)}</li>`).join('')}</ul>`).join('') +
      `<h2>${esc(c.pathTitle)}</h2>` + (c.pathIntro ? `<p>${esc(c.pathIntro)}</p>` : '') +
      c.path.map(s =>
        `<h3>${esc(s.label)}: ${esc(s.title)}${s.duration ? ` (${esc(s.duration)})` : ''}</h3><p>${esc(s.text)}</p>` +
        `<ul>${s.items.map(x => `<li>${esc(x)}</li>`).join('')}</ul>`).join('') +
      '<h2>Ways to learn</h2>' + (c.formatsNote ? `<p>${esc(c.formatsNote)}</p>` : '') +
      c.formats.map(f =>
        `<h3>${esc(f.title)}</h3><p>${esc(f.text)}</p><ul>${f.points.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` +
        `<p><a href="${esc(whatsappLink(f.message))}">Chat with ${esc(ACHARYA_NAME)} on WhatsApp</a></p>`).join('') +
      '<p><a href="/begin">Send an enquiry</a></p>',
  })),
];

const setMeta = (html: string, attr: 'name' | 'property', name: string, value: string) =>
  html.replace(new RegExp(`(<meta\\s+${attr}="${name}"\\s+content=")[^"]*(")`), (_m, a, b) => a + esc(value) + b);

function render(template: string, route: Route, buildId: string): string {
  const meta = PAGE_META[route.path];
  const url = SITE + route.path;
  let html = template;

  html = html.replace(/<title>[^<]*<\/title>/, () => `<title>${esc(meta.title)}</title>`);
  html = setMeta(html, 'name', 'title', meta.title);
  html = setMeta(html, 'name', 'description', meta.description);
  html = setMeta(html, 'property', 'og:title', meta.title);
  html = setMeta(html, 'property', 'og:description', meta.description);
  html = setMeta(html, 'property', 'og:url', url);
  html = setMeta(html, 'name', 'twitter:title', meta.title);
  html = setMeta(html, 'name', 'twitter:description', meta.description);
  html = html.replace(/(<link rel="canonical" href=")[^"]*(")/, (_m, a, b) => a + url + b);

  // The home FAQ schema must only sit on pages that actually show that FAQ.
  if (route.path !== '/') {
    html = html.replace(/\s*<script type="application\/ld\+json">(?:(?!<\/script>)[\s\S])*?"FAQPage"[\s\S]*?<\/script>/, '');
  }
  if (route.schema) {
    const ld = JSON.stringify({ '@context': 'https://schema.org', '@graph': route.schema() }).replace(/</g, '\\u003c');
    html = html.replace('</head>', () => `    <script type="application/ld+json">${ld}</script>\n  </head>`);
  }

  // the design's stylesheet is asked for at once, together with the app, instead of after it
  html = html.replace('</head>', () => `    <link rel="preload" as="style" href="/new/site.css?v=${buildId}" />\n  </head>`);

  const shell =
    '<style>#prerender{max-width:860px;margin:0 auto;padding:96px 20px 48px;line-height:1.65;color:#11100E;background:#EDECE8}' +
    '#prerender a{color:#A83E00}#prerender h1,#prerender h2,#prerender h3{font-weight:500;line-height:1.25}</style>' +
    `<main id="prerender">${nav}<h1>${esc(route.h1)}</h1>${route.body()}</main>`;
  return html.replace('<div id="root"></div>', () => `<div id="root">${shell}</div>`);
}

export function prerenderPlugin(buildId: string): Plugin {
  let outDir = 'dist';
  return {
    name: 'vishweshwara-prerender',
    apply: 'build',
    configResolved(config) {
      outDir = path.resolve(config.root, config.build.outDir);
    },
    closeBundle() {
      try {
        const indexPath = path.join(outDir, 'index.html');
        if (!fs.existsSync(indexPath)) return;
        const template = fs.readFileSync(indexPath, 'utf8');
        if (!template.includes('<div id="root"></div>')) {
          console.warn('[prerender] root div not found, skipped');
          return;
        }
        for (const route of ROUTES) {
          const file = path.join(outDir, route.file);
          fs.mkdirSync(path.dirname(file), { recursive: true });
          fs.writeFileSync(file, render(template, route, buildId));
        }
        console.log(`[prerender] wrote ${ROUTES.length} static page shells`);
      } catch (err) {
        console.warn('[prerender] skipped:', err);
      }
    },
  };
}
