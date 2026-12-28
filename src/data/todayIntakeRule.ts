// Today's intake rule (כלל קליטה), as the admissions interview page needs it: the catalog of
// programs, each stream's published rule for today (course groups, main programs and their
// placement programs with conditions, quotas and notes), and how many were placed so far.
// A small read-only module — there is no backend, and every name and number is invented.
import { ref } from 'vue'

/** A date as YYYY-MM-DD, in local time. */
const isoLocal = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
export const TODAY = isoLocal(new Date())
const addDays = (iso: string, n: number) => {
  const [y, m, d] = iso.split('-').map(Number)
  return isoLocal(new Date(y!, m! - 1, d! + n))
}

// ---------- Streams ----------
// Each study stream (מסלול) has its own rule for the day: תואר ראשון builds course groups (סלים),
// תארים מתקדמים and מכינה list source programs with their placement programs.
export type Stream = 'ba' | 'grad' | 'prep'
export const STREAMS: Record<Stream, { label: string; desk: string; sourcesTitle: string }> = {
  ba: { label: 'מסלול תואר ראשון', desk: 'מוקד קבלה הדר 0100', sourcesTitle: 'יתר הרשומים' },
  grad: { label: 'מסלול תארים מתקדמים', desk: 'מוקד קבלה הגפן 0110', sourcesTitle: 'חוגי המקור' },
  prep: { label: 'מסלול מכינה', desk: 'מוקד קבלה העמק 0410', sourcesTitle: 'חוגי המקור' },
}

/** Title, job and employee number of each desk lead, for the rule's signature. */
export const ownerCards: Record<string, { title: string; role: string; pn: string }> = {
  'שירה אלון': { title: 'ד״ר', role: 'ראש צוות קבלה', pn: '7654321' },
  'מיכל ברק': { title: 'גב׳', role: 'רכזת קבלה אחראית', pn: '8123456' },
  'עופר דגן': { title: 'ד״ר', role: 'ראש מדור קבלה', pn: '6012345' },
}

export const reasonOptions = [
  'ראיון קבלה',
  'הקפאת מכסה',
  'העברת קמפוס',
  'בדיקת תיק מיוחדת',
  'קוד מכסה 596846',
  'השלמת מסמכים',
  'ראיון קבלה לתואר ראשון',
  'עוד דוגמה ארוכה כדי שיהיו 2 שורות',
  'בדיקת התאמות נגישות',
  'פגישה חוזרת',
]
export const forecastOptions = ['צפוי לקבל את ההצעה', 'לא מרוצה אך צפוי לקבל', 'דחה את העדיפות', 'לא צפוי לקבל', 'מתלבט', 'לא ידוע']
export const cohortOptions = [
  'ינואר 2024',
  'פברואר 2024',
  'מרץ 2024',
  'אפריל 2024',
  'מאי 2024',
  'יוני 2024',
  'יולי 2024',
  'אוגוסט 2024',
  'נובמבר 2024',
  'מרץ 2025',
  'אוגוסט 2025',
  'נובמבר 2025',
]

// ---------- Catalog ----------

export interface CatalogTarget {
  code: string
  name: string
  /** The faculty / discipline the program is grouped under. */
  profession: string
  professionCode: string
}

