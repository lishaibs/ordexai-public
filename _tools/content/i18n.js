// Interface strings for the content pages, per language. Used by _tools/build-content.js and _templates/.
// Page text lives in _content/ (Hebrew), _content/en/ and _content/es/. Spanish: Rioplatense voseo, no country names.
'use strict';

const MONTHS = {
  he: ['ינואר', 'פברואר', 'מרץ', 'אפריל', 'מאי', 'יוני', 'יולי', 'אוגוסט', 'ספטמבר', 'אוקטובר', 'נובמבר', 'דצמבר'],
  en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
  es: ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'],
};
const month = (lang, iso) => { const [y, m] = iso.split('-').map(Number); return MONTHS[lang][m - 1] + ' ' + y; };

const HEEBO = 'https://fonts.googleapis.com/css2?family=Heebo:wght@400;500;700;800&display=swap';
const LATIN = 'https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@700;800&family=Heebo:wght@400;500;700;800&display=swap';

module.exports = {
  he: {
    a11yUi: { region: 'נגישות', menu: 'תפריט נגישות', panel: 'הגדרות נגישות', size: 'גודל טקסט', dec: 'הקטנת טקסט', reset: 'איפוס גודל הטקסט', inc: 'הגדלת טקסט', contrast: 'ניגודיות גבוהה', motion: 'עצירת אנימציות', links: 'הדגשת קישורים', statement: 'הצהרת נגישות', resetAll: 'איפוס הגדרות' },
    lang: 'he', dir: 'rtl', ogLocale: 'he_IL', langName: 'עברית', fontHref: HEEBO,
    ogImage: '/assets/og-image.jpg', ogImageAlt: 'OrdexAI — ההזמנות שלכם. בוואטסאפ. בלי אפליקציה.',
    home: '/', homeName: 'דף הבית', skip: 'דלג לתוכן הראשי', logoAria: 'OrdexAI, לדף הבית',
    navAria: 'ניווט ראשי', footAria: 'ניווט תחתון', langsAria: 'שפה', crumbsAria: 'פירורי לחם',
    areas: {
      solutions: { name: 'פתרונות', url: '/solutions/' },
      integrations: { name: 'חיבור למערכות', url: '/integrations/' },
      guides: { name: 'מרכז ידע', url: '/guides/' },
    },
    waLong: 'דברו איתנו בוואטסאפ', waShort: 'וואטסאפ',
    privacy: { name: 'מדיניות פרטיות', url: '/privacy-policy.html' },
    a11y: { name: 'הצהרת נגישות', url: '/accessibility.html' },
    legal: 'כל הזכויות שמורות. OrdexAI מופעל על ידי לישי שמעון בן שושן.',
    trademarks: 'שמות המערכות המוזכרים בעמוד הם סימני מסחר של בעליהם. OrdexAI אינה מוצר של בעלי המערכות ואינה קשורה אליהם.',
    kind: { audience: 'פתרון לפי סוג עסק', capability: 'יכולת', integration: 'חיבור למערכת' },
    readingSolution: 'קריאה נוספת', readingArticle: 'להמשך קריאה',
    cta: 'לשיחת הדגמה בוואטסאפ', leaveDetails: 'השאירו פרטים',
    contactTitle: 'רוצים לראות את זה על ההזמנות שלכם?',
    contactText: 'שיחה קצרה בוואטסאפ, ונראה לכם איך הזמנה עוברת מהודעה להזמנה מסודרת.',
    or: 'או', formSubject: 'פנייה מאתר OrdexAI: ', formIntro: 'לא נוח לדבר עכשיו? השאירו פרטים ונחזור אליכם.',
    fName: 'שם מלא', fBusiness: 'שם העסק', fPhone: 'טלפון/וואטסאפ', phonePlaceholder: '050-000-0000', country: null,
    consentValue: 'אישר/ה את מדיניות הפרטיות',
    consentHtml: '<span>קראתי ואני מסכים/ה ל<a href="/privacy-policy.html" target="_blank" rel="noopener noreferrer">מדיניות הפרטיות</a> <span class="req">*</span></span>',
    submit: 'דברו איתי',
    privacyNote: 'הפרטים ישמשו רק כדי לחזור אליכם, ולא יועברו לצד שלישי לצורכי שיווק. פרטים נוספים ב<a href="/privacy-policy.html" target="_blank" rel="noopener noreferrer">מדיניות הפרטיות</a>.',
    legalNote: '',
    authorityTitle: 'מי שבנה את זה מכיר את המחסן', authorityBtn: 'לשיחת ייעוץ בוואטסאפ',
    authorAria: 'על הכותב', linkedin: 'לפרופיל בלינקדאין',
    tocAria: 'תוכן המאמר', tocTitle: 'במאמר',
    byline: (name, li, pub, upd, min) => `מאת <strong>${name}</strong>${li ? ` (${li})` : ''} · פורסם ב${month('he', pub)}${upd !== pub ? ` · עודכן ב${month('he', upd)}` : ''} · קריאה של כ-${min} דקות`,
    author: {
      name: 'לישי בן שושן', role: 'יועץ לוגיסטיקה ומערכות SAP',
      bio: 'לישי בן שושן מגיע מעולם הייעוץ הלוגיסטי ומערכות SAP, עם ניסיון בלוגיסטיקה ובהפצה בחברות הגדולות במשק. היום הוא מוביל את OrdexAI, שהופכת הזמנות מוואטסאפ להזמנות מסודרות במערכת.',
    },
    status: {
      live: { label: 'פעיל', text: sys => `ההזמנה נקלטת ישירות ב-${sys}` },
      onboarding: { label: 'בהקמה', text: sys => `מחברים את ${sys} כחלק מתהליך ההקמה` },
      file: { label: 'ייצוא קובץ', text: sys => `הפקת קובץ מוכן לקליטה ב-${sys}` },
    },
    // Phrases that present direct ingestion as an existing capability. Allowed only on a "live" integration page (D1).
    directIngestion: /נקלט(?:ת|ות|ים)?\s+(?:ישירות|ישר)|(?:ישירות|ישר)\s+(?:ל|ב)(?:מערכת|-?ERP|-?SAP|-?Priority|פריוריטי)/,
    example: {
      figure: 'דוגמה: מהודעת וואטסאפ להזמנה מאושרת', customer: 'לקוח', voice: 'הקלטה:', photo: 'תמונה:',
      step: 'מה OrdexAI זיהתה', table: 'השורות שזוהו בהזמנה', cols: ['מה נכתב', 'פריט בקטלוג', 'מק״ט', 'כמות'],
    },
  },

  en: {
    a11yUi: { region: 'Accessibility', menu: 'Accessibility menu', panel: 'Accessibility settings', size: 'Text size', dec: 'Smaller text', reset: 'Reset text size', inc: 'Larger text', contrast: 'High contrast', motion: 'Stop animations', links: 'Highlight links', statement: 'Accessibility statement', resetAll: 'Reset settings' },
    lang: 'en', dir: 'ltr', ogLocale: 'en_US', langName: 'English', fontHref: LATIN,
    ogImage: '/assets/og-image-en.jpg', ogImageAlt: 'OrdexAI — Your orders. On WhatsApp. No app.',
    home: '/en/', homeName: 'Home', skip: 'Skip to main content', logoAria: 'OrdexAI, home page',
    navAria: 'Main navigation', footAria: 'Footer navigation', langsAria: 'Language', crumbsAria: 'Breadcrumb',
    areas: {
      solutions: { name: 'Solutions', url: '/en/solutions/' },
      integrations: { name: 'Integrations', url: '/en/integrations/' },
      guides: { name: 'Resources', url: '/en/guides/' },
    },
    waLong: 'Chat with us on WhatsApp', waShort: 'WhatsApp',
    privacy: { name: 'Privacy Policy', url: '/privacy-policy.html?lang=en' },
    a11y: { name: 'Accessibility', url: '/accessibility.html#en' },
    legal: 'All rights reserved. OrdexAI is operated by Lishai Shimon Ben Shoshan.',
    trademarks: 'System names mentioned on this page are trademarks of their respective owners. OrdexAI is not a product of, or affiliated with, those owners.',
    kind: { audience: 'By business type', capability: 'Capability', integration: 'Integration' },
    readingSolution: 'Further reading', readingArticle: 'Keep reading',
    cta: 'Book a WhatsApp demo', leaveDetails: 'Leave your details',
    contactTitle: 'Want to see it on your own orders?',
    contactText: 'A short WhatsApp chat, and we’ll show you how a message becomes a clean, structured order.',
    or: 'or', formSubject: 'OrdexAI website inquiry (English): ', formIntro: 'Can’t talk right now? Leave your details and we’ll get back to you.',
    fName: 'Full name', fBusiness: 'Business name', fPhone: 'Phone / WhatsApp', phonePlaceholder: '+1 555 010 2030',
    country: { label: 'Country', placeholder: 'e.g. United States' },
    consentValue: 'Agreed to the privacy policy',
    consentHtml: '<span>I have read and agree to the <a href="/privacy-policy.html?lang=en" target="_blank" rel="noopener noreferrer">Privacy Policy</a> <span class="req">*</span></span>',
    submit: 'Talk to me',
    privacyNote: 'Your details are used only to get back to you and are never shared with third parties for marketing. More in our <a href="/privacy-policy.html?lang=en" target="_blank" rel="noopener noreferrer">Privacy Policy</a>.',
    legalNote: '',
    authorityTitle: 'Built by someone who knows the warehouse', authorityBtn: 'Book a consultation on WhatsApp',
    authorAria: 'About the author', linkedin: 'LinkedIn profile',
    tocAria: 'Article contents', tocTitle: 'In this article',
    byline: (name, li, pub, upd, min) => `By <strong>${name}</strong>${li ? ` (${li})` : ''} · Published ${month('en', pub)}${upd !== pub ? ` · Updated ${month('en', upd)}` : ''} · ${min} min read`,
    author: {
      name: 'Lishai Ben Shoshan', role: 'Logistics and SAP systems consultant',
      bio: 'Lishai Ben Shoshan comes from logistics consulting and SAP systems, with hands-on experience in logistics and distribution at large companies. Today he leads OrdexAI, which turns WhatsApp messages into structured orders.',
    },
    status: {
      live: { label: 'Live', text: sys => `Orders are entered directly in ${sys}` },
      onboarding: { label: 'In setup', text: sys => `We connect ${sys} as part of setup` },
      file: { label: 'File export', text: sys => `A file ready to import into ${sys}` },
    },
    directIngestion: /\b(?:straight|directly)\s+in(?:to)?\s+(?:your\s+|the\s+|their\s+)?(?:own\s+)?(?:ERP|system|SAP|NetSuite|Dynamics|Sage|Acumatica)\b|\b(?:entered|imported|posted|created)\s+(?:directly|automatically)\s+in(?:to)?\s+(?:your|the)\s+(?:ERP|system)/i,
    example: {
      figure: 'Example: from a WhatsApp message to an approved order', customer: 'Customer', voice: 'Voice note:', photo: 'Photo:',
      step: 'What OrdexAI recognized', table: 'Lines recognized in the order', cols: ['Written', 'Catalog item', 'SKU', 'Qty'],
    },
  },

  es: {
    a11yUi: { region: 'Accesibilidad', menu: 'Menú de accesibilidad', panel: 'Opciones de accesibilidad', size: 'Tamaño del texto', dec: 'Achicar el texto', reset: 'Tamaño original del texto', inc: 'Agrandar el texto', contrast: 'Alto contraste', motion: 'Detener animaciones', links: 'Resaltar enlaces', statement: 'Declaración de accesibilidad', resetAll: 'Restablecer' },
    lang: 'es', dir: 'ltr', ogLocale: 'es_LA', langName: 'Español', fontHref: LATIN,
    ogImage: '/assets/og-image-es.jpg', ogImageAlt: 'OrdexAI — Tus pedidos. Por WhatsApp. Sin apps.',
    home: '/es/', homeName: 'Inicio', skip: 'Saltar al contenido principal', logoAria: 'OrdexAI, página de inicio',
    navAria: 'Navegación principal', footAria: 'Navegación inferior', langsAria: 'Idioma', crumbsAria: 'Ruta de navegación',
    areas: {
      solutions: { name: 'Soluciones', url: '/es/soluciones/' },
      integrations: { name: 'Integraciones', url: '/es/integraciones/' },
      guides: { name: 'Guías', url: '/es/guias/' },
    },
    waLong: 'Escribinos por WhatsApp', waShort: 'WhatsApp',
    privacy: { name: 'Política de privacidad', url: '/es/privacidad.html' },
    a11y: { name: 'Accesibilidad', url: '/es/accesibilidad.html' },
    legal: 'Todos los derechos reservados. OrdexAI es operado por Lishai Shimon Ben Shoshan.',
    trademarks: 'Los nombres de sistemas mencionados en esta página son marcas registradas de sus titulares. OrdexAI no es un producto de esos titulares ni está vinculada a ellos.',
    kind: { audience: 'Según tu negocio', capability: 'Funcionalidad', integration: 'Integración' },
    readingSolution: 'Para seguir leyendo', readingArticle: 'Seguí leyendo',
    cta: 'Pedí una demo por WhatsApp', leaveDetails: 'Dejanos tus datos',
    contactTitle: '¿Querés verlo con tus propios pedidos?',
    contactText: 'Una charla corta por WhatsApp y te mostramos cómo un mensaje se convierte en un pedido ordenado.',
    or: 'o', formSubject: 'Contacto desde el sitio de OrdexAI (español): ', formIntro: '¿Ahora no podés hablar? Dejanos tus datos y te contactamos.',
    fName: 'Nombre y apellido', fBusiness: 'Empresa', fPhone: 'WhatsApp o teléfono', phonePlaceholder: '+54 9 11 2345-6789',
    country: { label: 'País', placeholder: 'Argentina' },
    consentValue: 'Aceptó la política de privacidad y la transferencia internacional de sus datos',
    consentHtml: '<span>Leí y acepto la <a href="/es/privacidad.html" target="_blank" rel="noopener noreferrer">política de privacidad</a>, incluida la transferencia internacional de mis datos que allí se describe <span class="req">*</span></span>',
    submit: 'Quiero que me contacten',
    privacyNote: 'Usamos tus datos solo para responderte. No los vendemos ni los cedemos a terceros con fines de marketing. Más información en la <a href="/es/privacidad.html" target="_blank" rel="noopener noreferrer">política de privacidad</a>.',
    // Argentina, Ley 25.326 + DNPDP Disposición 10/2008: visible where data is collected (same text as es/index.html).
    legalNote: '<p class="cp-privacy">El titular de los datos personales tiene la facultad de ejercer el derecho de acceso a los mismos en forma gratuita a intervalos no inferiores a seis meses, salvo que se acredite un interés legítimo al efecto, conforme lo establecido en el artículo 14, inciso 3 de la Ley N° 25.326. La AGENCIA DE ACCESO A LA INFORMACIÓN PÚBLICA, en su carácter de Órgano de Control de la Ley N° 25.326, tiene la atribución de atender las denuncias y reclamos que interpongan quienes resulten afectados en sus derechos por incumplimiento de las normas vigentes en materia de protección de datos personales.</p>',
    authorityTitle: 'Lo armó alguien que conoce el depósito por dentro', authorityBtn: 'Pedí una consulta por WhatsApp',
    authorAria: 'Sobre el autor', linkedin: 'Perfil de LinkedIn',
    tocAria: 'Contenido del artículo', tocTitle: 'En este artículo',
    byline: (name, li, pub, upd, min) => `Por <strong>${name}</strong>${li ? ` (${li})` : ''} · Publicado en ${month('es', pub)}${upd !== pub ? ` · Actualizado en ${month('es', upd)}` : ''} · Lectura de ${min} minutos`,
    author: {
      name: 'Lishai Ben Shoshan', role: 'Consultor en logística y sistemas SAP',
      bio: 'Lishai Ben Shoshan viene de la consultoría en logística y sistemas SAP, con experiencia práctica en logística y distribución en grandes empresas. Hoy lidera OrdexAI, que convierte los mensajes de WhatsApp en pedidos ordenados.',
    },
    status: {
      live: { label: 'Activa', text: sys => `El pedido se carga directo en ${sys}` },
      onboarding: { label: 'En puesta en marcha', text: sys => `Conectamos ${sys} como parte de la puesta en marcha` },
      file: { label: 'Exportación de archivo', text: sys => `Un archivo listo para importar en ${sys}` },
    },
    directIngestion: /(?:directo|directamente)\s+(?:en|a|al)\s+(?:tu\s+|el\s+|su\s+)?(?:propio\s+)?(?:sistema|ERP|SAP|Tango|Bejerman|Odoo|Memory)\b|(?:se\s+)?carga(?:n|do|da)?\s+(?:solo|sol[oa]s?|automáticamente)\s+en\s+(?:tu|el)\s+(?:sistema|ERP)/i,
    example: {
      figure: 'Ejemplo: de un mensaje de WhatsApp a un pedido aprobado', customer: 'Cliente', voice: 'Audio:', photo: 'Foto:',
      step: 'Lo que reconoció OrdexAI', table: 'Líneas reconocidas en el pedido', cols: ['Lo que escribió', 'Producto del catálogo', 'Código', 'Cantidad'],
    },
  },
};
