'use strict';

const site = {
  name: 'St. Anne’s Ntimaru Junior Academy',
  registered: [
    'St. Anne’s Ntimaru Junior Academy',
    'St. Anne’s Ntimaru Junior Secondary School',
    'St. Anne’s Ntimaru Junior Aca Primary School',
  ],
  tagline: 'Nurturing Excellence & Christian Values in Ntimaru, Migori County',
  ownership: 'Private institution sponsored and managed by a religious organization',
  category: 'Mixed · Ordinary · Day School',
  levels: 'Pre-Primary · Primary · Junior Secondary School',
  enrolment: '196 learners',
  classrooms: '8 dedicated classrooms',
  ratio: '24.5 : 1',
  gps: '-1.337777, 34.685851',
  address: 'Bwirege West Location, Ntimaru Division, Ntimaru Sub-County, Kuria East Constituency, Migori County, Kenya',
  region: 'Nyanza Region',
  phoneDisplay: '0721 366 449',
  phone: '+254 721 366 449',
};

const pending = {
  motto: '[Insert School Motto]',
  vision: '[Insert School Vision Statement]',
  mission: '[Insert School Mission Statement]',
  email: '[Insert official email]',
  postal: '[Insert P.O. Box, Ntimaru]',
  leaderName: '[Insert Head Teacher / Director name]',
  leaderMessage: '[Insert welcome message approved by the school]',
  enrolmentUpdate: '[Insert updated enrolment if changed]',
  boarding: '[Confirm if boarding has been added]',
  feePdf: '[Link official Fee Structure PDF when provided]',
  formPdf: '[Link official Admission Form when provided]',
  visitingHours: '[Insert visiting hours]',
};

const nav = [
  ['/', 'Home'],
  ['/about.html', 'About Us'],
  ['/academics-alumni.html', 'Academics & Alumni'],
  ['/sports-values.html', 'Sports & Values'],
  ['/admissions.html', 'Admissions'],
  ['/contact.html', 'Contact & Map'],
];

function num(phone) { return phone.replace(/\s/g, ''); }
function wa(message) { return 'https://wa.me/' + num(site.phone).replace('+', '') + '?text=' + encodeURIComponent(message); }
function pendingText(value, note) {
  return '<span class="pending" tabindex="0" aria-label="Awaiting school confirmation">' + value + '<small>' + (note || 'Awaiting school confirmation') + '</small></span>';
}

const iconPaths = {
  book: '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z"/><path d="M4 5.5v15"/><path d="M9 7h7"/>',
  laptop: '<rect x="4" y="5" width="16" height="11" rx="1.5"/><path d="M2 19h20"/>',
  shield: '<path d="M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6z"/><path d="M9 12l2 2 4-4"/>',
  cross: '<path d="M12 3v18"/><path d="M6.5 9h11"/>',
  people: '<circle cx="9" cy="8" r="3"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6"/><circle cx="17" cy="9" r="2.5"/><path d="M16 20c0-2.5 1-4 3-4s2 1.5 2 4"/>',
  award: '<circle cx="12" cy="8" r="5"/><path d="M8.5 12 7 21l5-3 5 3-1.5-9"/>',
  trophy: '<path d="M7 4h10v5a5 5 0 0 1-10 0z"/><path d="M7 6H4v2a4 4 0 0 0 3 3.9"/><path d="M17 6h3v2a4 4 0 0 1-3 3.9"/><path d="M12 14v4"/><path d="M9 20h6"/>',
  pin: '<path d="M12 21s7-6 7-11a7 7 0 1 0-14 0c0 5 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/>',
  phone: '<path d="M6 3h4l2 5-2.5 1.5a13 13 0 0 0 5 5L16 12l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 4 5a2 2 0 0 1 2-2z"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  file: '<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v5h4"/><path d="M9 13h6"/><path d="M9 17h6"/>',
  check: '<path d="M5 12l4 4L19 6"/>',
  arrow: '<path d="M5 12h14"/><path d="M13 6l6 6-6 6"/>',
};

function icon(name, className) {
  const cls = className || 'icon';
  return '<svg class="' + cls + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (iconPaths[name] || '') + '</svg>';
}

function header() {
  const links = nav.map(([href, label]) => '      <a href="' + href + '">' + label + '</a>').join('\n');
  return [
    '<a class="skip-link" href="#main">Skip to content</a>',
    '<header class="site-header"><div class="container header__inner">',
    '  <a class="brand" href="/" aria-label="' + site.name + ' home">',
    '    <span class="brand__mark" aria-hidden="true">SA</span>',
    '    <span class="brand__text"><strong>St. Anne’s Ntimaru</strong><small>Junior Academy</small></span>',
    '  </a>',
    '  <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="site-nav"><span></span><span></span><span></span><span class="sr-only">Menu</span></button>',
    '  <nav class="site-nav" id="site-nav" aria-label="Main navigation">',
    links,
    '    <a class="nav-wa" href="' + wa('Hello St. Anne’s Ntimaru Junior Academy, I would like to enquire about admission.') + '" target="_blank" rel="noopener noreferrer">WhatsApp Us</a>',
    '  </nav>',
    '</div></header>',
  ].join('\n');
}

