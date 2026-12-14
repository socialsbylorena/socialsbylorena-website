// Build: content.de.json / content.en.json -> dist/ (Startseite, Reisebranche, Immobilienbranche, Impressum, Datenschutz in DE + EN)
const fs = require('fs');
const path = require('path');

const ROOT = __dirname;
const DIST = path.join(ROOT, 'dist');
const SITE = 'https://socialsbylorena.com';
const CAL = 'https://calendar.google.com/calendar/appointments/schedules/AcZssZ1Q0AQjMYLyxXIBxzxRn_-DG8yFVFCI0eLqEIePxVlgabGEev_OtlBa3I_4yR5f6J8RwqbrVKcY?gv=true';
const BUILD_ID = Date.now().toString(36);
const CAL_LINK = 'https://calendar.app.google/oPzhh3n4ErNP8d8t5';
const PHONE_HREF = 'tel:+491723518208';
const PHONE_TXT = '0172 3518208';

// Adressen aller Seiten
const URLS = {
  de: { home: '/', reise: '/reisebranche/', immobilien: '/immobilienbranche/', impressum: '/impressum/', datenschutz: '/datenschutz/' },
  en: { home: '/en/', reise: '/en/travel/', immobilien: '/en/real-estate/', impressum: '/en/legal-notice/', datenschutz: '/en/privacy/' }
};
const PAGES = Object.keys(URLS.de);
const u = (lang, page) => URLS[lang][page];

const esc = (s) => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const read = (p) => fs.readFileSync(path.join(ROOT, p), 'utf8');
const stars = (label) => `<span class="stars" role="img" aria-label="${esc(label)}">${'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3 6.1 20.6l1.3-6.6L2.5 9.4l6.6-.8z"/></svg>'.repeat(5)}</span>`;

const ico = {
  hello: '<path d="M4 5h11a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H9l-4 3v-3H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z"/><path d="M19 9h1a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2v3l-4-3h-4"/>',
  offer: '<path d="M6 3h9l4 4v14H6z"/><path d="M14 3v5h5"/><path d="M9 13h7M9 17h5"/>',
  form: '<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V3h6v1"/><path d="M9 10l1.5 1.5L13 9M9 16l1.5 1.5L13 15"/><path d="M15 11h2M15 16h2"/>',
  compass: '<circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/>',
  film: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 9h18M8 5v4M13 5v4M18 5v4"/><path d="M10.5 13l3 2-3 2z"/>',
  chart: '<path d="M4 20V4"/><path d="M4 20h16"/><path d="M8 15l4-4 3 3 5-6"/>',
  check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
  minus: '<path d="M6 12h12"/>',
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  up: '<path d="M12 19V5M5 12l7-7 7 7"/>',
  chat: '<path d="M4 5h16v11H9l-5 4z"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
  phone: '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/>',
  insta: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".6" fill="currentColor"/>',
  linkedin: '<rect x="3" y="9" width="4" height="12"/><circle cx="5" cy="4.5" r="2"/><path d="M10 21V9h4v2c1-1.6 2.6-2.4 4.2-2.4 3 0 3.8 2 3.8 4.9V21h-4v-6.5c0-1.4-.4-2.3-1.8-2.3-1.5 0-2.2 1-2.2 2.5V21z"/>'
};
const svg = (n, cls = '') => `<svg class="ico ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ico[n]}</svg>`;
const stepIcons = ['hello', 'form', 'compass', 'film', 'check', 'up', 'chat'];

// Wörter in Headlines für das Einfahren umschließen
const words = (t) => String(t).split('\n').map((l) => esc(l).split(' ').map((w) => `<span class="w"><span class="wi">${w}</span></span>`).join(' ')).join('<br>');
const head = (eyebrow, title, extra = '') => `
      <header class="sec-head ${extra}">
        <p class="eyebrow reveal">${esc(eyebrow)}</p>
        <h2 class="h2" data-split>${words(title)}</h2>
      </header>`;

/* ───────── Sections ───────── */