const BASE: CatalogTarget[] = [
  { code: '12345678', name: 'רפואת שיניים - קמפוס הדר', profession: 'רפואת שיניים', professionCode: '454' },
  { code: '12345690', name: 'רפואת שיניים - קמפוס הכרמל', profession: 'רפואת שיניים', professionCode: '454' },
  { code: '2384395', name: 'מערכות מידע (רשתות)', profession: 'מחשוב', professionCode: '49672' },
  { code: '3301744', name: 'ניהול מלונאות ותיירות', profession: 'מלונאות ותיירות', professionCode: '82463' },
  { code: '3302190', name: 'עבודה קהילתית', profession: 'שירותים חברתיים', professionCode: '532' },
  { code: '4410288', name: 'סיעוד - תואר ראשון', profession: 'סיעוד', professionCode: '7346' },
  { code: '5512006', name: 'שרשרת אספקה ולוגיסטיקה', profession: 'לוגיסטיקה', professionCode: '776' },
  { code: '5512140', name: 'עבודה סוציאלית', profession: 'עבודה סוציאלית', professionCode: '34859' },
  { code: '6620031', name: 'הנדסת תוכנה', profession: 'הנדסת תוכנה', professionCode: '1234' },
  { code: '6620077', name: 'מחשוב ענן', profession: 'מדעי המחשב ומערכות מידע', professionCode: '1234' },
  { code: '7730412', name: 'ניהול מוצר דיגיטלי', profession: 'ניהול מוצר', professionCode: '2210' },
  { code: '7730590', name: 'מדעי הנתונים', profession: 'מדעי הנתונים', professionCode: '2215' },
  { code: '8840011', name: 'ניהול משאבי אנוש', profession: 'משאבי אנוש', professionCode: '311' },
  { code: '8840033', name: 'מנהל עסקים (כללי)', profession: 'מנהל עסקים', professionCode: '289' },
  { code: '9950204', name: 'משפטים (LL.B)', profession: 'משפטים', professionCode: '755' },
  { code: '7750014', name: 'הנדסת תעשייה וניהול - קמפוס הדר', profession: 'הנדסה', professionCode: '2040' },
  { code: '7750022', name: 'הנדסת תעשייה וניהול - קמפוס הכרמל', profession: 'הנדסה', professionCode: '2040' },
  { code: '7750030', name: 'הנדסת תעשייה וניהול - קמפוס הנגב', profession: 'הנדסה', professionCode: '2040' },
]
// More programs: each field of study at every campus and study mode.
const FIELDS: [string, string, string][] = [
  ['כלכלה', 'מדעי החברה', '612'],
  ['חשבונאות', 'מנהל עסקים', '289'],
  ['מדעי המדינה', 'מדעי החברה', '204'],
  ['מערכות מידע ניהוליות', 'מחשוב', '49672'],
  ['חינוך והוראה', 'חינוך', '330'],
  ['פסיכולוגיה', 'מדעי ההתנהגות', '901'],
  ['הנדסת מכונות', 'הנדסה', '415'],
  ['ניהול לוגיסטיקה', 'לוגיסטיקה', '776'],
  ['תקשורת ומדיה', 'מדעי הרוח', '5120'],
]
const MODES = ['קמפוס הדר', 'קמפוס הכרמל', 'קמפוס הנגב', 'קמפוס העמק', 'קמפוס הגפן', 'לימודי ערב', 'מסלול מואץ', 'מסלול משולב']
const MORE: CatalogTarget[] = FIELDS.flatMap(([name, profession, professionCode], f) =>
  MODES.map((mode, m) => ({ code: String(2100000 + (f * MODES.length + m) * 1313), name: `${name} - ${mode}`, profession, professionCode })),
)
export const targetCatalog: CatalogTarget[] = [...BASE, ...MORE]

export function findTarget(code: string | null | undefined): CatalogTarget | undefined {
  return code ? targetCatalog.find((t) => t.code === code) : undefined
}
export const targetLabel = (t: CatalogTarget) => `${t.code} - ${t.name}`

// ---------- Conditions ----------

export type ConditionOp = 'eq' | 'ne' | 'gt' | 'gte' | 'lt' | 'lte'
/** One eligibility condition on an applicant field: field, operator and value. */
export interface Condition {
  id: string
  field: string
  op: ConditionOp
  value: string
}

