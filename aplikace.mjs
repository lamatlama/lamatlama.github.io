// Seznam aplikací a údaje o vývojáři. Po úpravě spusť `node build.mjs`
// a hotové stránky nahraj na GitHub (viz README.md).
//
// Novou aplikaci přidáš zkopírováním bloku Terky Spider a úpravou hodnot.
// Pole, která aplikace nepotřebuje, vynech – příslušný odstavec se nevypíše.

export const DEVELOPER = {
  name: 'Tereza Vitásková',
  email: 't.salajkova@gmail.com',
};

export const APPS = [
  {
    // adresa stránek: https://lamatlama.github.io/<id>/ a …/<id>/privacy/
    id: 'terky-spider',
    name: 'Terky Spider',
    effective: '2026-11-12', // od kdy zásady platí (při změně zásad posuň)
    description: {
      cs: 'Pavoukový pasiáns (Spider Solitaire) s tvou vlastní fotkou na kartách.',
      en: 'Spider Solitaire with your own photo on the cards.',
    },

    // Sbírá aplikace nějaké údaje (účty, analytika, reklamy, odesílání na server…)?
    // Prázdné pole = „nesbíráme žádné údaje“. Jinak vypiš, co a proč.
    collected: { cs: [], en: [] },

    // Co zůstává jen v telefonu
    onDevice: {
      cs: [
        'rozehraná hra, statistiky a nastavení (obtížnost, jazyk)',
        'fotka, kterou si sám/sama vybereš jako vzhled karet – zmenšená kopie zůstává jen v telefonu',
        'počet odehraných her zdarma a informace, zda je hra odemčená',
      ],
      en: [
        'your game in progress, statistics and settings (difficulty, language)',
        'the photo you choose for your card design – a resized copy stays on your phone only',
        'the number of free games played and whether the game has been unlocked',
      ],
    },

    // Oprávnění, která aplikace používá, a proč
    permissions: {
      cs: [
        'Fotky – výběr fotky se otevře jen tehdy, když o to požádáš (Vzhled karet → Vybrat fotku). Aplikace vidí jen vybranou fotku a nikam ji neodesílá.',
      ],
      en: [
        'Photos – the photo picker opens only when you ask for it (Card style → Choose photo). The app only sees the photo you pick and never uploads it.',
      ],
    },

    // Sdílení obsahu přes systémovou nabídku telefonu (vynech, pokud aplikace nesdílí)
    sharing: {
      cs: '„Poslat kamarádovi“ otevře systémové sdílení telefonu a soubor s kartami pošleš sám/sama přes aplikaci, kterou si vybereš (např. Zprávy, WhatsApp, e-mail).',
      en: '“Send to a friend” opens your phone’s share sheet; you send the card file yourself through an app of your choice (e.g. Messages, WhatsApp, e-mail).',
    },

    purchases: true, // nákupy v aplikaci přes App Store / Google Play
    children: true, // vhodné pro všechny věkové skupiny

    // Odkazy do obchodů – doplň po vydání
    appStore: 'https://apps.apple.com/app/id6838015892',
    googlePlay: '',
  },
];
