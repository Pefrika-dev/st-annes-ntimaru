'use strict';

const fs = require('node:fs');
const path = require('node:path');
const L = require('./lib');

const ROOT = path.join(__dirname, '..');
const site = L.site;
const pending = L.pending;
const icon = L.icon;
const wa = L.wa;
const statCard = L.statCard;
const featureCard = L.featureCard;
const ctaBand = L.ctaBand;
const pendingText = L.pendingText;

const home = [
  '<section class="hero"><div class="container hero__inner"><div class="hero__content">',
  '  <p class="eyebrow eyebrow--light">Bwirege West · Ntimaru · Kuria East, Migori County</p>',
  '  <h1>St. Anne’s Ntimaru Junior Academy</h1>',
  '  <p class="hero__lead">' + site.tagline + '</p>',
  '  <p class="hero__sub">Private · Religious-sponsored · Mixed · Ordinary Day School</p>',
  '  <div class="hero__actions">',
  '    <a class="btn btn--gold" href="' + wa('Hello St. Anne’s Ntimaru Junior Academy, I would like to enroll.') + '" target="_blank" rel="noopener noreferrer">Enroll now ' + icon('arrow', 'icon icon--inline') + '</a>',
  '    <a class="btn btn--ghost-light" href="' + wa('Hello St. Anne’s Ntimaru Junior Academy, I would like to speak to the school.') + '" target="_blank" rel="noopener noreferrer">WhatsApp Us</a>',
  '  </div></div>',
  '  <aside class="hero-card" aria-label="Key school facts">',
  '    <p class="hero-card__eyebrow"><span class="dot" aria-hidden="true"></span>School snapshot</p>',
  '    <p class="hero-card__big">' + site.enrolment.split(' ')[0] + '</p>',
  '    <p class="hero-card__label">Learners recorded · Ministry Directory baseline</p><div class="hero-card__rule"></div>',
  '    <p class="hero-card__row">' + icon('book') + ' CBC / CBE · Primary & JSS</p>',
  '    <p class="hero-card__row">' + icon('people') + ' ' + site.classrooms + '</p>',
  '    <p class="hero-card__row">' + icon('check') + ' Pupil-to-classroom ' + site.ratio + '</p>',
  '    <p class="hero-card__row">' + icon('pin') + ' Bwirege West, Ntimaru</p>',
  '    <a class="hero-card__link" href="/about.html">About us ' + icon('arrow', 'icon icon--inline') + '</a>',
  '  </aside></div></section>',
  '<section class="results-bar" aria-label="Key stats"><div class="container results-bar__head"><p class="eyebrow eyebrow--light">At a glance</p><p>Historical Ministry Directory baseline; current figures can be updated by the school</p></div><div class="container results-bar__grid">',
  statCard('CBC & JSS', 'Competency-based learning'),
  statCard('Faith-based', 'Discipline & Christian values'),
  statCard('Alumni', 'National school track record'),
  statCard('Day campus', 'Safe learning in Bwirege West'),
  '</div><div class="container results-bar__foot"><p>GPS ' + site.gps + ' · Nyanza Region · Kuria East Constituency</p></div></section>',
  '<section class="section"><div class="container split"><div>',
  '  <p class="eyebrow">Welcome</p><h2>A close-knit school with a strong values foundation</h2>',
  '  <p class="lead">St. Anne’s Ntimaru Junior Academy is a private, mixed day school sponsored and managed by a religious organization in Bwirege West, Ntimaru Division, Kuria East, Migori County.</p>',
  '  <p>The school offers Pre-Primary, Primary and Junior Secondary education. Historically it has served ' + site.enrolment + ' across ' + site.classrooms + ', giving a pupil-to-classroom ratio of ' + site.ratio + ' — a favorable size for close teacher–student mentorship.</p>',
  '  <a class="link-arrow" href="/about.html">Our story & leadership ' + icon('arrow', 'icon icon--inline') + '</a>',
  '</div><div class="statement-card">',
  '  <p class="statement-card__quote">' + site.tagline + '</p>',
  '  <p class="statement-card__sub">Private · Religious-sponsored · Mixed · Day</p><div class="statement-card__rule"></div>',
  '  <p><strong>Motto:</strong> ' + pendingText(pending.motto) + '</p>',
  '  <p><strong>Vision:</strong> ' + pendingText(pending.vision) + '</p>',
  '  <p><strong>Mission:</strong> ' + pendingText(pending.mission) + '</p>',
  '</div></div></section>',
  '<section class="section section--tint"><div class="container"><div class="section-head"><div><p class="eyebrow">Learning pathways</p><h2>Pre-Primary through Junior School</h2></div><a class="link-arrow" href="/academics-alumni.html">Academics & alumni ' + icon('arrow', 'icon icon--inline') + '</a></div><div class="cards cards--three">',
  featureCard('book', 'Pre-Primary', 'Foundational early learning in a caring, faith-guided environment.'),
  featureCard('laptop', 'Primary School', 'CBC / CBE learning with close teacher attention in small classes.'),
  featureCard('award', 'Junior Secondary', 'JSS under the CBC framework, preparing learners for the next stage.'),
  '</div></div></section>',
  '<section class="section"><div class="container"><div class="section-head"><div><p class="eyebrow">Why St. Anne’s</p><h2>Faith, focus and real opportunities</h2></div></div><div class="cards cards--three">',
  featureCard('cross', 'Christian values', 'Faith-based moral guidance and character building are part of school life.'),
  featureCard('people', 'Favorable class sizing', 'Historically about 25 learners per classroom for closer mentorship.'),
  featureCard('trophy', 'Alumni track record', 'Graduates have progressed to national schools including Pangani Girls and Asumbi Girls.'),
  featureCard('shield', 'Safe day campus', 'A structured, ordinary day school environment in Bwirege West.'),
  featureCard('award', 'County sports', 'Athletics and ball games representing Ntimaru Sub-County in Migori County competitions.'),
  featureCard('pin', 'Accessible location', 'Pinned accurately to -1.337777, 34.685851 for easy directions.'),
  '</div></div></section>',
  ctaBand(),
  '<section class="interview-banner"><div class="container interview-banner__inner"><div><p class="eyebrow eyebrow--light">Talk to the school</p><h2>Admissions enquiries are open</h2><p>Call or WhatsApp ' + site.phoneDisplay + ' to ask about vacancies, transfers and requirements. Visiting hours: ' + pendingText(pending.visitingHours) + '</p></div><div class="cta-band__actions"><a class="btn btn--gold" href="tel:+254721366449">Call ' + site.phoneDisplay + '</a><a class="btn btn--ghost-light" href="' + wa('Hello St. Anne’s Ntimaru Junior Academy, I would like to know about admission and visiting hours.') + '" target="_blank" rel="noopener noreferrer">WhatsApp Us</a></div></div></section>',
  '<section class="section section--tint"><div class="container split split--reverse"><div class="map-panel"><iframe title="Map pin for St. Anne’s Ntimaru Junior Academy in Bwirege West" src="https://www.google.com/maps?q=-1.337777%2C34.685851&output=embed" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe></div><div>',
  '  <p class="eyebrow">Find us</p><h2>Bwirege West, Ntimaru</h2><p>' + site.address + '</p>',
  '  <p class="detail-row">' + icon('pin') + '<span>GPS ' + site.gps + '<br>' + site.region + '</span></p>',
  '  <p class="detail-row">' + icon('phone') + '<span><a href="tel:+254721366449">' + site.phoneDisplay + '</a> / <a href="tel:+254721366449">+254 721 366 449</a></span></p>',
  '  <p class="detail-row">' + icon('mail') + '<span>' + pendingText(pending.email) + '</span></p>',
  '  <a class="btn btn--primary" href="https://www.google.com/maps/search/?api=1&query=-1.337777%2C34.685851" target="_blank" rel="noopener noreferrer">Open directions ' + icon('arrow', 'icon icon--inline') + '</a>',
  '</div></div></section>',
].join('\n');