/** The assessment day's 16 scores (1–5). In the graduate stream the conditions are on these. */
export const ASSESSMENT_FIELDS: { key: string; label: string }[] = [
  { key: 'asm_presentation', label: 'הצגה בעל פה' },
  { key: 'asm_leadership', label: 'מנהיגות' },
  { key: 'asm_people', label: 'יחסי אנוש' },
  { key: 'asm_teamwork', label: 'עבודת צוות' },
  { key: 'asm_processing', label: 'עיבוד מידע' },
  { key: 'asm_punctuality', label: 'עמידה בזמנים' },
  { key: 'asm_persistence', label: 'השקעה והתמדה' },
  { key: 'asm_flexibility', label: 'גמישות מחשבתית' },
  { key: 'asm_planning', label: 'ארגון ותכנון' },
  { key: 'asm_quantitative', label: 'חשיבה כמותית' },
  { key: 'asm_spatial', label: 'תפיסה מרחבית' },
  { key: 'asm_verbal', label: 'חשיבה מילולית' },
  { key: 'asm_attention', label: 'קשב מתמשך' },
  { key: 'asm_focus', label: 'קשב סלקטיבי' },
  { key: 'asm_maturity', label: 'בגרות ובשלות' },
  { key: 'asm_response', label: 'מהירות תגובה' },
]
/** The sample applicant's scores, by field. */
export const applicantAssessment: Record<string, number> = {
  asm_presentation: 4,
  asm_leadership: 3,
  asm_people: 4,
  asm_teamwork: 5,
  asm_processing: 3,
  asm_punctuality: 5,
  asm_persistence: 5,
  asm_flexibility: 3,
  asm_planning: 4,
  asm_quantitative: 2,
  asm_spatial: 3,
  asm_verbal: 2,
  asm_attention: 4,
  asm_focus: 3,
  asm_maturity: 4,
  asm_response: 3,
}

const conditionFields: { key: string; label: string }[] = [
  { key: 'bagrut', label: 'בגרות' },
  { key: 'psychometric', label: 'פסיכומטרי' },
  ...ASSESSMENT_FIELDS,
]
const opShort: Record<ConditionOp, string> = { eq: 'שווה', ne: 'שונה מ', gt: 'מעל', gte: 'לפחות', lt: 'מתחת ל', lte: 'עד' }
export const conditionText = (c: Condition) =>
  `${conditionFields.find((f) => f.key === c.field)?.label ?? c.field} ${opShort[c.op]} ${c.value}`

// ---------- Model ----------

/** A program a main program's applicants can be placed into. */
export interface SubTarget {
  id: string
  targetCode: string
  quantity: number
  /** Who can be placed here: all conditions must hold (e.g. בגרות לפחות 95 and פסיכומטרי לפחות 650). */
  conditions: Condition[]
  notes: string
  /** Closed for placement for the day: shown grey, can't be picked. */
  disabled?: boolean
  // Graduate stream only: עונה, המשך טיפול, מסגרת, מי יכול לשבץ.
  season?: string
  followUp?: string
  base?: string
  whoCanPlace?: string
}
export interface MainTarget {
  id: string
  targetCode: string
  placementType: string
  transferTarget: string
  notes: string
  subTargets: SubTarget[]
}
export interface Basket {
  id: string
  name: string
  notes: string
  targets: MainTarget[]
}
export interface Guideline {
  id: string
  title: string
  text: string
}
export interface AnchorDate {
  id: string
  title: string
  /** ISO yyyy-mm-dd */
  from: string
  to: string
}
export interface IntakeRule {
  id: string
  stream: Stream
  name: string
  desk: string
  owner: string
  /** ISO yyyy-mm-dd */
  date: string
  baskets: Basket[]
  /** Main programs outside the course groups (the source programs, in a stream without groups). */
  rest: MainTarget[]
  anchors: AnchorDate[]
  guidelines: Guideline[]
  updatedBy: string
  updatedAt: string
  updatedTime: string
}

// ---------- Today's rules ----------

type Cond = [field: string, op: ConditionOp, value: string]
let seq = 0
const uid = (p: string) => `${p}${++seq}`
const conds = (list: Cond[]): Condition[] => list.map(([field, op, value]) => ({ id: uid('c'), field, op, value }))
const sub = (targetCode: string, quantity: number, list: Cond[], notes = '', disabled = false): SubTarget => ({
  id: uid('s'),
  targetCode,
  quantity,
  conditions: conds(list),
  notes,
  ...(disabled ? { disabled } : {}),
})

