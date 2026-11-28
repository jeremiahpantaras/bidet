import raw from './photos.json'

export type Photo = {
  id: string
  src: string
  sm: string
  w: number
  h: number
  tint: string
}

export const photos = raw as Photo[]
const byId = new Map(photos.map((p) => [p.id, p]))

export function get(id: string): Photo {
  const p = byId.get(id)
  if (!p) throw new Error(`Missing photo: ${id}`)
  return p
}
const ids = (...list: string[]) => list.map(get)
const img = (...nums: number[]) => nums.map((n) => get(`img_${n}`))
const imgRange = (from: number, to: number) =>
  photos.filter((p) => {
    const n = Number(p.id.replace('img_', ''))
    return p.id.startsWith('img_') && n >= from && n <= to
  })

/* ───────────────────────────── Edit these words ───────────────────────────── */

export const names = {
  /** Her name. */
  to: 'Laiza',
  /** What you call her. */
  nick: 'Katkat',
  pet: 'Kitty',
  /** Your name, for the signature. */
  from: 'Jeremiah',
}

/** Placeholder — rewrite this in your own words. Wrap a word in *stars* to make it pink. */
export const letter = `Happy birthday, ${names.pet}. I went through every one of these photos and kept stopping at the same thing — you, mid-laugh, a little blurry because I couldn't hold the camera still. Thank you for the matching ties and the lake, the smoke and the sun, the field we ran across, and the day you showed up just to stand next to me. I don't need a perfect picture. I just want *more* *of* *these*, *with* *you*, for as long as you'll let me.`

/* ─────────────────────────────── The chapters ─────────────────────────────── */

export const chapters = {
  studio: {
    no: '01',
    kicker: 'In uniform',
    title: ['Matching ties,', 'mismatched poses.'],
    caption: 'The first time someone else held the camera, and we still couldn’t stop laughing.',
    photos: ids(
      '1-18677', '1-18678_2', '1-19563', '1-19565', '1-19566', '4-19710', '4-19713',
      '4-19716', '4-19718', '4-19724', '4-19726', '4-19731', '4-19735', '4-19738',
    ),
  },
  campus: {
    no: '02',
    kicker: 'Lanyards & lunch breaks',
    title: ['The way you', 'lean into me.'],
    caption: 'Ordinary days. My favourite kind.',
    hero: get('img_3896'),
    around: img(3889, 3890, 3892, 3893, 3894, 3898),
  },
  park: {
    no: '03',
    kicker: 'Sun, smoke, Sunday',
    title: ['Grill marks', '& golden hour.'],
    caption: 'You, in charge of the fire. Me, in charge of eating.',
    photos: img(4964, 4965, 4967, 4968, 4970, 4971, 4973, 4975, 4977),
  },
  lake: {
    no: '04',
    kicker: 'By the lake',
    title: ['Twenty-five frames', 'of standing still.'],
    caption: 'Scroll slowly. It plays like a little film.',
    frames: imgRange(4997, 5021),
  },
  trees: {
    no: '05',
    kicker: 'Under the trees',
    title: ['Somewhere green,', 'somewhere ours.'],
    photos: img(5029, 5030, 5031, 5033, 5037, 5039, 5040, 5042, 5045),
  },
  field: {
    no: '06',
    kicker: 'Hand in hand',
    title: ['Then we', 'just ran.'],
    frames: imgRange(6113, 6142),
    beats: [
      { at: 0, text: 'walking out' },
      { at: 0.15, text: 'not letting go' },
      { at: 0.64, text: 'a heart, badly made' },
      { at: 0.81, text: 'and then we ran' },
    ],
  },
  grad: {
    no: '07',
    kicker: 'Class of 2026',
    title: ['You were there', 'for this one.'],
    caption: 'Every photo of the day worth keeping has you in it.',
    photos: [...img(6695, 6553, 6690, 6687, 6616, 6694, 6677, 6549, 6691, 6688, 6681), get('untitled')],
  },
  yearbook: {
    no: '08',
    kicker: 'Yearbook',
    title: ['Same frame,', 'every year.'],
    left: ids(
      'yearbook_staff-7503', 'yearbook_staff-7509', 'yearbook_staff-7510',
      'yearbook_staff-7512', 'yearbook_staff-7517', 'yearbook_staff-7519',
    ),
    right: ids(
      'yearbook_staff-10672', 'yearbook_staff-10678', 'yearbook_staff-10682',
      'yearbook_staff-10686', 'yearbook_staff-10689', 'yearbook_staff-10690',
    ),
  },
}

export const heroStack = ids('4-19731', 'img_5022', 'img_6122', 'yearbook_staff-10690', 'img_6695')

export const chapterIndex = [
  { id: 'start', label: 'Happy birthday' },
  { id: 'studio', label: 'In uniform' },
  { id: 'campus', label: 'Lanyards' },
  { id: 'park', label: 'Sunday' },
  { id: 'lake', label: 'The lake' },
  { id: 'trees', label: 'The trees' },
  { id: 'field', label: 'Hand in hand' },
  { id: 'grad', label: 'Class of 2026' },
  { id: 'yearbook', label: 'Yearbook' },
  { id: 'letter', label: 'A letter' },
  { id: 'roll', label: 'The whole roll' },
]
