'use strict';

const L = require('./lib');
const site = L.site;
const pending = L.pending;
const icon = L.icon;
const wa = L.wa;
const featureCard = L.featureCard;
const ctaBand = L.ctaBand;
const pendingText = L.pendingText;

function pageHero(eyebrow, title, text) {
  return '<section class="page-hero"><div class="container page-hero__inner"><p class="eyebrow eyebrow--light">' + eyebrow + '</p><h1>' + title + '</h1><p>' + text + '</p></div></section>';
}

const about = [
  pageHero('About Us', 'Rooted in faith, focused on every child', 'A private, religious-sponsored mixed day school in Bwirege West, Ntimaru Division, Kuria East, Migori County.'),
  '<section class="section"><div class="container split"><div>',
  '  <p class="eyebrow">Our story</p><h2>St. Anne’s Ntimaru Junior Academy</h2>',
  '  <p class="lead">The school is registered under three names: St. Anne’s Ntimaru Junior Academy, St. Anne’s Ntimaru Junior Secondary School and St. Anne’s Ntimaru Junior Aca Primary School. It is a private institution sponsored and managed by a religious organization.</p>',
  '  <p>It is an ordinary mixed day school for boys and girls, offering Pre-Primary, Primary and Junior Secondary School education in Nyanza Region.</p>',
  '  <p>Ministry Directory baseline records show ' + site.enrolment + ' and ' + site.classrooms + ', a pupil-to-classroom ratio of ' + site.ratio + '. The school can update these figures here when current data is supplied.</p>',
  '</div><div class="quote-card"><p class="quote-card__mark" aria-hidden="true">“</p><blockquote>' + site.tagline + '</blockquote><p>Motto: ' + pendingText(pending.motto) + '</p><div class="statement-card__rule"></div><p>Vision: ' + pendingText(pending.vision) + '</p><p>Mission: ' + pendingText(pending.mission) + '</p></div></div></section>',
  '<section class="section section--tint"><div class="container"><div class="section-head"><div><p class="eyebrow">Environment</p><h2>Small classes, close mentorship</h2></div></div><div class="cards cards--three">',
  featureCard('people', 'Favorable class sizing', 'Historically ' + site.ratio + ', supporting closer teacher–student attention.'),
  featureCard('book', 'Structured classrooms', site.classrooms + ' recorded in the Ministry Directory baseline.'),
  featureCard('cross', 'Values-led environment', 'Faith-based discipline and Christian character formation.'),
  '</div></div></section>',
  '<section class="section"><div class="container split split--reverse"><div class="info-panel"><h3>Welcome from the school</h3><p class="pending-block">Head Teacher / Director: ' + pendingText(pending.leaderName) + '</p><p class="pending-block">' + pendingText(pending.leaderMessage) + '</p><p class="footer__note">This section is intentionally editable. Supply an approved name and welcome note and it will be published here.</p></div><div>',
  '  <p class="eyebrow">Leadership</p><h2>Ready for the school’s own voice</h2>',
  '  <p>Leadership portraits and a personal welcome message can be added once the school provides them. Until then, no name or quotation has been invented for this proposal.</p>',
  '  <a class="btn btn--primary" href="' + wa('Hello St. Anne’s Ntimaru Junior Academy, I would like to provide leadership details for the website.') + '" target="_blank" rel="noopener noreferrer">Send leadership details ' + icon('arrow', 'icon icon--inline') + '</a>',
  '</div></div></section>',
  ctaBand(),
].join('\n');

const academics = [
  pageHero('Academics & Alumni', 'Learning that leads somewhere', 'CBC / CBE across Primary and Junior School, with a proud alumni route to national schools.'),
  '<section class="section"><div class="container"><div class="section-head"><div><p class="eyebrow">Programmes</p><h2>Three levels, one pathway</h2></div></div><div class="cards cards--three">',
  featureCard('book', 'Pre-Primary', 'Early-years foundation in a caring school environment.'),
  featureCard('laptop', 'Primary School', 'Kenyan Competency-Based Curriculum across the primary years.'),
  featureCard('award', 'Junior Secondary School', 'JSS under the CBC framework, preparing learners for secondary progression.'),
  '</div><p class="footer__note">The school profile states CBC / CBE across Primary and Junior School. Pre-Primary is shown as the early-years entry level.</p></div></section>',
  '<section class="section section--tint"><div class="container"><div class="section-head"><div><p class="eyebrow">Alumni Hall of Fame</p><h2>Graduates who excelled beyond Ntimaru</h2></div></div><div class="cards cards--three">',
  '  <article class="step-card"><span>84</span><h3>Top A plain grade</h3><p>Former students reportedly achieved up to 84 points in KCSE at national schools.</p></article>',
  '  <article class="step-card"><span>PG</span><h3>Pangani Girls High School</h3><p>Alumni progressed to this national school and attained top grades.</p></article>',
  '  <article class="step-card"><span>AG</span><h3>Asumbi Girls High School</h3><p>Alumni progressed to this national school and attained top grades.</p></article>',
  '</div><p class="footer__note">Alumni track record supplied in the school profile. Official results documents or named alumni profiles can be added when approved.</p></div></section>',
  '<section class="section"><div class="container split"><div><p class="eyebrow">Learning approach</p><h2>Competency-based and closely supported</h2><p class="lead">The school follows the Kenyan Competency-Based Curriculum at Primary and Junior Secondary levels. Smaller classes make it practical for teachers to notice each learner’s strengths and gaps early.</p><p>Character formation and faith-based discipline sit alongside academic learning, so pupils are supported as whole people — not only as exam candidates.</p></div><div class="info-panel"><h3>What parents can ask about</h3><p class="detail-row">' + icon('check') + '<span>Current CBC / CBE schemes of work</span></p><p class="detail-row">' + icon('check') + '<span>JSS subject pathways and transitions</span></p><p class="detail-row">' + icon('check') + '<span>Class sizes and teacher assignments</span></p><p class="detail-row">' + icon('check') + '<span>Alumni progression and support</span></p><a class="btn btn--primary" href="' + wa('Hello St. Anne’s Ntimaru Junior Academy, I have a question about academics.') + '" target="_blank" rel="noopener noreferrer">Ask on WhatsApp ' + icon('arrow', 'icon icon--inline') + '</a></div></div></section>',
  ctaBand(),
].join('\n');

