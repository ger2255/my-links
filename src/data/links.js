// נתוני דמה (mock data) — הקישורים כאן קבועים בקוד לצורך פיתוח בלבד.
// באפליקציה אמיתית getLinks() תביא את הקישורים משרת, והשרת יקרא אותם ממסד נתונים.
// שאר הקוד קורא קישורים רק דרך getLinks(), כך שאפשר להחליף את המימוש בלי לשנות דבר אחר.
//
// Mock data. In a real application getLinks() will fetch the links from a server
// that reads them from a database.

export const mockLinks = [
  {
    title: 'MDN Web Docs',
    url: 'https://developer.mozilla.org/he/',
    category: 'לימוד',
    description: 'התיעוד המקיף ביותר ל-HTML, ל-CSS ול-JavaScript.',
  },
  {
    title: 'javascript.info',
    url: 'https://javascript.info/',
    category: 'לימוד',
    description: 'מדריך JavaScript מודרני, מהיסודות ועד נושאים מתקדמים.',
  },
  {
    title: 'web.dev',
    url: 'https://web.dev/learn',
    category: 'לימוד',
    description: 'קורסים חינמיים על ביצועים, נגישות ועיצוב רספונסיבי.',
  },
  {
    title: 'GitHub',
    url: 'https://github.com/',
    category: 'כלים',
    description: 'אחסון קוד, ניהול גרסאות ופרסום אתרים עם GitHub Pages.',
  },
  {
    title: 'Can I use',
    url: 'https://caniuse.com/',
    category: 'כלים',
    description: 'בדיקה אילו תכונות של הדפדפן נתמכות בכל גרסה.',
  },
  {
    title: 'Visual Studio Code',
    url: 'https://code.visualstudio.com/',
    category: 'כלים',
    description: 'עורך קוד חינמי עם הרחבות לכל שפה.',
  },
  {
    title: 'Stack Overflow',
    url: 'https://stackoverflow.com/',
    category: 'קהילה',
    description: 'שאלות ותשובות של מפתחים מכל העולם.',
  },
  {
    title: 'dev.to',
    url: 'https://dev.to/',
    category: 'קהילה',
    description: 'מאמרים ודיונים שכותבים מפתחים בקהילה.',
  },
  {
    title: 'r/webdev',
    url: 'https://www.reddit.com/r/webdev/',
    category: 'קהילה',
    description: 'קהילת Reddit לפיתוח אתרים: שאלות, חדשות ופרויקטים.',
  },
  {
    title: 'הבלוג שלי',
    url: 'https://example.com/blog/a-very-long-path-segment-that-should-wrap-nicely-on-small-screens',
    category: 'אישי',
    description: 'מה שאני כותב על הדרך ללמוד פיתוח אתרים.',
  },
  {
    title: 'תיק עבודות',
    url: 'https://example.com/portfolio',
    category: 'אישי',
    description: 'פרויקטים שבניתי במהלך הקורס.',
  },
  {
    title: 'רשימת קריאה',
    url: 'https://example.com/reading-list',
    category: 'אישי',
    description: 'ספרים ומאמרים שאני רוצה לקרוא.',
  },
];

export async function getLinks() {
  return mockLinks.map((link) => ({ ...link }));
}