function heroSec(h, a) {
  const imgs = h.images && h.images.length ? h.images : ['/images/hero-1.jpg', '/images/hero-2.jpg', '/images/hero-3.jpg'];
  const bg = imgs.slice(0, 3).map((src, i) => `<img${i ? ` class="hero-bg-${i + 1}"` : ''} src="${esc(src)}" alt="" width="1920" height="1080"${i === 0 ? ' fetchpriority="high"' : ''}>`).join('');
  return `
<!-- HERO -->
<section class="hero" id="top">
  <div class="hero-bg" aria-hidden="true">${bg}</div>
  <div class="wrap hero-center">
    <p class="eyebrow eyebrow--light reveal">${esc(h.eyebrow)}</p>
    <h1 class="h1 h1--light" data-split>${words(h.title)}</h1>
    <p class="hero-sub reveal">${esc(h.sub)}</p>
    <div class="hero-actions reveal">
      <div class="hero-btns"><a class="btn btn--light" href="${CAL_LINK}" target="_blank" rel="noopener">${esc(h.cta)} ${svg('arrow', 'btn-ico')}</a><a class="btn btn--ghost" href="mailto:lb@socialsbylorena.com">${esc(h.cta2)}</a></div>
      <p class="trust">${stars(a.rating)}<span>${esc(h.trust)}</span></p>
    </div>
  </div>
</section>`;
}

function branchenSec(b, lang) {
  const card = (key) => {
    const x = b[key];
    return `
      <a class="bcard reveal" href="${u(lang, key)}">
        <span class="bcard-label">${esc(x.label)}</span>
        <h3 class="h3">${esc(x.title)}</h3>
        <p>${esc(x.text)}</p>
        <span class="bcard-cta">${esc(x.cta)} ${svg('arrow', 'btn-ico')}</span>
      </a>`;
  };
  return `
<!-- BRANCHEN -->
<section class="sec sec--tint" id="branchen">
  <div class="wrap">
    ${head(b.eyebrow, b.title, 'sec-head--center')}
    <p class="lead lead--center reveal">${esc(b.intro)}</p>
    <div class="bgrid">${card('reise')}${card('immobilien')}
    </div>
  </div>
</section>`;
}

function aboutSec(ab) {
  return `
<!-- ÜBER UNS -->
<section class="sec aura" id="ueber-uns">
  <div class="aura-bg" aria-hidden="true"><i class="b1"></i><i class="b2"></i></div>
  <div class="wrap about-grid">
    <figure class="about-photo arch reveal"><img src="/images/about-lorena.jpg" alt="Lorena &amp; Christian" loading="lazy" width="900" height="1125"></figure>
    <div class="about-text">
      ${head(ab.eyebrow, ab.title)}
      ${[ab.intro, ...ab.people.map((p) => p.text), ab.outro].map((p) => `<p class="lead reveal">${esc(p)}</p>`).join('')}
    </div>
  </div>
</section>`;
}

function leistungenSec(le, a) {
  const tabs = le.tabs.map((t, i) => `<button role="tab" id="tab-${i}" aria-controls="panel-${i}" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}" class="tab">${esc(t.label)}</button>`).join('');
  const panels = le.tabs.map((t, i) => `
          <div role="tabpanel" id="panel-${i}" aria-labelledby="tab-${i}" class="panel" ${i === 0 ? '' : 'hidden'}>
            <div class="panel-main">
              <span class="panel-num" aria-hidden="true">0${i + 1}</span>
              <h3 class="h3">${esc(t.label)}</h3>
              <p class="lead">${esc(t.text)}</p>
            </div>
          </div>`).join('');
  return `
<!-- LEISTUNGEN -->
<section class="sec sec--tint" id="leistungen">
  <div class="wrap">
    ${head(le.eyebrow, le.title, 'sec-head--center')}
    <p class="lead lead--center reveal">${esc(le.intro)}</p>
    <div class="tabs reveal" id="tabs">
      <div class="tablist" role="tablist" aria-label="${esc(a.tabs)}">${tabs}</div>
      <div class="panels">${panels}</div>
    </div>
    <div class="extras reveal">
      <p class="sub">${esc(le.extrasTitle)}</p>
      <ul class="xlist" role="list">${le.extras.map((x, i) => `<li><button type="button" class="xchip" aria-expanded="false" aria-controls="xd-${i}" data-x="${i}"><span>${esc(x.label)}</span><i aria-hidden="true"></i></button></li>`).join('')}</ul>
      <p class="xhint">${esc(le.extrasHint)}</p>
      ${le.extras.map((x, i) => `<div class="xdetail" id="xd-${i}" role="region" hidden><h3 class="h3">${esc(x.label)}</h3><p>${esc(x.text)}</p></div>`).join('')}
    </div>
  </div>
</section>`;
}

