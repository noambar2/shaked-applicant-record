// The smart assistant answers from the mockup's own data — there is no model or backend.
// Each topic has trigger words; a question can hit several topics and gets one combined answer.
// Answers use a tiny markup: **bold** and lines starting with "- " for bullets.
import { applicant, appointmentsState, appointmentStatusLabel } from '@/data/mock'
import { allocations, enrolmentStatus, goals, medical } from '@/data/sectionsA'
import {
  scholarshipFlags,
  educationRows,
  assessmentComputerScores,
  assessmentGeneral,
  assessmentNotes,
  assessmentZoomScores,
  honoursFlags,
} from '@/data/sectionsB'

const firstName = applicant.fullName.split(' ')[0]!
const field = (list: { label: string; value: string }[], label: string) =>
  list.find((f) => f.label === label)?.value ?? '-'

const s = applicant.summary
const process = applicant.process

function openAppointments() {
  return appointmentsState.list.filter((x) => x.status === 'open' || x.status === 'required')
}

export const QUICK_QUESTIONS = [
  'תן לי סיכום מלא על המועמד',
  'אילו פגישות פתוחות יש לו?',
  'אילו התאמות נגישות אושרו לו?',
  'איפה הוא עומד בתהליך פקיעת ההצעה?',
  'מה הציונים שלו במבחן ההתאמה?',
  'לאילו חוגים הבקשה שלו בבדיקה?',
  'איך יוצרים איתו קשר?',
]

export interface SummaryFlag {
  tone: 'red' | 'amber' | 'blue'
  text: string
}

// The "smart summary" card at the top of the applicant record: a short written read of the
// file, plus the few things that need attention right now.
export function smartSummary(): { text: string; flags: SummaryFlag[]; recommendation: string } {
  const open = openAppointments().length
  const stage = process.steps[process.current]!.label
  const trigger = process.steps[0]!
  const missing = assessmentZoomScores.find((f) => f.icon === 'error')
  const appeal = assessmentComputerScores.find((f) => f.icon === 'warning')
  const accepted = goals.filter((g) => g.status === 'התקבל/שובץ').length
  const inReview = goals.filter((g) => g.status === 'בבדיקה').length

  const text = [
    `**${applicant.fullName}**, בן ${field(applicant.personal, 'גיל')} מ${field(applicant.personal, 'יישוב / סוציואקונומי').split(' /')[0]}, רשום ב${field(applicant.registration, 'קמפוס')}. `,
    `ציוני הסף שלו טובים — פסיכומטרי **${s.psychometric}** וממוצע בגרות **${s.bagrut}**, במחזור **${s.track}** עם תחילת לימודים ב-${s.enrolmentDate}. `,
    `ההצעה שלו בתהליך פקיעה, בשלב **${stage}**, לאחר ${trigger.label.replace('אי ', 'אי־')} (${trigger.date}). `,
    `כרגע יש לו **${open} פגישות פתוחות**, ${accepted} חוגים שהתקבל אליהם ו־${inReview} בקשות בבדיקה. `,
    `במבחן ההתאמה **לא סיים תהליכים**${missing ? ` — חסרה השלמה של רכיב ${missing.label}` : ''}${appeal ? ` ויש ערעור פתוח על ציון ${appeal.label}` : ''}.`,
  ].join('')

  const flags: SummaryFlag[] = [
    { tone: 'red', text: trigger.label },
    { tone: 'amber', text: 'מבחן התאמה לא הושלם' },
    { tone: 'blue', text: `${open} פגישות פתוחות` },
  ]

  const recommendation = `לוודא הגעה לפגישה הפתוחה הקרובה ולתאם השלמת מבחן התאמה לפני ${process.steps[process.current + 1]?.label ?? 'השלב הבא'}.`

  return { text, flags, recommendation }
}

export function greeting(): string[] {
  const open = openAppointments().length
  return [
    `היי 👋 אני העוזר החכם של שקד קבלה. הנה תמונת מצב קצרה על **${applicant.fullName}**:`,
    [
      `- בן ${field(applicant.personal, 'גיל')}, גר ב${field(applicant.personal, 'יישוב / סוציואקונומי').split(' /')[0]}, רשום ב${field(applicant.registration, 'קמפוס')}`,
      `- פסיכומטרי **${s.psychometric}**, ממוצע בגרות **${s.bagrut}**, מחזור קליטה **${s.track}**`,
      `- בתהליך פקיעת הצעה: השלב הנוכחי הוא **${process.steps[process.current]!.label}**`,
      `- ${open ? `**${open} פגישות פתוחות**` : 'אין פגישות פתוחות'} מתוך ${appointmentsState.list.length} פגישות`,
      `- מבחן התאמה: **לא סיים תהליכים** — ממתין להשלמה וערעור`,
    ].join('\n'),
    'אפשר לשאול אותי כל פרט שתרצו לדעת עליו — פגישות, התאמות, ציונים, חוגים, פרטי קשר ועוד.',
  ]
}