const sports = [
  pageHero('Sports & Values', 'Character in motion', 'Faith-based moral guidance, regional athletics and ball games representing Ntimaru Sub-County.'),
  '<section class="section"><div class="container"><div class="section-head"><div><p class="eyebrow">Spiritual growth</p><h2>Christian values in daily school life</h2></div></div><div class="cards cards--three">',
  featureCard('cross', 'Faith-based guidance', 'Moral guidance and Christian character development are part of the school culture.'),
  featureCard('shield', 'Discipline', 'Structured routines that support focus, respect and responsibility.'),
  featureCard('people', 'Community', 'A mixed day school community where boys and girls learn together.'),
  '</div></div></section>',
  '<section class="section section--tint"><div class="container split"><div>',
  '  <p class="eyebrow">Sports & co-curriculars</p><h2>Representing Ntimaru beyond the classroom</h2>',
  '  <p class="lead">St. Anne’s Ntimaru is active in regional athletics and ball games, representing Ntimaru Sub-County in Migori County school competitions.</p>',
  '  <p>Competitions have included Group A county tournaments held at Migori Primary. These activities build teamwork, discipline and confidence alongside classroom learning.</p>',
  '</div><div class="cards cards--stack">',
  featureCard('trophy', 'Athletics', 'Regional athletics participation at sub-county and county level.'),
  featureCard('award', 'Ball games', 'Team sport representing Ntimaru Sub-County in Migori County competitions.'),
  featureCard('pin', 'County tournaments', 'Group A county events such as those held at Migori Primary.'),
  '</div></div></section>',
  ctaBand(),
].join('\n');

