// Site-wide settings for the content pages built by _tools/build-content.js.
// Public repo: only values that are already public on the site belong here.
'use strict';

module.exports = {
  site: 'https://www.ordexai.com',
  waNumber: '972556654664',
  email: 'info@ordexai.com',

  // D5: professional articles are published under the author's name, with a link to the LinkedIn profile.
  // linkedin is also used as Article.author.sameAs. The build warns while it is empty.
  author: {
    name: 'לישי בן שושן',
    role: 'יועץ לוגיסטיקה ומערכות SAP',
    bio: 'לישי בן שושן מגיע מעולם הייעוץ הלוגיסטי ומערכות SAP, עם ניסיון בלוגיסטיקה ובהפצה בחברות הגדולות במשק. היום הוא מוביל את OrdexAI, שהופכת הזמנות מוואטסאפ להזמנות מסודרות במערכת.',
    linkedin: '',
  },

  // Hand-written article pages that are part of the knowledge center (/guides/) but not built from Markdown.
  // Their links are read from the HTML, so they count for "further reading" and the orphan check.
  externalArticles: [
    {
      url: '/whatsapp-orders-guide.html',
      file: 'whatsapp-orders-guide.html',
      title: 'איך מפסיקים להקליד הזמנות מוואטסאפ: 3 דרכים למפיצים',
      description: 'קטלוג בלינק, הקטלוג של WhatsApp Business או AI שקורא את ההודעות: מה כל דרך דורשת מהלקוחות, ומתי כל אחת מתאימה.',
      published: '2026-10-11',
      kicker: 'מדריך',
      area: 'guides',
      whatsapp_text: 'היי, קראתי את המדריך באתר ואשמח לשמוע על OrdexAI 👋',
    },
  ],

  // Wording per integration status (D1). "live" only after an order was created at a real customer.
  status: {
    live: { label: 'פעיל', text: sys => `ההזמנה נקלטת ישירות ב-${sys}` },
    onboarding: { label: 'בהקמה', text: sys => `מחברים את ${sys} כחלק מתהליך ההקמה` },
    file: { label: 'ייצוא קובץ', text: sys => `הפקת קובץ מוכן לקליטה ב-${sys}` },
  },
  // Phrases that present direct ingestion as an existing capability. Allowed only on a "live" integration page.
  directIngestion: /נקלט(?:ת|ות|ים)?\s+(?:ישירות|ישר)|(?:ישירות|ישר)\s+(?:ל|ב)(?:מערכת|-?ERP|-?SAP|-?Priority|פריוריטי)/,
};