// A main program lists 8 placement programs: its own, then the next catalog programs (each once
// in the rule), with these conditions and notes in turn.
const SUBS_PER_TARGET = 8
const fillers: [quantity: number, list: Cond[], notes: string][] = [
  [3, [['bagrut', 'gte', '88']], ''],
  [2, [['bagrut', 'gte', '88']], 'ראיון התאמה לפני השיבוץ'],
  [6, [['bagrut', 'gte', '85']], ''],
  [5, [['bagrut', 'gte', '95'], ['bagrut', 'lte', '110']], 'מבחן תכנות'],
  [2, [['bagrut', 'gte', '95'], ['psychometric', 'gte', '650']], ''],
  [4, [['psychometric', 'gte', '600']], 'ללא מלגה'],
  [3, [['psychometric', 'gte', '600']], 'עדיפות לתושבי הצפון'],
  [4, [['bagrut', 'gte', '90'], ['psychometric', 'gte', '650']], 'מכינת מדעים'],
  [3, [['bagrut', 'gte', '88']], 'לימודי ערב'],
  [2, [['bagrut', 'gte', '100']], ''],
]
let nextMore = 0
let nextFiller = 0
function main(targetCode: string, transferTarget: string, notes: string, subs: SubTarget[], fill = true): MainTarget {
  const subTargets = [...subs]
  while (fill && subTargets.length < SUBS_PER_TARGET) {
    const [quantity, list, note] = fillers[nextFiller++ % fillers.length]!
    subTargets.push(sub(MORE[nextMore++ % MORE.length]!.code, quantity, list, note))
  }
  return { id: uid('t'), targetCode, placementType: '', transferTarget, notes, subTargets }
}
const basket = (name: string, notes: string, targets: MainTarget[]): Basket => ({ id: uid('b'), name, notes, targets })

