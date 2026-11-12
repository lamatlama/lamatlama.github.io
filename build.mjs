// Vyrobí statický web z aplikace.mjs:
//   index.html                  – seznam aplikací
//   <id>/index.html             – stránka aplikace s kontaktem (Support URL pro App Store)
//   <id>/privacy/index.html     – zásady ochrany soukromí (česky i anglicky)
// Spuštění: node build.mjs
import { mkdir, writeFile } from 'node:fs/promises';
import { DEVELOPER, APPS } from './aplikace.mjs';

const esc = (s) =>
  String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

const T = {
  cs: {
    privacyTitle: 'zásady ochrany soukromí',
    effective: (d) => `Platné od ${d.getDate()}. ${d.getMonth() + 1}. ${d.getFullYear()}`,
    intro: (app) =>
      `Aplikaci ${esc(app.name)} vyvíjí <strong>${esc(DEVELOPER.name)}</strong> (dále „my“). Na soukromí nám záleží.`,
    collectedH: 'Jaké údaje sbíráme',
    collectedNone:
      '<strong>Žádné.</strong> Aplikace neobsahuje reklamy, analytiku ani sledovací nástroje, nevyžaduje registraci a nic neodesílá na naše ani cizí servery.',
    collectedSome: 'Aplikace zpracovává tyto údaje:',
    onDeviceH: 'Co se ukládá jen ve tvém zařízení',
    onDeviceNote: 'Tyto údaje nikdy neopouštějí tvoje zařízení a smažeš je odinstalováním aplikace.',
    permissionsH: 'Oprávnění',
    sharingH: 'Sdílení',
    sharingNote: 'My k odeslanému obsahu nemáme přístup; zpracování se řídí pravidly zvolené aplikace.',
    purchasesH: 'Nákupy v aplikaci',
    purchases:
      'Platbu zpracovává výhradně Apple (App Store) nebo Google (Google Play). Platební údaje nevidíme ani neukládáme. Aplikace se obchodu jen ptá, zda je nákup zaplacený.',
    childrenH: 'Děti',
    children: 'Aplikace je vhodná pro všechny věkové skupiny a od nikoho, ani od dětí, údaje nesbírá.',
    contactH: 'Změny a kontakt',
    contact: 'Případné změny těchto zásad zveřejníme na této stránce. Dotazy posílej na',
    supportH: 'Podpora a kontakt',
    support: 'Máš dotaz, našel/našla jsi chybu nebo nápad na vylepšení? Napiš na',
    privacyLink: 'Zásady ochrany soukromí',
    stores: 'Ke stažení',
    appsTitle: 'Aplikace',
  },
  en: {
    privacyTitle: 'Privacy Policy',
    effective: (d) => `Effective from ${d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}`,
    intro: (app) => `${esc(app.name)} is developed by <strong>${esc(DEVELOPER.name)}</strong> (“we”). We care about your privacy.`,
    collectedH: 'Data we collect',
    collectedNone:
      '<strong>None.</strong> The app contains no ads, analytics or tracking tools, requires no account and sends nothing to our servers or anyone else’s.',
    collectedSome: 'The app processes the following data:',
    onDeviceH: 'What is stored only on your device',
    onDeviceNote: 'This data never leaves your device and is deleted when you uninstall the app.',
    permissionsH: 'Permissions',
    sharingH: 'Sharing',
    sharingNote: 'We have no access to what you send; the chosen app’s own policy applies.',
    purchasesH: 'In-app purchases',
    purchases:
      'Payments are handled exclusively by Apple (App Store) or Google (Google Play). We never see or store payment details. The app only asks the store whether the purchase has been made.',
    childrenH: 'Children',
    children: 'The app is suitable for all ages and collects no data from anyone, including children.',
    contactH: 'Changes and contact',
    contact: 'Any changes to this policy will be published on this page. Questions:',
    supportH: 'Support and contact',
    support: 'Have a question, found a bug or got an idea? Write to',
    privacyLink: 'Privacy Policy',
    stores: 'Download',
    appsTitle: 'Apps',
  },
};

const STYLE = `
  :root { --ink:#1b1b1b; --muted:#5a5a5a; --accent:#17834a; --bg:#f6f7f5; }
  body { margin:0; background:var(--bg); color:var(--ink);
    font:16px/1.6 -apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif; }
  main { max-width:680px; margin:0 auto; padding:32px 20px 64px; }
  h1 { font-size:26px; margin:0 0 4px; line-height:1.25; }
  h2 { font-size:19px; margin:32px 0 8px; color:var(--accent); }
  a { color:var(--accent); }
  .muted { color:var(--muted); font-size:14px; }
  nav a { margin-right:12px; }
  hr { border:0; border-top:1px solid #ddd; margin:40px 0; }
  ul.apps { padding:0; list-style:none; }
  ul.apps li { margin:0 0 16px; }`;