function ablaufSec(ap, a) {
  const nodes = ap.steps.map((s, i) => `<li class="node" data-i="${i}"><span class="dot">${svg(stepIcons[i])}</span><span class="node-label">${esc(s.title)}</span></li>`).join('');
  const cards = ap.steps.map((s, i) => `
          <article class="step-card" data-i="${i}">
            <p class="step-no">0${i + 1}</p>
            <h3 class="h3">${esc(s.title)}</h3>
            <p>${esc(s.text)}</p>
          </article>`).join('');
  const mobileSteps = ap.steps.map((s, i) => `
          <li class="vstep reveal"><span class="dot">${svg(stepIcons[i])}</span><div><p class="step-no">0${i + 1}</p><h3 class="h3">${esc(s.title)}</h3><p>${esc(s.text)}</p></div></li>`).join('');
  return `
<!-- ABLAUF (dunkel, Timeline) -->
<section class="sec sec--dark timeline" id="ablauf" data-steps="${ap.steps.length}" style="--n:${ap.steps.length}" aria-label="${esc(a.steps)}">
  <div class="tl-sticky">
    <div class="wrap">
      <header class="sec-head sec-head--center">
        <p class="eyebrow reveal">${esc(ap.eyebrow)}</p>
        <h2 class="h2 h2--light" data-split>${words(ap.title)}</h2>
        ${ap.intro ? `<p class="lead lead--light lead--center reveal">${esc(ap.intro)}</p>` : ''}
      </header>
      <div class="tl-track">
        <div class="tl-line"><i id="tl-fill"></i></div>
        <ol class="nodes">${nodes}</ol>
      </div>
      <div class="step-stage" id="stage">${cards}</div>
    </div>
  </div>
  <div class="wrap tl-mobile"><ol class="vsteps">${mobileSteps}</ol></div>
</section>`;
}

function fitSec(fi) {
  return `
<!-- FIT-FILTER -->
<section class="sec aura" id="fit">
  <div class="aura-bg" aria-hidden="true"><i class="b1"></i><i class="b3"></i></div>
  <div class="wrap">
    ${head(fi.eyebrow, fi.title, 'sec-head--center')}
    <div class="match reveal" style="--rows:${fi.yes.length}">
      <div class="match-col match-col--yes" style="grid-row:span ${fi.yes.length + 1}">
        <h3 class="h3">${esc(fi.yesTitle)}</h3>
        ${fi.yes.map((y) => `<p><span class="mi">${svg('check')}</span><span>${esc(y)}</span></p>`).join('')}
      </div>
      <div class="match-col match-col--no" style="grid-row:span ${fi.no.length + 1}">
        <h3 class="h3">${esc(fi.noTitle)}</h3>
        ${fi.no.map((y) => `<p><span class="mi">${svg('minus')}</span><span>${esc(y)}</span></p>`).join('')}
      </div>
    </div>
  </div>
</section>`;
}

function referenzenSec(r, lang) {
  const stats = r.stats.map((s, i) => `
        <div class="rstat reveal" style="--d:${i * 90}ms"><p class="rnum">${esc(s.prefix || '')}<span data-count="${s.count}">${s.count.toLocaleString(lang === 'en' ? 'en-US' : 'de-DE')}</span></p><p class="rcap">${esc(s.label)}</p></div>`).join('');
  const shots = r.shots.map((s, i) => `
        <figure class="rphone reveal" style="--d:${i * 90}ms"><div class="iph"><i class="isl" aria-hidden="true"></i><img src="${esc(s.img)}" alt="${esc(s.alt)}" loading="lazy" width="520" height="1160"></div></figure>`).join('');
  return `
<!-- REFERENZEN -->
<section class="sec" id="ergebnisse">
  <div class="wrap">
    ${head(r.eyebrow, r.title, 'sec-head--center')}
    <p class="lead lead--center reveal">${esc(r.intro)}</p>
    <div class="rstats">${stats}</div>
    <div class="rphones">${shots}</div>
    ${r.note ? `<div class="rnote reveal">${r.note.split('\n\n').map((t) => `<p>${esc(t)}</p>`).join('')}</div>` : ''}
  </div>
</section>`;
}