function baRule(): IntakeRule {
  return {
    id: '1042',
    stream: 'ba',
    name: 'קליטת רפואת שיניים וחוגי בריאות',
    desk: STREAMS.ba.desk,
    owner: 'שירה אלון',
    date: TODAY,
    baskets: [
      basket('רפואת שיניים - הסל הראשון שלי', 'סל מועדף לרפואת שיניים. לתאם עם ראש החוג לפני השיבוץ.', [
        main('12345678', 'יעד העברה', 'הערות חוג ראשי, הערה ארוכה רק התחלה ובטולטיפ ההערה המלאה של החוג הראשי.', [
          sub('3301744', 3, [['bagrut', 'gte', '90'], ['psychometric', 'gte', '600']]),
          sub('3302190', 5, [['bagrut', 'gte', '95']], 'כאן יש ממש הרבה טקסט בהערות, מלא דברים להעיר', true),
          sub('2384395', 5, [['psychometric', 'gte', '600']], 'ללא מלגה'),
          sub('4410288', 5, [['psychometric', 'gte', '600']], 'ללא מלגה'),
          sub('12345678', 2, [['bagrut', 'gte', '88']], 'ראיון התאמה לפני השיבוץ'),
          sub('12345690', 6, [['bagrut', 'gte', '85']]),
          sub('7730590', 2, [['bagrut', 'gte', '95'], ['psychometric', 'gte', '650']]),
          sub('6620077', 3, [['psychometric', 'gte', '600']], 'עדיפות לתושבי הצפון'),
        ]),
        main('12345690', 'יעד העברה', 'חוג משני לקמפוס הכרמל.', [
          sub('7730412', 3, [['psychometric', 'gte', '600']]),
          sub('9950204', 6, [['bagrut', 'gte', '90'], ['psychometric', 'gte', '650']], 'לימודי ערב בקמפוס הכרמל', true),
        ]),
      ]),
      basket('מנהל עסקים, משאבי אנוש ותפעול', '', [
        main('8840011', 'מנהל עסקים', 'עדיפות לבעלי ניסיון תעסוקתי.', [
          sub('3301744', 3, [['bagrut', 'gte', '90'], ['psychometric', 'gte', '600']]),
          sub('8840033', 4, [['bagrut', 'gte', '88']]),
        ]),
        main('5512140', 'מדעי החברה', '', [], false),
        main('7750014', 'הנדסה', 'נדרשות 5 יח״ל במתמטיקה.', [sub('5512006', 4, [['psychometric', 'gte', '600']], 'ללא מלגה')]),
        main('7750022', 'הנדסה', '', []),
        main('7750030', '', '', []),
      ]),
      basket('הנדסת תוכנה ומחשוב ענן', '', [
        main('6620031', 'מדעי המחשב', 'מבחן מיומנות ממוחשב בלבד.', [sub('3301744', 4, [['psychometric', 'gte', '600']], 'ללא מלגה')]),
        main('6620077', 'מדעי המחשב', '', [
          sub(MORE[70]!.code, 3, [
            ['bagrut', 'gte', '105'],
            ['psychometric', 'eq', '700'],
            ['bagrut', 'lte', '110'],
            ['psychometric', 'gte', '600'],
            ['bagrut', 'gte', '88'],
            ['psychometric', 'ne', '500'],
          ], 'לימודי ערב בקמפוס הכרמל'),
        ]),
      ]),
    ],
    rest: [
      main('9950204', 'יעד העברה', 'עדיפות לבוגרי מכינה, חשוב למלא את טופס 16 א׳', [
        sub('8840011', 4, [['bagrut', 'gte', '108'], ['psychometric', 'gte', '600']], 'עדיפות לבוגרי מכינה'),
        sub('5512140', 3, [['psychometric', 'gte', '600']], 'ללא מלגה'),
      ]),
      main('8840033', 'יעד העברה', 'עדיפות לבוגרי מכינה', []),
      main('5512006', 'דחייה', '', [sub('6620031', 2, [['bagrut', 'gte', '108']])]),
    ],
    anchors: (
      [
        ['מדעים מדויקים', 3, 36],
        ['מדעי החברה', 6, 29],
        ['הנדסה', 13, 41],
        ['רפואה', 20, 43],
        ['משפטים', 27, 50],
        ['מדעי הרוח', 34, 57],
        ['חינוך', 41, 64],
      ] as [string, number, number][]
    ).map(([title, from, to]) => ({ id: uid('a'), title, from: addDays(TODAY, from), to: addDays(TODAY, to) })),
    guidelines: [
      {
        id: uid('g'),
        title: 'הנחיות ליום הקליטה',
        text: 'הגעה למוקד עד 07:30. יש לוודא שכל המועמדים בסל הראשון עברו ראיון קבלה לפני השיבוץ.\nמועמד/ת ללא אישור זכאות לבגרות בתוקף לא ישובץ/תשובץ ביום זה.',
      },
      {
        id: uid('g'),
        title: 'דגשים לשיבוץ',
        text: 'עדיפות לשיבוץ בחוגי הבריאות. יש להשאיר 10% מהתוכניות פנויות להשלמות אחרי יום הקליטה.',
      },
      {
        id: uid('g'),
        title: 'העברות בין חוגים',
        text: 'העברה בין סלים רק באישור ראש המוקד. יש לתעד את סיבת ההעברה בתיק המועמד.',
      },
      {
        id: uid('g'),
        title: 'סיום יום הקליטה',
        text: 'יש לעבור על המכסות שלא הושלמו עד 15:00 ולעדכן את מדור הקבלה.',
      },
    ],
    updatedBy: 'עופר דגן',
    updatedAt: addDays(TODAY, -5),
    updatedTime: '09:42',
  }
}