const inner = require('./build-inner');

const pages = [
  ['index.html', 'Faith-based day school in Ntimaru, Migori County', 'St. Anne’s Ntimaru Junior Academy — CBC/CBE, Pre-Primary to JSS, Christian values and a safe day campus in Bwirege West, Kuria East.', home],
  ['about.html', 'About Us', 'St. Anne’s Ntimaru — private religious-sponsored mixed day school in Bwirege West, with small classes and editable placeholders for leadership.', inner.about],
  ['academics-alumni.html', 'Academics & Alumni', 'Pre-Primary, Primary and Junior Secondary School under CBC, plus alumni who progressed to Pangani Girls and Asumbi Girls.', inner.academics],
  ['sports-values.html', 'Sports & Values', 'Faith-based discipline, athletics and ball games representing Ntimaru Sub-County in Migori County school competitions.', inner.sports],
  ['admissions.html', 'Admissions', 'Open intake for Pre-Primary, Primary and Junior School transfers at St. Anne’s Ntimaru. WhatsApp and call enquiry with document placeholders.', inner.admissions],
  ['contact.html', 'Contact & Map', 'St. Anne’s Ntimaru Junior Academy, Bwirege West, Ntimaru — GPS -1.337777, 34.685851, phone 0721 366 449.', inner.contact],
];

for (const [file, title, description, body] of pages) {
  fs.writeFileSync(path.join(ROOT, file), L.page(title, description, body) + '\n');
  console.log('wrote ' + file);
}