function stimmenSec(st, a) {
  const initials = (n) => n.split(' ').map((x) => x[0]).join('').slice(0, 2).toUpperCase();
  const testi = st.items.map((t, i) => `
        <figure class="tcard reveal" style="--d:${i * 90}ms">
          <div class="tcard-stars">${stars(a.rating)}</div>
          <blockquote>${esc(t.quote)}</blockquote>
          <figcaption><span class="avatar" aria-hidden="true">${esc(initials(t.name))}</span><span><strong>${esc(t.name)}</strong><em>${esc(t.role)}</em></span></figcaption>
        </figure>`).join('');
  return `
<!-- STIMMEN -->
<section class="sec sec--tint" id="stimmen">
  <div class="wrap">
    ${head(st.eyebrow, st.title, 'sec-head--center')}
    <div class="tgrid">${testi}</div>
  </div>
</section>`;
}

function problemSec(pr) {
  return `
<!-- PROBLEM (dunkel) -->
<section class="sec sec--dark" id="problem">
  <div class="wrap wrap--narrow">
    <p class="eyebrow reveal">${esc(pr.eyebrow)}</p>
    <h2 class="h2 h2--light" data-split>${words(pr.title)}</h2>
    <p class="lead lead--light">${esc(pr.text)}</p>
    <ul class="points" role="list">${pr.points.map((p, i) => `
      <li class="reveal" style="--d:${i * 90}ms"><h3 class="h3">${esc(p.title)}</h3><p>${esc(p.text)}</p></li>`).join('')}
    </ul>
  </div>
</section>`;
}

function loesungSec(lo) {
  return `
<!-- LÖSUNG -->
<section class="sec sec--tint" id="loesung">
  <div class="wrap">
    ${head(lo.eyebrow, lo.title, 'sec-head--center')}
    <p class="lead lead--center reveal">${esc(lo.intro)}</p>
    <ol class="solve" role="list">${lo.items.map((x, i) => `
      <li class="reveal" style="--d:${i * 90}ms"><span class="solve-no" aria-hidden="true">0${i + 1}</span><h3 class="h3">${esc(x.title)}</h3><p>${esc(x.text)}</p></li>`).join('')}
    </ol>
    ${lo.note ? `<p class="solve-note reveal">${esc(lo.note)}</p>` : ''}
    <div class="solve-cta reveal"><a class="btn" href="${CAL_LINK}" target="_blank" rel="noopener">${esc(lo.cta)} ${svg('arrow', 'btn-ico')}</a></div>
  </div>
</section>`;
}