const admissions = [
  pageHero('Admissions', 'Join the St. Anne’s community', 'Intake open for Pre-Primary, Primary and Junior School transfers.'),
  '<section class="section"><div class="container"><div class="cards cards--three">',
  '  <article class="step-card"><span>1</span><h3>Enquire</h3><p>Call or WhatsApp ' + site.phoneDisplay + ' and tell us the learner’s name and proposed level.</p></article>',
  '  <article class="step-card"><span>2</span><h3>Visit & confirm</h3><p>Ask about current vacancies, transfer requirements and visiting hours: ' + pendingText(pending.visitingHours) + '</p></article>',
  '  <article class="step-card"><span>3</span><h3>Admission</h3><p>Collect the official form and fee structure from the school once requirements are confirmed.</p></article>',
  '</div></div></section>',
  '<section class="section section--tint"><div class="container split"><div>',
  '  <p class="eyebrow">Intake</p><h2>Open levels</h2>',
  '  <p class="lead">Admissions are open for Pre-Primary, Primary and Junior School transfers, subject to current vacancies.</p>',
  '  <p class="detail-row">' + icon('check') + '<span>Pre-Primary</span></p>',
  '  <p class="detail-row">' + icon('check') + '<span>Primary School</span></p>',
  '  <p class="detail-row">' + icon('check') + '<span>Junior Secondary School transfers</span></p>',
  '  <p class="detail-row">' + icon('phone') + '<span><a href="tel:+254721366449">' + site.phoneDisplay + '</a> · <a href="' + wa('Hello St. Anne’s Ntimaru Junior Academy, I would like to enquire about admission.') + '" target="_blank" rel="noopener noreferrer">WhatsApp Us</a></span></p>',
  '</div><div class="form-card"><h3>Admission enquiry</h3><p>We will open WhatsApp with your message ready to send.</p>',
  '  <form data-wa-form data-wa-number="254721366449">',
  '    <label>Parent / guardian name<input name="Parent" required autocomplete="name"></label>',
  '    <label>Phone number<input name="Phone" type="tel" required autocomplete="tel"></label>',
  '    <label>Learner’s name<input name="Learner" required></label>',
  '    <label>Proposed level<select name="Level" required><option value="">Select one</option><option>Pre-Primary</option><option>Grade 1</option><option>Grade 2</option><option>Grade 3</option><option>Grade 4</option><option>Grade 5</option><option>Grade 6</option><option>Grade 7</option><option>Grade 8</option><option>Grade 9</option></select></label>',
  '    <label>Message (optional)<textarea name="Message" rows="3"></textarea></label>',
  '    <button class="btn btn--primary" type="submit">Send enquiry on WhatsApp ' + icon('arrow', 'icon icon--inline') + '</button>',
  '    <p class="form-status" role="status" aria-live="polite"></p>',
  '  </form></div></div></section>',
  '<section class="section"><div class="container"><div class="section-head"><div><p class="eyebrow">Documents</p><h2>Forms & fee structure</h2></div></div><div class="cards cards--two">',
  '  <article class="notice-board"><h3>Admission Form</h3><p class="pending-block">' + pendingText(pending.formPdf) + '</p><a class="btn btn--outline" href="' + wa('Hello St. Anne’s Ntimaru Junior Academy, please send me the official admission form.') + '" target="_blank" rel="noopener noreferrer">Request on WhatsApp</a></article>',
  '  <article class="notice-board"><h3>Fee Structure</h3><p class="pending-block">' + pendingText(pending.feePdf) + '</p><a class="btn btn--outline" href="' + wa('Hello St. Anne’s Ntimaru Junior Academy, please send me the official fee structure.') + '" target="_blank" rel="noopener noreferrer">Request on WhatsApp</a></article>',
  '</div><p class="footer__note">No fee amounts or document files are fabricated. Upload the school’s official PDFs to replace these placeholders.</p></div></section>',
  ctaBand(),
].join('\n');

const contact = [
  pageHero('Contact & Map', 'Find St. Anne’s Ntimaru', 'Bwirege West, Ntimaru Division, Kuria East Constituency, Migori County — pinned to -1.337777, 34.685851.'),
  '<section class="section"><div class="container split split--reverse"><div class="map-panel"><iframe title="Map pin for St. Anne’s Ntimaru Junior Academy" src="https://www.google.com/maps?q=-1.337777%2C34.685851&output=embed" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe></div><div>',
  '  <p class="eyebrow">Reach us</p><h2>Visit or enquire by WhatsApp</h2>',
  '  <p class="detail-row">' + icon('pin') + '<span>' + site.address + '<br>' + site.region + '</span></p>',
  '  <p class="detail-row">' + icon('phone') + '<span><a href="tel:+254721366449">' + site.phoneDisplay + '</a> / <a href="tel:+254721366449">+254 721 366 449</a></span></p>',
  '  <p class="detail-row">' + icon('mail') + '<span>' + pendingText(pending.email) + '</span></p>',
  '  <p class="detail-row">' + icon('file') + '<span>' + pendingText(pending.postal) + '</span></p>',
  '  <p class="detail-row">' + icon('clock') + '<span>' + pendingText(pending.visitingHours) + '</span></p>',
  '  <div class="btn-row"><a class="btn btn--primary" href="tel:+254721366449">Call now</a><a class="btn btn--outline" href="' + wa('Hello St. Anne’s Ntimaru Junior Academy, I would like to speak to the school.') + '" target="_blank" rel="noopener noreferrer">WhatsApp Us</a></div>',
  '  <a class="btn btn--primary" href="https://www.google.com/maps/search/?api=1&query=-1.337777%2C34.685851" target="_blank" rel="noopener noreferrer">Open directions ' + icon('arrow', 'icon icon--inline') + '</a>',
  '</div></div></section>',
  '<section class="section section--tint"><div class="container split"><div><p class="eyebrow">Quick message</p><h2>Send an enquiry</h2><p class="lead">Fill the short form and we will open WhatsApp with your message ready.</p><p class="footer__note">This form does not store your details. It only prepares a message in WhatsApp.</p></div><div class="form-card">',
  '  <form data-wa-form data-wa-number="254721366449">',
  '    <label>Your name<input name="Name" required autocomplete="name"></label>',
  '    <label>Phone number<input name="Phone" type="tel" required autocomplete="tel"></label>',
  '    <label>What would you like to know?<textarea name="Message" rows="4" required placeholder="e.g. admission, transfer, requirements, visiting hours"></textarea></label>',
  '    <button class="btn btn--primary" type="submit">Open WhatsApp ' + icon('arrow', 'icon icon--inline') + '</button>',
  '    <p class="form-status" role="status" aria-live="polite"></p>',
  '  </form></div></div></section>',
  ctaBand(),
].join('\n');

module.exports = { about, academics, sports, admissions, contact };
