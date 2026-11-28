// All data in the mockup is static and lives here — there is no backend. Every name and number is invented.
import { reactive } from 'vue'

export const applicant = {
  fullName: 'אורי שחר',
  personalNumber: '95684578',
  idNumber: '209842881',
  summary: {
    psychometric: '684',
    bagrut: '104',
    status: '1',
    statusReason: 'רגיל',
    statusReasonCode: '01',
    track: 'סמסטר א׳ תשפ״ז',
    enrolmentDate: '18.10.2026',
  },
  personal: [
    { label: 'תאריך לידה', value: '29.05.03' },
    { label: 'גיל', value: '23.4' },
    { label: 'טלפון', value: '050-1234567' },
    { label: 'יישוב / סוציואקונומי', value: 'תל אביב / 7', info: true },
    { label: 'דת', value: 'יהודי' },
    { label: 'מעמד', value: 'רווק' },
    { label: 'שם אב', value: 'דוד שחר' },
    { label: 'שם אם', value: 'רונית שחר' },
  ],
  origin: [
    { label: 'ארץ לידה', value: 'ישראל' },
    { label: 'אזרחות', value: 'ישראלית' },
    { label: 'תאריך עליה', value: '10.06.2015' },
    { label: 'אזרחויות נוספות', value: 'אמריקאית' },
  ],
  registration: [
    { label: 'קמפוס', value: 'קמפוס הדר', link: true },
    { label: 'חוג מבוקש', value: 'מדעי המחשב', link: true },
  ],
  address: [
    { label: 'יישוב', value: 'תל אביב - יפו' },
    { label: 'רחוב', value: 'זבוטינסקי' },
    { label: 'בית מס׳', value: '22' },
    { label: 'דירה', value: '15' },
    { label: 'מיקוד', value: '6396412' },
    { label: 'אזור', value: 'גוש דן' },
  ],
  mailingAddresses: ['עיקרית - ארלוזורוב 152, תל אביב.', 'הרימון 5, חדרה', 'הרצל 66, תל אביב'],
  process: {
    title: 'תהליך פקיעת הצעה',
    current: 1,
    steps: [
      { label: 'אי מענה ל-3 פניות', date: '12.08.26' },
      { label: 'שיחת תזכורת' },
      { label: 'הודעת פקיעה' },
      { label: 'שיחה אחרי הודעת הפקיעה' },
      { label: 'אי הסדרת מקדמה עד המועד' },
      { label: 'שיחת תזכורת אחרונה' },
      { label: 'ביטול הצעת הקבלה' },
    ],
  },
}

export type AppointmentStatus = 'open' | 'required' | 'attended' | 'absent' | 'cancelled'

export const appointmentStatusLabel: Record<AppointmentStatus, string> = {
  open: 'פתוח',
  required: 'ממתין לתיאום',
  attended: 'הגיע',
  absent: 'לא הגיע',
  cancelled: 'מבוטל',
}

export interface Appointment {
  date: string
  type: string
  name: string
  topic: string
  status: AppointmentStatus
  statusReason: string
  closeReason: string
}

// Reactive so an appointment added through the popup shows up in the table.
export const appointmentsState = reactive({
  updatedAt: '12.08.2026',
  hasBlocking: false,
  list: [
    { date: '17.08.2026', type: 'ראשוני', name: 'ראיון קבלה', topic: 'מדעי המחשב', status: 'open', statusReason: 'פתוח', closeReason: '-' },
    { date: '17.08.2026', type: 'מתקדם', name: 'מבחן התאמה ממוחשב', topic: 'הנדסת תוכנה', status: 'open', statusReason: 'פתוח', closeReason: '-' },
    { date: '17.08.2026', type: 'מתקדם', name: 'ראיון קבלה כללי', topic: 'עבודה סוציאלית', status: 'required', statusReason: 'סיבה', closeReason: '-' },
    { date: '17.08.2026', type: 'ראשוני', name: 'יום היכרות לחוג', topic: 'תוכנית מצטיינים', status: 'attended', statusReason: 'הגיע', closeReason: '-' },
    { date: '17.08.2026', type: 'ראשוני', name: 'מדעי המחשב', topic: 'מערכות מידע', status: 'absent', statusReason: 'לא הגיע', closeReason: '-' },
    { date: '17.08.2026', type: 'ראשוני', name: 'יום היכרות לחוג', topic: 'תוכנית מצטיינים', status: 'required', statusReason: 'השלמת מסמכים', closeReason: '-' },
    { date: '17.08.2026', type: 'מתקדם', name: 'יום היכרות לחוג', topic: 'תוכנית מצטיינים', status: 'cancelled', statusReason: 'תאריך נדחה', closeReason: '-' },
    { date: '17.08.2026', type: 'ראשוני', name: 'יום היכרות לחוג', topic: 'ראיון קבלה', status: 'open', statusReason: 'פתוח', closeReason: '-' },
  ] as Appointment[],
})

export interface SortingOption {
  code: string
  name: string
  kind: 'ראשוני' | 'מתקדם'
  blocking?: boolean
  shortName: string
}

export const sortingOptions: SortingOption[] = [
  { code: '26322200', name: 'מבחן התאמה מרחוק', kind: 'ראשוני', shortName: 'מבחן התאמה' },
  { code: '26322201', name: 'מבחן התאמה מרחוק', kind: 'ראשוני', shortName: 'מבחן התאמה' },
  { code: '00001122', name: 'ועדת קבלה', kind: 'מתקדם', blocking: true, shortName: 'ועדת קבלה' },
  { code: '66372890', name: 'תוכנית מצטיינים', kind: 'ראשוני', shortName: 'מצטיינים' },
  { code: '66372891', name: 'תוכנית מצטיינים', kind: 'ראשוני', shortName: 'מצטיינים' },
  { code: '66372892', name: 'תוכנית מצטיינים', kind: 'ראשוני', shortName: 'מצטיינים' },
]

export const timeSlots = [
  '08:00 - 09:00',
  '09:00 - 10:00',
  '10:00 - 11:00',
  '11:00 - 12:00',
  '12:00 - 13:00',
  '13:00 - 14:00',
  '14:00 - 15:00',
  '15:00 - 16:00',
  '16:00 - 17:00',
]