function kontaktSec(k, lang, page) {
  const fm = k.form;
  const dsg = u(lang, 'datenschutz');
  return `
<!-- KONTAKT -->
<section class="sec aura" id="kontakt">
  <div class="aura-bg" aria-hidden="true"><i class="b1"></i><i class="b2"></i><i class="b3"></i></div>
  <div class="wrap">
    <header class="sec-head sec-head--center">
      <p class="eyebrow reveal">${esc(k.eyebrow)}</p>
      <h2 class="h2" data-split>${words(k.title)}</h2>
      <p class="sub reveal">${esc(k.sub)}</p>
    </header>
    <div class="k-grid">
      <div class="card k-cal reveal">
        <p class="k-intro">${esc(k.calendarIntro)}</p>
        <!-- Google Calendar Appointment Scheduling begin -->
        <div class="cal-consent" id="cal-consent">
          <p>${esc(k.calendarConsent)} <a class="link" href="${dsg}" target="_blank" rel="noopener">${esc(fm.privacy)}</a></p>
          <button type="button" class="btn" id="cal-load">${esc(k.calendarLoad)}</button>
          <a class="cal-alt" href="${CAL_LINK}" target="_blank" rel="noopener">${esc(k.calendarOpen)}</a>
        </div>
        <iframe id="cal-frame" data-src="${CAL}" hidden style="border:0" width="100%" height="600" frameborder="0" title="${esc(k.calendarTitle)}"></iframe>
        <!-- end Google Calendar Appointment Scheduling -->
      </div>
      <div class="k-side">
        <div class="card reveal" style="--d:80ms">
          <p class="sub">${esc(k.writeFirst)}</p>
          <ul class="clinks">
            <li><a href="mailto:lb@socialsbylorena.com"><span class="cico">${svg('mail')}</span>lb@socialsbylorena.com</a></li>
            <li><a href="${PHONE_HREF}"><span class="cico">${svg('phone')}</span>${PHONE_TXT}</a></li>
            <li><a href="https://www.instagram.com/socialsbylorena/" target="_blank" rel="noopener"><span class="cico">${svg('insta')}</span>@socialsbylorena</a></li>
            <li><a href="https://www.linkedin.com/in/lorena-bindszus/" target="_blank" rel="noopener"><span class="cico">${svg('linkedin')}</span>Lorena Bindszus</a></li>
            <li><a href="https://www.linkedin.com/in/christian-mattukat/" target="_blank" rel="noopener"><span class="cico">${svg('linkedin')}</span>Christian Mattukat</a></li>
          </ul>
        </div>
        <div class="card reveal" style="--d:140ms">
          <form id="contact-form" name="kontakt" method="POST" data-netlify="true" netlify-honeypot="bot-field">
            <input type="hidden" name="form-name" value="kontakt">
            <input type="hidden" name="quelle" value="${esc(lang + '/' + page)}">
            <p class="hp"><label>Nicht ausfüllen <input name="bot-field" tabindex="-1" autocomplete="off"></label></p>
            <div class="field"><label for="f-name">${esc(fm.name)}</label><input id="f-name" type="text" name="name" required placeholder="${esc(fm.namePh)}" autocomplete="name"></div>
            <div class="field"><label for="f-mail">${esc(fm.email)}</label><input id="f-mail" type="email" name="email" required placeholder="${esc(fm.emailPh)}" autocomplete="email"></div>
            <div class="field"><label for="f-msg">${esc(fm.message)}</label><textarea id="f-msg" name="nachricht" rows="3" required placeholder="${esc(fm.messagePh)}"></textarea></div>
            <label class="consent"><input type="checkbox" required><span>${esc(fm.consent)} <a class="link" href="${dsg}" target="_blank" rel="noopener">${esc(fm.privacy)}</a></span></label>
            <button type="submit" class="btn btn--block">${esc(fm.submit)}</button>
            <p class="form-error" id="form-error" role="alert" hidden>${esc(fm.error)}</p>
          </form>
          <div id="success-message" hidden>
            <h3 class="h3">${esc(fm.thanksTitle)}</h3>
            <p>${esc(fm.thanksText)}</p>
          </div>
        </div>
      </div>
    </div>
    <p class="footnote">${esc(k.footnote)}</p>
  </div>
</section>`;
}

function legalSec(title, bodyHtml, c, lang) {
  return `
<section class="sec legal">
  <div class="wrap wrap--narrow">
    <p class="legal-back"><a class="link" href="${u(lang, 'home')}">← ${esc(c.legal.back)}</a></p>
    <h1 class="h2">${esc(title)}</h1>
    ${c.legal.note ? `<p class="legal-note">${esc(c.legal.note)}</p>` : ''}
    <div class="legal-body">${bodyHtml}</div>
  </div>
</section>`;
}

/* ───────── Layout (Navigation, Footer, Head) ───────── */