function footer() {
  const links = nav.map(([href, label]) => '      <a href="' + href + '">' + label + '</a>').join('\n');
  return [
    '<footer class="site-footer"><div class="container footer__grid">',
    '  <div><a class="footer-brand" href="/">St. Anne’s Ntimaru</a><p>' + site.tagline + '</p><p class="footer__note">Private, religious-sponsored mixed day school in Bwirege West, Ntimaru. Prepared as a website proposal; items awaiting school confirmation are marked in the pages.</p></div>',
    '  <div><h2 class="footer__title">Explore</h2>' + links + '</div>',
    '  <div><h2 class="footer__title">Find us</h2><p>' + site.address + '</p><p>GPS ' + site.gps + '</p><a href="https://www.google.com/maps/search/?api=1&query=-1.337777%2C34.685851" target="_blank" rel="noopener noreferrer">Open in Google Maps ' + icon('arrow', 'icon icon--inline') + '</a></div>',
    '  <div><h2 class="footer__title">Contact</h2><a href="tel:+254721366449">' + site.phoneDisplay + '</a><a href="' + wa('Hello St. Anne’s Ntimaru Junior Academy, I have a question.') + '" target="_blank" rel="noopener noreferrer">WhatsApp ' + site.phoneDisplay + '</a>' + pendingText(pending.email) + '<a href="/st-annes-proposal.pdf" target="_blank" rel="noopener noreferrer">Download proposal PDF ' + icon('arrow', 'icon icon--inline') + '</a></div>',
    '</div><div class="container footer__bottom">',
    '  <p>&copy; <span data-year>2026</span> St. Anne’s Ntimaru Junior Academy. All rights reserved.</p>',
    '  <p class="footer__credit">Designed and developed by <a href="https://www.thomashondochacha.co.ke" target="_blank" rel="noopener noreferrer">Thomas Hondo Chacha</a></p>',
    '</div></footer>',
    '<a class="whatsapp-float" href="' + wa('Hello St. Anne’s Ntimaru Junior Academy, I would like to enquire about admission.') + '" target="_blank" rel="noopener noreferrer" aria-label="Chat with St. Anne’s Ntimaru on WhatsApp">' + icon('phone') + '<span>WhatsApp Us</span></a>',
  ].join('\n');
}

function page(title, description, body) {
  return [
    '<!doctype html><html lang="en"><head>',
    '  <meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">',
    '  <title>' + title + ' | St. Anne’s Ntimaru</title>',
    '  <meta name="description" content="' + description + '">',
    '  <meta name="theme-color" content="#10243b">',
    '  <link rel="icon" href="data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 64 64\'%3E%3Crect width=\'64\' height=\'64\' rx=\'14\' fill=\'%2310243b\'/%3E%3Cpath d=\'M32 12v40M20 24h24\' stroke=\'%23d8b46a\' stroke-width=\'4\' fill=\'none\' stroke-linecap=\'round\'/%3E%3C/svg%3E">',
    '  <link rel="stylesheet" href="/assets/css/site.css">',
    '  <script src="/assets/js/site.js" defer></script>',
    '</head><body>',
    header(),
    '<main id="main">' + body + '</main>',
    footer(),
    '</body></html>',
  ].join('\n');
}

function statCard(value, label) {
  return '<article class="result-card"><p class="result-card__value">' + value + '</p><p class="result-card__label">' + label + '</p></article>';
}

function featureCard(name, title, text) {
  return '<article class="feature-card">' + icon(name) + '<h3>' + title + '</h3><p>' + text + '</p></article>';
}

function ctaBand() {
  return [
    '<section class="cta-band"><div class="container cta-band__inner"><div>',
    '  <p class="eyebrow eyebrow--light">Admissions</p>',
    '  <h2>' + site.tagline + '</h2>',
    '  <p>Open for Pre-Primary, Primary and Junior School transfers. Enquire on WhatsApp for current vacancies.</p>',
    '</div><div class="cta-band__actions">',
    '  <a class="btn btn--gold" href="' + wa('Hello St. Anne’s Ntimaru Junior Academy, I would like to enquire about admission.') + '" target="_blank" rel="noopener noreferrer">Enroll now on WhatsApp ' + icon('arrow', 'icon icon--inline') + '</a>',
    '  <a class="btn btn--ghost-light" href="/admissions.html">Admission details</a>',
    '</div></div></section>',
  ].join('\n');
}

module.exports = { site, pending, num, wa, pendingText, icon, page, statCard, featureCard, ctaBand };