const page = (title, body, lang = 'cs') => `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<style>${STYLE}</style>
</head>
<body><main>
${body}
</main></body>
</html>
`;

const mail = `<a href="mailto:${esc(DEVELOPER.email)}">${esc(DEVELOPER.email)}</a>`;
const list = (items) => `<ul>${items.map((i) => `<li>${esc(i)}</li>`).join('')}</ul>`;

function privacySection(app, lang) {
  const t = T[lang];
  const date = new Date(app.effective + 'T12:00:00');
  const collected = app.collected?.[lang] || [];
  let h = `<section id="${lang}" lang="${lang}">
<h1>${esc(app.name)} – ${t.privacyTitle}</h1>
<p class="muted">${t.effective(date)}</p>
<p>${t.intro(app)}</p>
<h2>${t.collectedH}</h2>
<p>${collected.length ? t.collectedSome : t.collectedNone}</p>
${collected.length ? list(collected) : ''}`;
  if (app.onDevice?.[lang]?.length) h += `<h2>${t.onDeviceH}</h2>${list(app.onDevice[lang])}<p>${t.onDeviceNote}</p>`;
  if (app.permissions?.[lang]?.length) h += `<h2>${t.permissionsH}</h2>${list(app.permissions[lang])}`;
  if (app.sharing?.[lang]) h += `<h2>${t.sharingH}</h2><p>${esc(app.sharing[lang])} ${t.sharingNote}</p>`;
  if (app.purchases) h += `<h2>${t.purchasesH}</h2><p>${t.purchases}</p>`;
  if (app.children && !collected.length) h += `<h2>${t.childrenH}</h2><p>${t.children}</p>`;
  h += `<h2>${t.contactH}</h2><p>${t.contact} ${mail}.</p></section>`;
  return h;
}

function storeLinks(app, lang) {
  const links = [
    app.appStore && `<a href="${esc(app.appStore)}">App Store</a>`,
    app.googlePlay && `<a href="${esc(app.googlePlay)}">Google Play</a>`,
  ].filter(Boolean);
  return links.length ? `<p>${T[lang].stores}: ${links.join(' · ')}</p>` : '';
}

for (const app of APPS) {
  if (!/^[a-z0-9-]+$/.test(app.id)) throw new Error(`Neplatné id aplikace: ${app.id}`);
  await mkdir(`${app.id}/privacy`, { recursive: true });

  await writeFile(
    `${app.id}/privacy/index.html`,
    page(
      `${app.name} – zásady ochrany soukromí / Privacy Policy`,
      `<nav><a href="#cs">Česky</a><a href="#en">English</a></nav>\n${privacySection(app, 'cs')}\n<hr>\n${privacySection(app, 'en')}`
    )
  );

  const appSection = (lang) => {
    const t = T[lang];
    return `<section lang="${lang}">
<h1>${esc(app.name)}</h1>
<p>${esc(app.description[lang])}</p>
${storeLinks(app, lang)}
<h2>${t.supportH}</h2>
<p>${t.support} ${mail}.</p>
<p><a href="privacy/#${lang}">${t.privacyLink}</a></p>
</section>`;
  };
  await writeFile(`${app.id}/index.html`, page(app.name, `${appSection('cs')}\n<hr>\n${appSection('en')}`));
}

await writeFile(
  'index.html',
  page(
    `${DEVELOPER.name} – aplikace`,
    `<h1>${esc(DEVELOPER.name)}</h1>
<p class="muted">${T.cs.appsTitle} / ${T.en.appsTitle}</p>
<ul class="apps">${APPS.map(
      (a) => `<li><a href="${a.id}/"><strong>${esc(a.name)}</strong></a><br>${esc(a.description.cs)}<br><span class="muted">${esc(a.description.en)}</span></li>`
    ).join('')}</ul>
<p class="muted">${mail}</p>`
  )
);
await writeFile('.nojekyll', ''); // GitHub Pages: servírovat soubory tak, jak jsou

console.log(`hotovo: ${APPS.length} aplikac${APPS.length === 1 ? 'e' : 'í'} → index.html, ${APPS.map((a) => a.id + '/').join(', ')}`);