function layout(c, lang, page, o) {
  const de = lang === 'de';
  const nav = c.nav, f = c.footer, a = c.a11y;
  const home = u(lang, 'home');
  const sec = (id) => (page === 'home' ? '#' + id : home + '#' + id);
  const kontaktHref = (page === 'impressum' || page === 'datenschutz') ? home + '#kontakt' : '#kontakt';
  const items = [
    [sec('ueber-uns'), nav.about, ''],
    [sec('leistungen'), nav.leistungen, ''],
    [u(lang, 'reise'), nav.reise, 'reise'],
    [u(lang, 'immobilien'), nav.immobilien, 'immobilien'],
    [sec('stimmen'), nav.stimmen, ''],
    [kontaktHref, nav.kontakt, '']
  ];
  const navLinks = items.map(([h, l, p]) => `<a href="${h}"${p && p === page ? ' aria-current="page"' : ''}>${esc(l)}</a>`).join('');
  const footLinks = [[sec('leistungen'), nav.leistungen], [u(lang, 'reise'), nav.reise], [u(lang, 'immobilien'), nav.immobilien], [kontaktHref, nav.kontakt]]
    .map(([h, l]) => `<li><a href="${h}">${esc(l)}</a></li>`).join('');
  const canonical = SITE + u(lang, page);
  const ogImg = o.ogImage || '/images/hero-1.jpg';
  const alt = ['de', 'en'].map((l) => `<link rel="alternate" hreflang="${l}" href="${SITE}${u(l, page)}">`).join('\n') + `\n<link rel="alternate" hreflang="x-default" href="${SITE}${u('de', page)}">`;
  const jsonld = o.plain ? '' : `<script type="application/ld+json">${JSON.stringify({
    '@context': 'https://schema.org', '@type': 'ProfessionalService', name: 'Socials by Lorena',
    description: o.description, url: canonical, telephone: '+491723518208', email: 'lb@socialsbylorena.com',
    founder: { '@type': 'Person', name: 'Lorena Bindszus' },
    address: { '@type': 'PostalAddress', streetAddress: 'Carl-Zeiß-Str. 40', addressLocality: 'Dresden', postalCode: '01129', addressCountry: 'DE' },
    areaServed: ['DE', 'AT', 'CH'],
    sameAs: ['https://www.instagram.com/socialsbylorena/', 'https://www.linkedin.com/in/lorena-bindszus/', 'https://www.linkedin.com/in/christian-mattukat/']
  })}</script>`;

  return `<!DOCTYPE html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(o.title)}</title>
<meta name="description" content="${esc(o.description)}">
<meta name="theme-color" content="#31031F">
<meta name="google-site-verification" content="googlec5e3e08d9972386b">
<link rel="canonical" href="${canonical}">
${alt}
<meta property="og:type" content="website">
<meta property="og:title" content="${esc(o.title)}">
<meta property="og:description" content="${esc(o.description)}">
<meta property="og:url" content="${canonical}">
<meta property="og:image" content="${SITE}${ogImg}">
<link rel="icon" href="/images/favicon.png" type="image/png">
<link rel="preload" href="/assets/fonts/playfair-display-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/assets/css/styles.css?v=${BUILD_ID}">
${jsonld}
<script>document.documentElement.classList.add('js')</script>
</head>
<body${o.plain ? ' class="page-plain"' : ''}>
<a class="skip" href="#main">${de ? 'Zum Inhalt springen' : 'Skip to content'}</a>

<header class="nav" id="nav">
  <div class="nav-in">
    <a class="logo" href="${home}" aria-label="Socials by Lorena">Socials <span>by</span> Lorena</a>
    <nav class="nav-links" id="nav-links" aria-label="Navigation">${navLinks}</nav>
    <div class="nav-end">
      <div class="lang" role="group" aria-label="Sprache / Language">
        <a href="${u('de', page)}" ${de ? 'aria-current="true"' : ''} hreflang="de" lang="de" title="${esc(a.langDe)}">DE</a><i aria-hidden="true">|</i><a href="${u('en', page)}" ${de ? '' : 'aria-current="true"'} hreflang="en" lang="en" title="${esc(a.langEn)}">EN</a>
      </div>
      <a class="btn btn--sm nav-cta" href="${CAL_LINK}" target="_blank" rel="noopener">${esc(nav.cta)}</a>
      <button class="burger" id="burger" aria-expanded="false" aria-controls="nav-links" aria-label="${esc(nav.menu)}"><span></span><span></span></button>
    </div>
  </div>
</header>

<main id="main">
${o.body}
</main>

<footer class="footer">
  <div class="wrap footer-grid">
    <div>
      <a class="logo logo--light" href="${home}">Socials <span>by</span> Lorena</a>
      <p class="footer-tag">${esc(f.tagline)}</p>
    </div>
    <div>
      <p class="sub sub--light">${esc(f.navTitle)}</p>
      <ul>${footLinks}</ul>
    </div>
    <div>
      <p class="sub sub--light">${esc(f.contactTitle)}</p>
      <ul>
        <li><a href="mailto:lb@socialsbylorena.com">lb@socialsbylorena.com</a></li>
        <li><a href="${PHONE_HREF}">${PHONE_TXT}</a></li>
        <li><a href="https://www.instagram.com/socialsbylorena/" target="_blank" rel="noopener">Instagram</a></li>
        <li><a href="https://www.linkedin.com/in/lorena-bindszus/" target="_blank" rel="noopener">LinkedIn Lorena</a></li>
        <li><a href="https://www.linkedin.com/in/christian-mattukat/" target="_blank" rel="noopener">LinkedIn Christian</a></li>
      </ul>
    </div>
  </div>
  <div class="wrap footer-bottom">
    <p>© ${new Date().getFullYear()} Socials by Lorena. ${esc(f.rights)}${f.legalNote ? ' ' + esc(f.legalNote) : ''}</p>
    <p><a class="link" href="${u(lang, 'impressum')}">${esc(f.imprint)}</a><a class="link" href="${u(lang, 'datenschutz')}">${esc(f.privacy)}</a><button class="link" id="consent-reset">${esc(c.consent.settings)}</button></p>
  </div>
</footer>

<button id="scrolltop" class="scrolltop" aria-label="${esc(f.top)}">${svg('up')}</button>

<script src="/assets/js/main.js?v=${BUILD_ID}" defer></script>
<div class="consent-banner" id="consent" role="dialog" aria-live="polite" hidden>
  <p>${esc(c.consent.text)} <a class="link" href="${u(lang, 'datenschutz')}">${esc(f.privacy)}</a></p>
  <div class="consent-actions"><button type="button" class="btn btn--sm" id="consent-yes">${esc(c.consent.accept)}</button><button type="button" class="btn btn--sm" id="consent-no">${esc(c.consent.decline)}</button></div>
</div>
</body>
</html>
`;
}

