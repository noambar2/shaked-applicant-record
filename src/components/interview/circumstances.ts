// The personal circumstances questionnaire of the admissions interview: its answers and options.

export type LivingWith = 'alone' | 'roommates' | 'dorms' | 'relative' | 'other'
export type Work = 'none' | 'part' | 'full' | 'self' | 'seeking'
export type Shift = 'evenings' | 'weekends' | 'breaks'

export interface Circumstances {
  /** 1. Lives in the applicant's registered city during the studies; if not, where. */
  livesInCity: boolean | null
  city: string
  /** 2. Lives at the parents' home; if not, where (with free text for "אחר"). */
  atHome: boolean | null
  livingWith: LivingWith | ''
  livingOther: string
  /** 3. Employment; in a part-time job, when. */
  work: Work | ''
  shifts: Shift[]
  /** 4. Optional. */
  workDetails: string
  /** 5. Financial aid needed, with details when it is. */
  hardship: boolean | null
  hardshipDetails: string
}

export const emptyCircumstances = (): Circumstances => ({
  livesInCity: null,
  city: '',
  atHome: null,
  livingWith: '',
  livingOther: '',
  work: '',
  shifts: [],
  workDetails: '',
  hardship: null,
  hardshipDetails: '',
})

/** The "filled" example of the mockup. */
export const sampleCircumstances = (): Circumstances => ({
  livesInCity: false,
  city: 'גבעתיים',
  atHome: false,
  livingWith: 'roommates',
  livingOther: '',
  work: 'part',
  shifts: ['weekends'],
  workDetails: 'מלצר במסעדה, כ־12 שעות בשבוע',
  hardship: true,
  hardshipDetails: 'מממן את הלימודים בעצמו, מבקש מלגת סיוע',
})

export const LIVING_WITH: { key: LivingWith; label: string }[] = [
  { key: 'alone', label: 'דירה לבד' },
  { key: 'roommates', label: 'דירת שותפים' },
  { key: 'dorms', label: 'מעונות הסטודנטים' },
  { key: 'relative', label: 'אצל קרוב משפחה' },
  { key: 'other', label: 'אחר' },
]

export const WORK: { key: Work; label: string }[] = [
  { key: 'none', label: 'לא עובד/ת' },
  { key: 'part', label: 'משרה חלקית' },
  { key: 'full', label: 'משרה מלאה' },
  { key: 'self', label: 'עצמאי/ת' },
  { key: 'seeking', label: 'מחפש/ת עבודה' },
]

export const SHIFTS: { key: Shift; label: string }[] = [
  { key: 'evenings', label: 'בערבים' },
  { key: 'weekends', label: 'בסופי שבוע' },
  { key: 'breaks', label: 'רק בחופשות הסמסטר' },
]

export const CITIES = [
  'אור יהודה', 'אילת', 'אשדוד', 'אשקלון', 'באר שבע', 'בית שמש', 'בני ברק', 'בת ים', 'גבעתיים',
  'דימונה', 'הוד השרון', 'הרצליה', 'זכרון יעקב', 'חדרה', 'חולון', 'חיפה', 'טבריה', 'יבנה',
  'ירושלים', 'כפר סבא', 'כרמיאל', 'לוד', 'מודיעין', 'נהריה', 'נס ציונה', 'נתניה', 'עכו', 'עפולה',
  'ערד', 'פתח תקווה', 'צפת', 'קריית גת', 'קריית שמונה', 'ראש העין', 'ראשון לציון', 'רחובות',
  'רמלה', 'רמת גן', 'רמת השרון', 'רעננה', 'שדרות', 'תל אביב - יפו',
]
