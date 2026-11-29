// 録画用の固定データ。数字を直すときはここだけ触ればよい
export const HOURLY = 2000 // 時給
export const HOURS = 3 // 18:00〜21:00
export const PREP = 500 // 準備手当（一律）
export const BASE = HOURLY * HOURS // 6,000円
export const TEACHER_PAY = BASE + PREP // 講師の賃金 6,500円

// 日付ごとの料率（前日以前ほど低い）
export const DAYS = [
  { d: 22, w: '日' },
  { d: 23, w: '月' },
  { d: 24, w: '火' },
  { d: 25, w: '水' },
  { d: 26, w: '木', rate: 40 },
  { d: 27, w: '金', rate: 35 },
  { d: 28, w: '土', rate: 30 },
]

export const payFor = (rate) => TEACHER_PAY + (BASE * rate) / 100
export const yen = (n) => n.toLocaleString('ja-JP') + '円'