// Graduate stream: the source programs, their placement programs with the stream's own fields.
function gradRule(): IntakeRule {
  const ws = (
    code: string,
    quantity: number,
    season: string,
    list: Cond[],
    followUp: string,
    base: string,
    whoCanPlace: string,
    notes = '',
  ): SubTarget => ({ ...sub(code, quantity, list, notes), season, followUp, base, whoCanPlace })
  const w = (code: string, placementType: string, notes: string, subs: SubTarget[]): MainTarget => ({
    ...main(code, 'יעד העברה', notes, subs, false),
    placementType,
  })
  const usual: Cond[] = [['asm_leadership', 'gte', '3'], ['asm_people', 'gte', '4']]
  const plain = (code: string, quantity: number) => ws(code, quantity, 'מרץ 2025', usual, 'ללא', 'בוקר', 'כל רכזי הקבלה')
  return {
    id: '2011',
    stream: 'grad',
    name: 'יום קליטה לתארים מתקדמים – בריאות וניהול',
    desk: STREAMS.grad.desk,
    owner: 'מיכל ברק',
    date: TODAY,
    baskets: [],
    rest: [
      w('4410288', 'בוגרי תיכון', 'עדיפות לבוגרות תואר בסיעוד.', [
        plain('4410288', 12),
        ws('3301744', 8, 'מרץ 2025', [['asm_punctuality', 'gte', '4']], 'פגישה חוזרת', 'ערב', 'רכזת אחראית בלבד', 'לתאם מול ראש החוג'),
        ws('7730590', 5, 'אוגוסט 2025', [['asm_spatial', 'gte', '3']], 'ראיון נוסף', 'בוקר / ערב', 'ראש צוות בלבד', 'מבחן התאמה'),
        plain(MORE[32]!.code, 5),
        plain(MORE[33]!.code, 10),
        plain(MORE[40]!.code, 5),
        plain(MORE[41]!.code, 10),
      ]),
      w('8840011', 'אקדמאים', '', [
        ws('8840011', 10, 'מרץ 2025', [], 'ללא', 'בוקר', 'כל רכזי הקבלה'),
        ws('5512140', 6, 'מרץ 2025', [['asm_processing', 'gte', '3']], 'העברה לראש הצוות', 'ערב', 'רכזת אחראית בלבד'),
        ws(
          '3302190',
          4,
          'מרץ 2025',
          [],
          'ללא',
          'סופי שבוע',
          'כל רכזי הקבלה',
          'לשבץ רק מועמדות שסיימו קורס הכנה ויש להן אישור התאמות בתוקף. יש לתאם מול מזכירות החוג לפני השיבוץ ולוודא שיש מקום פנוי במחזור הקרוב. במקרה של ספק, להעביר לראש הצוות לאישור.',
        ),
        plain(MORE[8]!.code, 6),
        plain(MORE[9]!.code, 4),
      ]),
      w('2384395', 'בוגרי תיכון', 'מבחן מיומנות ממוחשב לכל המועמדות.', [
        ws('2384395', 9, 'אוגוסט 2025', [['asm_quantitative', 'gte', '4']], 'ראיון נוסף', 'בוקר', 'ראש צוות בלבד', 'מבחן תכנות'),
        ws('6620077', 6, 'אוגוסט 2025', [['asm_quantitative', 'gte', '4']], 'ראיון נוסף', 'בוקר', 'ראש צוות בלבד'),
        plain(MORE[24]!.code, 7),
        plain(MORE[25]!.code, 3),
      ]),
      w('12345678', 'בוגרי תיכון', 'עדיפות לבוגרות תואר בסיעוד.', [plain('12345678', 8), plain('12345690', 6), plain(MORE[48]!.code, 5)]),
      w('3302190', 'אקדמאים', '', [plain(MORE[16]!.code, 9), plain(MORE[17]!.code, 4)]),
    ],
    anchors: [],
    guidelines: [],
    updatedBy: 'מיכל ברק',
    updatedAt: addDays(TODAY, -4),
    updatedTime: '12:10',
  }
}

// מכינה: the source programs, each with a few placement programs and a quota.
function prepRule(): IntakeRule {
  const b = (code: string, notes: string, subs: [string, number, string][]): MainTarget =>
    main(code, 'יעד העברה', notes, subs.map(([c, q, n]) => sub(c, q, [], n)), false)
  return {
    id: '3021',
    stream: 'prep',
    name: 'מכינה קדם־אקדמית – מחזור אביב',
    desk: STREAMS.prep.desk,
    owner: 'עופר דגן',
    date: TODAY,
    baskets: [],
    rest: [
      b('5512006', 'מסלול משולב – לפי ההמלצה בתיק המכינה.', [
        ['5512006', 8, ''],
        ['8840033', 5, 'לאחר אישור ראש המכינה'],
      ]),
      b('8840033', '', [
        ['12345678', 6, ''],
        ['3301744', 3, 'לימודי ערב בלבד'],
      ]),
      b('9950204', 'הוראות מיוחדות לפי תקנון המכינה.', [['9950204', 4, '']]),
    ],
    anchors: [],
    guidelines: [],
    updatedBy: 'עופר דגן',
    updatedAt: addDays(TODAY, -4),
    updatedTime: '11:05',
  }
}

