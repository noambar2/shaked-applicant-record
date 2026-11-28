import { reactive } from 'vue'

export interface InfoField {
  label: string
  value?: string
  /** Column-header style: bold label. */
  strong?: boolean
  /** Tooltip shown next to the label. */
  info?: string
  /** Muted text shown after the value, e.g. "(2 ציון קודם)". */
  note?: string
  icon?: 'error' | 'warning'
  /** Renders the value as a red status pill. */
  pill?: string
}

export interface Opinion {
  title: string
  text: string
}

export interface Flag {
  label: string
  done: boolean
}

export const updatedAt = '12.08.2026'
const asOf = 'נכון לתאריך 24.07.2026'

/* נתוני רישום, ציוני סף, סימונים בתיק */
export const firstOrderColumns: InfoField[][] = [
  [
    { label: 'ראיון קבלה', value: '-', strong: true },
    { label: 'ועדת חוג', value: '-' },
    { label: 'ועדת חריגים', value: '-' },
  ],
  [
    { label: 'בגרות', value: '104', strong: true },
    { label: 'בגרות משוקללת', value: '-' },
    { label: 'בגרות מתוקנת', value: '-' },
  ],
  [
    { label: 'עברית', value: '8', strong: true, info: asOf },
    { label: 'הבעה בכתב', value: '5' },
    { label: 'הבנת הנקרא', value: '-' },
  ],
  [
    { label: 'שנות לימוד', value: '12', strong: true },
    { label: 'מכינה', value: '-' },
  ],
  [
    { label: 'אנגלית', value: '134', info: asOf },
    { label: 'פטור', value: '0' },
  ],
]

export const placementRows: InfoField[][] = [
  [
    { label: 'מלגה', value: '-' },
    { label: 'מדד פריפריה', value: '00', info: asOf },
    { label: 'דירוג בחוג', value: '90' },
    { label: 'התאמה למצטיינים', value: '00', info: asOf },
    { label: 'משך תואר', value: '36 חודשים' },
  ],
  [
    { label: 'סכם', value: '148' },
    { label: 'מדד כמותי', value: '2' },
    { label: 'סוציואקונומי', value: '6' },
  ],
]

export const enrolmentOpinions: Opinion[] = [
  {
    title: 'חוו״ד מראיין/ת',
    text: 'המועמד הגיע בזמן לראיון הקבלה, היה מוכן היטב והתנהל באופן מכבד מול הצוות. הביע רצון ברור ללמוד מדעי המחשב ומוטיבציה גבוהה לתוכנית המצטיינים. ציין כי מתנדב בעמותה לקידום נוער בשנתיים האחרונות. לא עלו קשיים מיוחדים במהלך הראיון, ממליץ על קבלה ועל המשך בדיקה לתוכנית המצטיינים.',
  },
  {
    title: 'חוו״ד בוחנ/ת מבחן התאמה',
    text: 'הנבחן הפגין יכולת ריכוז טובה לאורך כל המבחנים והבנה מהירה של ההוראות. ביצועים גבוהים במטלות חשיבה כמותית ובינוניים במטלות מילוליות. לא נצפו סימני חרדת בחינה. מומלץ לשקול קבלה לחוגים טכנולוגיים.',
  },
  {
    title: 'חוו״ד ועדת חוג',
    text: 'מתאים ללימודים בהיקף מלא. מתאר הסתגלות טובה למסגרות חדשות ועמידה בעומס במהלך הלימודים בתיכון ועבודה במשרה חלקית. אין מניעה לקבלה לתוכנית תובענית, מומלץ ליווי של יועץ אקדמי בסמסטר הראשון.',
  },
  {
    title: 'חוו״ד רכז/ת מצטיינים',
    text: 'מוטיבציה גבוהה ללימודים מאתגרים, הישגים טובים במתמטיקה. מומלץ להזמין ליום היכרות ולראיון לתוכנית המצטיינים.',
  },
]

/* מבחן התאמה */
export const assessmentGeneral: InfoField[] = [
  { label: 'תאריך הזמנה', value: '12.07.2026' },
  { label: 'סטטוס מועמד', pill: 'לא סיים תהליכים' },
  { label: 'סטטוס שאלון התאמה', value: '90' },
  { label: 'סטטוס הזמנה', value: '-' },
  { label: 'תפיסה מרחבית', value: '6' },
  { label: 'מס׳ מופעי ציונים', value: '0' },
]