let lastQuestion = ''

interface Topic {
  match: RegExp
  answer: () => string
}

const topics: Topic[] = [
  {
    match: /סיכום|תמונת מצב|ספר לי|הכל|כל הנתונים|מי זה|מי הוא/,
    answer: () =>
      [
        `**${applicant.fullName}** · מס׳ מועמד ${applicant.personalNumber} · ת.ז ${applicant.idNumber}`,
        `- **פרטים אישיים:** בן ${field(applicant.personal, 'גיל')}, ${field(applicant.personal, 'דת')}, ${field(applicant.personal, 'מעמד')}`,
        `- **מוצא:** נולד ב${field(applicant.origin, 'ארץ לידה')}, אזרחות נוספת ${field(applicant.origin, 'אזרחויות נוספות')}`,
        `- **נתוני רישום:** פסיכומטרי ${s.psychometric}, בגרות ${s.bagrut}, ${s.track}, תחילת לימודים ${s.enrolmentDate}`,
        `- **פקיעת הצעה:** ${process.steps[process.current]!.label}`,
        `- **פגישות:** ${openAppointments().length} פתוחות מתוך ${appointmentsState.list.length}`,
        `- **חוגים:** ${goals.filter((g) => g.status === 'התקבל/שובץ').length} התקבל/שובץ, ${goals.filter((g) => g.status === 'בבדיקה').length} בבדיקה`,
        `- **מבחן התאמה:** לא סיים תהליכים`,
      ].join('\n'),
  },
  {
    match: /פגיש|ראיון קרוב|הוזמן|הזמנ/,
    answer: () => {
      const open = openAppointments()
      const onlyOpen = /פתוח/.test(lastQuestion)
      const lines = (onlyOpen ? open : appointmentsState.list).map(
        (x) => `- ${x.date} · **${x.name}** (${x.topic}) — ${appointmentStatusLabel[x.status]}`,
      )
      return [
        `ל${firstName} יש **${appointmentsState.list.length} פגישות**, מתוכן **${open.length} פתוחות** (פתוח / ממתין לתיאום):`,
        ...lines,
        appointmentsState.hasBlocking ? '\nשימו לב: קיימת פגישה חוסמת, ולכן לא ניתן להוסיף פגישה חדשה.' : '',
      ]
        .filter(Boolean)
        .join('\n')
    },
  },
  {
    match: /נגיש|התאמות|הארכת זמן|לקות|בחינות|הקלט|דיקנאט/,
    answer: () => {
      const g = medical.general.fields
      const groupLines = medical.groups.flatMap((grp) =>
        grp.fields.map((f) => `- ${f.label}: **${f.value}**`),
      )
      return [
        `ל${firstName} אושרו **${medical.adjustments} התאמות** (הוזן ב-${medical.general.enteredAt}), סטטוס: **${field(g, 'סטטוס התאמות')}**.`,
        `- אושר ע״י: **${field(g, 'אושר ע״י')}**`,
        `- קודי התאמה: ${field(g, 'קודי התאמה')}`,
        ...groupLines,
      ].join('\n')
    },
  },
  {
    match: /פקיע|תהליך|ביטול|תזכורת|מקדמה|הצעה/,
    answer: () => {
      const lines = process.steps.map((step, i) => {
        const mark = i < process.current ? '✓' : i === process.current ? '←' : '○'
        return `- ${mark} ${i === process.current ? `**${step.label}**` : step.label}${step.date ? ` (${step.date})` : ''}`
      })
      return [
        `${firstName} נמצא כרגע בשלב **${process.steps[process.current]!.label}** בתהליך פקיעת ההצעה.`,
        ...lines,
        `השלב הבא: **${process.steps[process.current + 1]?.label ?? '-'}**.`,
      ].join('\n')
    },
  },
  {
    match: /מבחן התאמה|ציונ|מקוון|מבחנ|ערעור/,
    answer: () => {
      const zoom = assessmentZoomScores.map(
        (f) => `- ${f.label}: **${f.value ?? '-'}**${f.note ? ` ${f.note}` : ''}`,
      )
      const comp = assessmentComputerScores.map(
        (f) => `- ${f.label}: **${f.value ?? '-'}**${f.note ? ` ${f.note}` : ''}`,
      )
      return [
        `${firstName} הוזמן למבחן התאמה ב-${assessmentGeneral[0]!.value} ו**לא סיים תהליכים**.`,
        '**ציוני ראיון מקוון:**',
        ...zoom,
        '**ציוני מבחנים ממוחשבים:**',
        ...comp,
        assessmentNotes[0]!.text,
      ].join('\n')
    },
  },
  {
    match: /פסיכומטרי|סכם|ממוצע|ציוני סף/,
    answer: () =>
      `ל${firstName} ציון פסיכומטרי **${s.psychometric}** וממוצע בגרות **${s.bagrut}**; סכם הקבלה התקני **${enrolmentStatus.columns[4]![0]!.value}**.`,
  },
  {
    match: /חוג|שיבוץ|התקבל|הצע|מגמה מבוקשת/,
    answer: () => {
      const byStatus = goals.map((g) => `- **${g.goal}** — ${g.status}${g.season !== '-' ? ` (${g.season})` : ''}`)
      return [
        `ל${firstName} יש **${goals.length} בקשות לחוגים**:`,
        ...byStatus,
        `הצעת קבלה פעילה: **${allocations[0]!.activity}** (הצעה ${allocations[0]!.jobNumber}) — ${allocations[0]!.status}.`,
      ].join('\n')
    },
  },
  {
    match: /טלפון|קשר|כתובת|גר |גרה|יישוב|מגורים|רחוב|הורים|אבא|אמא|אב |אם /,
    answer: () => {
      const a = applicant.address
      return [
        `פרטי הקשר של ${firstName}:`,
        `- טלפון: **${field(applicant.personal, 'טלפון')}**`,
        `- כתובת: **${field(a, 'רחוב')} ${field(a, 'בית מס׳')}/${field(a, 'דירה')}, ${field(a, 'יישוב')}** (מיקוד ${field(a, 'מיקוד')})`,
        `- שם האב: ${field(applicant.personal, 'שם אב')}, שם האם: ${field(applicant.personal, 'שם אם')}`,
        `- כתובות למשלוח דואר: ${applicant.mailingAddresses.length}`,
      ].join('\n')
    },
  },
  {
    match: /גיל|נולד|לידה|תאריך לידה/,
    answer: () =>
      `${firstName} נולד ב-**${field(applicant.personal, 'תאריך לידה')}** והוא בן **${field(applicant.personal, 'גיל')}**.`,
  },
  {
    match: /אזרחות|עלה|עליה|עלייה|מוצא|ארץ/,
    answer: () =>
      `${firstName} נולד ב${field(applicant.origin, 'ארץ לידה')}, אזרחות **${field(applicant.origin, 'אזרחות')}** ואזרחות נוספת **${field(applicant.origin, 'אזרחויות נוספות')}** (תאריך עליה ${field(applicant.origin, 'תאריך עליה')}).`,
  },
  {
    match: /רישום|קמפוס|מתי מתחיל|תחילת לימודים|מחזור|סמסטר/,
    answer: () =>
      `${firstName} מתחיל ללמוד ב-**${s.enrolmentDate}**, במחזור **${s.track}**, ב**${field(applicant.registration, 'קמפוס')}**.`,
  },
  {
    match: /השכל|בגרות|תיכון|לימוד|מגמה/,
    answer: () => {
      const all = educationRows.flat()
      const get = (l: string) => all.find((f) => f.label === l)?.value ?? '-'
      return `${firstName} סיים את **${get('מסגרת')}** (${get('אפיון מוסד')}), במגמת **${get('מגמה')}**, עם תעודת בגרות ${get('תעודת בגרות')}. תאריך סיום לימודים: ${get('סיום לימודים')}.`
    },
  },
  {
    match: /מלג|sat/i,
    answer: () =>
      `לגבי מלגות: ${scholarshipFlags.map((f) => `${f.label} — **${f.done ? 'כן' : 'לא'}**`).join(', ')}.`,
  },
  {
    match: /מצטיינ|דיקן|מחקר/,
    answer: () =>
      `בנושא תוכניות מצטיינים: ${honoursFlags.map((f) => `${f.label} — **${f.done ? 'בוצע' : 'לא בוצע'}**`).join(', ')}.`,
  },
]

export function answer(question: string): string {
  const q = question.trim()
  lastQuestion = q
  const hits = topics.filter((t) => t.match.test(q))
  if (hits.length) return hits.slice(0, 3).map((t) => t.answer()).join('\n\n')
  return [
    `לא מצאתי מידע שעונה בדיוק על השאלה הזו בתיק של ${firstName}.`,
    'אפשר לשאול למשל על פגישות, התאמות נגישות, ציוני מבחן התאמה, חוגים, תהליך פקיעת ההצעה או פרטי קשר.',
  ].join('\n')
}
