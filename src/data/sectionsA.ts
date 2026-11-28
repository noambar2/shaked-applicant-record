// Mock data for the accessibility, program preferences, offers and enrolment-status sections.

export interface Field {
  label: string
  value: string
}

export interface FieldGroup {
  title: string
  fields: Field[]
}

export const medical = {
  adjustments: '02',
  general: {
    enteredAt: '24.07.2026',
    fields: [
      { label: 'סטטוס התאמות', value: 'פעיל' },
      { label: 'התאמות קודמות', value: '-' },
      { label: 'בדיקה חוזרת (חודשים)', value: '12' },
      { label: 'ליווי דיקנאט', value: '-' },
      { label: 'אושר ע״י', value: 'המרכז לנגישות ולקידום שוויון' },
      { label: 'קודי התאמה', value: 'נג-12, נג-31, בח-04, בח-09, לי-02' },
    ] as Field[],
  },
  groups: [
    {
      title: 'התאמות בבחינות',
      fields: [
        { label: 'הארכת זמן', value: '25%' },
        { label: 'הפסקות', value: '10 דק׳ לשעה' },
        { label: 'חדר נפרד', value: 'לא' },
      ],
    },
    {
      title: 'תמיכה בלמידה',
      fields: [
        { label: 'הקלטת הרצאות', value: 'כן' },
        { label: 'חונך לימודי', value: 'לא' },
      ],
    },
    {
      title: 'נסיבות מיוחדות',
      fields: [
        { label: 'בקשה מיוחדת', value: '-' },
        { label: 'תאריך הגשה', value: '-' },
      ],
    },
  ] as FieldGroup[],
}

export type GoalStatus = 'התקבל/שובץ' | 'בבדיקה' | 'לא התקבל' | 'בוטל'

export interface Goal {
  id: number
  startDate: string
  endDate: string
  goal: string
  status: GoalStatus
  statusReason: string
  roofRule: string
  season: string
  closeReason: string
}

export const goalsMeta = {
  count: '03',
  updatedAt: '12.08.2026',
  inProcess: 24,
}

export const goalStatuses: GoalStatus[] = ['התקבל/שובץ', 'בבדיקה', 'לא התקבל', 'בוטל']

export const goals: Goal[] = [
  { id: 1, startDate: '17.06.2026', endDate: '17.09.2026', goal: 'מדעי המחשב', status: 'התקבל/שובץ', statusReason: '-', roofRule: 'מכסה כללית', season: '-', closeReason: '-' },
  { id: 2, startDate: '17.06.2026', endDate: '17.09.2026', goal: 'מדעי המחשב ומתמטיקה (דו־חוגי)', status: 'התקבל/שובץ', statusReason: 'עמד בכל תנאי הקבלה', roofRule: 'כללי', season: '-', closeReason: '-' },
  { id: 3, startDate: '17.06.2026', endDate: '17.09.2026', goal: 'מערכות מידע', status: 'התקבל/שובץ', statusReason: '-', roofRule: 'מכסה כללית', season: '-', closeReason: '-' },
  { id: 4, startDate: '17.06.2026', endDate: '17.09.2026', goal: 'הנדסת תוכנה', status: 'בבדיקה', statusReason: 'ממתין לוועדת קבלה', roofRule: 'מצטיינים', season: 'סמסטר א׳ תשפ״ז', closeReason: '-' },
  { id: 5, startDate: '17.06.2026', endDate: '17.09.2026', goal: 'מדעי הנתונים', status: 'בבדיקה', statusReason: 'ממתין לוועדת קבלה', roofRule: 'כללי', season: '-', closeReason: '-' },
  { id: 6, startDate: '17.06.2026', endDate: '17.09.2026', goal: 'הנדסת תוכנה', status: 'בבדיקה', statusReason: 'ממתין לוועדת קבלה', roofRule: 'מצטיינים', season: 'סמסטר א׳ תשפ״ז', closeReason: '-' },
  { id: 7, startDate: '17.06.2026', endDate: '17.09.2026', goal: 'הנדסת תוכנה', status: 'בבדיקה', statusReason: 'ממתין לוועדת קבלה', roofRule: 'מצטיינים', season: 'סמסטר א׳ תשפ״ז', closeReason: '-' },
  { id: 8, startDate: '17.06.2026', endDate: '17.09.2026', goal: 'הנדסת תוכנה', status: 'בבדיקה', statusReason: 'ממתין לוועדת קבלה', roofRule: 'מצטיינים', season: 'סמסטר א׳ תשפ״ז', closeReason: '-' },
]

export interface Allocation {
  index: string
  startDate: string
  endDate: string
  jobNumber: string
  activity: string
  status: string
}

export const allocationsMeta = {
  count: '01',
  label: 'הצעות',
  updatedAt: '12.08.2026',
}

export const allocations: Allocation[] = [
  { index: '01', startDate: '17.08.2026', endDate: '17.09.2026', jobNumber: '27393840', activity: 'מדעי המחשב, תואר ראשון', status: 'התקבל' },
  { index: '02', startDate: '12.08.2026', endDate: '17.09.2026', jobNumber: '27393840', activity: 'מדעי המחשב, תואר ראשון', status: 'לא התקבל / הוצע חוג אחר' },
  { index: '02', startDate: '06.08.2026', endDate: '17.09.2026', jobNumber: '27393840', activity: 'מדעי המחשב, תואר ראשון', status: 'לא התקבל / הוצע חוג אחר' },
]

export const enrolmentStatus = {
  status: '02',
  updatedAt: '12.08.2026',
  // Column-major: each inner array is one column of stacked fields, right to left.
  columns: [
    [
      { label: 'היקף לימודים', value: 'מלא' },
      { label: 'משך התואר', value: '36 חודשים' },
    ],
    [
      { label: 'תחילת לימודים מוקדמת', value: '18.10.2026' },
      { label: 'תחילת לימודים מאוחרת', value: '14.03.2027' },
    ],
    [
      { label: 'מועד אחרון למקדמה', value: '30.09.2026' },
      { label: 'תוקף דחייה', value: '30.05.2027' },
    ],
    [
      { label: 'ציון ראיון', value: '-' },
      { label: 'ציון ראיון קודם', value: '-' },
    ],
    [
      { label: 'סכם קבלה', value: '0.652' },
      { label: 'סכם קבלה רציף', value: '-' },
    ],
  ] as Field[][],
  secondary: [
    [
      { label: 'מס׳ התאמה', value: '-' },
      { label: 'מסלול שכר לימוד', value: '-' },
    ],
    [
      { label: 'מלגת קליטה', value: '-' },
      { label: 'סיבת דחייה', value: '-' },
    ],
    [{ label: 'מחזור נוכחי', value: '00000066 מחזור סמסטר א׳ תשפ״ז' }],
  ] as Field[][],
  flags: [
    { label: 'מחזור בסיס', on: true },
    { label: 'דגל התאמה / סטטוס פעיל', on: false },
    { label: 'העדפה מתקנת', on: false },
  ],
}