export const assessmentZoomScores: InfoField[] = [
  { label: 'הצגה בעל פה', value: '5', note: '(4 ציון קודם)' },
  { label: 'יחסי אנוש', value: '1' },
  { label: 'מנהיגות', value: '2' },
  { label: 'עמידה בזמנים', value: '6' },
  { label: 'בגרות ובשלות', value: '5', note: '(2 ציון קודם)' },
  { label: 'השקעה והתמדה', note: 'השלמה', icon: 'error' },
  { label: 'עבודת צוות', value: '5' },
]

export const assessmentComputerScores: InfoField[] = [
  { label: 'עיבוד מידע', value: '4' },
  { label: 'ארגון ותכנון', value: '1', note: 'ערעור', icon: 'warning' },
  { label: 'חשיבה מילולית', value: '2' },
  { label: 'חשיבה כמותית', value: '4' },
  { label: 'קשב מתמשך', value: '5', note: '(3 ציון קודם)' },
]

export const assessmentNotes: Opinion[] = [
  {
    title: 'הערות',
    text: 'המועמד הגיע למבחן ההתאמה אך לא השלים את כל הרכיבים בשל תקלה במערכת הבחינות הממוחשבות. נקבע מועד השלמה לרכיב השקעה והתמדה. הוגש ערעור על ציון ארגון ותכנון, ממתין להחלטת ועדת ערעורים.',
  },
  {
    title: 'הערות פעילות',
    text: 'נשלחה הזמנה להשלמה במייל ובהודעת SMS. יש לוודא הגעה עד סוף החודש.',
  },
]

/* שאלון התאמה */
export const assessmentForm: InfoField[] = [
  { label: 'תאריך הפקה', value: '-' },
  { label: 'שאלת תחומי עניין', value: '-' },
  { label: 'איתור', value: '-' },
  { label: 'קביעה', value: '-' },
  { label: 'תאריך השבה', value: '-' },
]

/* השכלה */
export const educationRows: InfoField[][] = [
  [
    { label: 'תאריך אימות', value: '02.07.2026' },
    { label: 'מסגרת', value: 'תיכון עתידים' },
    { label: 'סוג מסגרת', value: '-' },
    { label: 'אפיון מוסד', value: 'תיכוני' },
    { label: 'ק. מקצוע', value: '00000008' },
    { label: 'ק. מגמה', value: '00000024' },
  ],
  [
    { label: 'מגמה', value: 'מדעי המחשב' },
    { label: 'תעודת בגרות', value: 'מלאה' },
    { label: 'סיום לימודים', value: '30.06.2021' },
  ],
]

/* מלגות */
export const scholarshipRows: InfoField[][] = [
  [
    { label: 'מחזור מלגה', value: '54' },
    { label: 'בקשת מלגה', value: '0.652' },
    { label: 'מסלולים מיוחדים', value: '90' },
    { label: 'יישוב פריפריה', value: '-' },
    { label: 'פסיכומטרי', value: '684' },
  ],
  [
    { label: 'שליחת טופס בקשה', value: '-' },
    { label: 'הרשאה לבדיקת זכאות', value: '-' },
    { label: 'ציון מלגה', value: '12' },
    { label: 'ראיון מלגה', value: '5' },
    { label: 'פסיכומטרי משוקלל', value: '-' },
  ],
]

export const scholarshipFlags = reactive<Flag[]>([
  { label: 'ביצוע מבחן SAT', done: false },
  { label: 'ויתור על מלגה', done: false },
])

/* שיבוצים */
export const positionRows: InfoField[][] = [
  [
    { label: 'חוג ראשי', value: '02.07.2026' },
    { label: 'סמסטר', value: '-' },
    { label: 'מסלולים מיוחדים', value: '90' },
    { label: 'יישוב פריפריה', value: '-' },
    { label: 'פסיכומטרי', value: '684' },
  ],
  [
    { label: 'הודעת פקיעה', value: '27.08.2026' },
    { label: 'סטטוס', value: 'התקבל/שובץ' },
    { label: 'ציון מלגה', value: '12' },
    { label: 'ראיון מלגה', value: '5' },
    { label: 'פסיכומטרי משוקלל', value: '-' },
  ],
]

export const positionFlags = reactive<Flag[]>([
  { label: 'ביצוע מבחן SAT', done: false },
  { label: 'ויתור על מלגה', done: false },
])

/* תוכניות מצטיינים */
export const honoursFields: InfoField[] = [
  { label: 'ממוצע נדרש', value: '-' },
  { label: 'ויתור', value: '-' },
]

export const honoursFlags = reactive<Flag[]>([
  { label: 'תוכנית מצטייני דיקן', done: true },
  { label: 'תוכנית מחקר לתואר ראשון', done: false },
])