const rules: IntakeRule[] = [baRule(), gradRule(), prepRule()]

/** Mockup only: "הדמיה: אין כלל קליטה להיום" — the page as on a day without an intake rule. */
export const previewNoToday = ref(false)
/** The stream's published intake rule for today, if there is one. */
export const todaysRule = (stream: Stream) => (previewNoToday.value ? undefined : rules.find((d) => d.stream === stream))

/** Every main program of the rule: the course groups' and the ones outside them. */
export const mainTargets = (d: IntakeRule): MainTarget[] => [...d.baskets.flatMap((b) => b.targets), ...d.rest]

// ---------- The day's numbers (mock) ----------

// Placed so far per placement program: most are partway, some full, one past its quota (placing
// past the quota isn't blocked — parallel interviews).
const hash = (key: string) => {
  let h = 2166136261
  for (let i = 0; i < key.length; i++) h = Math.imul(h ^ key.charCodeAt(i), 16777619)
  return ((h >>> 0) % 1000) / 1000
}
const SET: Record<string, number> = { '2384395': 7, '3302190': 5, '9950204': 6, '8840011': 4, '6620031': 0 }
function placedOf(s: SubTarget, first: boolean) {
  if (s.targetCode in SET) return first ? SET[s.targetCode]! : 0
  const r = hash(s.id)
  if (s.disabled || r > 0.9) return s.quantity
  return Math.min(s.quantity - 1, Math.floor(r * s.quantity * 0.9))
}

/** A placement program's placed and quota summed over every place it appears in the rule (all
    the course groups and the programs outside them), by program code: a coordinator sees only the
    sums, not how the quota is split between the groups. */
export interface SubTotal {
  placed: number
  quota: number
}
export function subTotals(d: IntakeRule): Record<string, SubTotal> {
  const out: Record<string, SubTotal> = {}
  for (const s of mainTargets(d).flatMap((t) => t.subTargets)) {
    const first = !out[s.targetCode]
    const sum = (out[s.targetCode] ??= { placed: 0, quota: 0 })
    sum.placed += placedOf(s, first)
    sum.quota += s.quantity
  }
  return out
}

/** A quota's state: 'over' — placed more than the quota; 'behind' — none placed yet; 'full' —
    placed exactly the quota; 'ok' — everything else. */
export function quotaState(placed: number, quota: number): 'ok' | 'full' | 'behind' | 'over' {
  if (quota <= 0) return placed > 0 ? 'over' : 'ok'
  if (placed > quota) return 'over'
  if (placed === 0) return 'behind'
  if (placed === quota) return 'full'
  return 'ok'
}

// ---------- Formatting ----------

export function fmtDate(iso: string, sep = '.') {
  if (!iso) return ''
  const [y, m, d] = iso.split('-')
  return `${d}${sep}${m}${sep}${y}`
}
// The day of the week, beside every date shown: "יום ב׳".
const WEEKDAY_LETTERS = ['א׳', 'ב׳', 'ג׳', 'ד׳', 'ה׳', 'ו׳', 'ש׳']
export function weekday(iso: string) {
  if (!iso) return ''
  const [y, m, d] = iso.split('-').map(Number)
  const dt = new Date(y!, m! - 1, d!)
  return dt.getDay() === 6 ? 'שבת' : `יום ${WEEKDAY_LETTERS[dt.getDay()]}`
}
/** A date with its day of the week: "יום ב׳, 12.05.2025". */
export const fmtDateDay = (iso: string, sep = '.') => (iso ? `${weekday(iso)}, ${fmtDate(iso, sep)}` : '')