/* ───────── Seiten zusammensetzen ───────── */

function renderPage(c, lang, page) {
  const a = c.a11y;
  if (page === 'home') {
    return layout(c, lang, page, {
      title: c.meta.title, description: c.meta.description, ogImage: (c.hero.images || [])[0],
      body: [heroSec(c.hero, a), branchenSec(c.branchen, lang), referenzenSec(c.referenzen, lang), aboutSec(c.about), leistungenSec(c.leistungen, a), ablaufSec(c.ablauf, a), fitSec(c.fit), stimmenSec(c.stimmen, a), kontaktSec(c.kontakt, lang, page)].join('\n')
    });
  }
  if (page === 'reise' || page === 'immobilien') {
    const b = c[page];
    return layout(c, lang, page, {
      title: b.meta.title, description: b.meta.description, ogImage: (b.hero.images || [])[0],
      body: [heroSec(b.hero, a), problemSec(b.problem), loesungSec(b.loesung), ablaufSec(c.ablauf, a), kontaktSec(c.kontakt, lang, page)].join('\n')
    });
  }
  const isImp = page === 'impressum';
  const title = isImp ? c.legal.imprint : c.legal.privacy;
  return layout(c, lang, page, {
    plain: true, title: `${title} | Socials by Lorena`, description: title + ' – Socials by Lorena',
    body: legalSec(title, read(isImp ? 'partials/legal-imp.html' : 'partials/legal-dsg.html'), c, lang)
  });
}

function copyDir(src, dest) {
  if (!fs.existsSync(src)) return;
  fs.mkdirSync(dest, { recursive: true });
  for (const e of fs.readdirSync(src, { withFileTypes: true })) {
    const s = path.join(src, e.name), d = path.join(dest, e.name);
    e.isDirectory() ? copyDir(s, d) : fs.copyFileSync(s, d);
  }
}

fs.rmSync(DIST, { recursive: true, force: true });
const content = { de: JSON.parse(read('content.de.json')), en: JSON.parse(read('content.en.json')) };
let count = 0;
for (const lang of ['de', 'en']) {
  for (const page of PAGES) {
    const dir = path.join(DIST, u(lang, page));
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(path.join(dir, 'index.html'), renderPage(content[lang], lang, page));
    count++;
  }
}
['assets', 'images', 'admin'].forEach((d) => copyDir(path.join(ROOT, d), path.join(DIST, d)));
if (fs.existsSync(path.join(ROOT, 'googlec5e3e08d9972386b.html'))) fs.copyFileSync(path.join(ROOT, 'googlec5e3e08d9972386b.html'), path.join(DIST, 'googlec5e3e08d9972386b.html'));
fs.writeFileSync(path.join(DIST, 'robots.txt'), `User-agent: *\nAllow: /\nDisallow: /admin/\nSitemap: ${SITE}/sitemap.xml\n`);
const sm = [];
for (const lang of ['de', 'en']) for (const page of PAGES) {
  sm.push(`  <url><loc>${SITE}${u(lang, page)}</loc><xhtml:link rel="alternate" hreflang="de" href="${SITE}${u('de', page)}"/><xhtml:link rel="alternate" hreflang="en" href="${SITE}${u('en', page)}"/></url>`);
}
fs.writeFileSync(path.join(DIST, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${sm.join('\n')}\n</urlset>\n`);
console.log(`Build ok -> dist/ (${count} Seiten: ${PAGES.length} DE + ${PAGES.length} EN)`);
