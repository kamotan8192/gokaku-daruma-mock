import { useRef } from 'react'
import { useNav } from './nav.js'

/* ---------- アイコン（線画・stroke 2） ---------- */
const P = { fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round' }

export const Icon = {
  back: (s = 24) => (
    <svg width={s} height={s} viewBox="0 0 24 24" {...P} strokeWidth={2.4}><path d="M15 5l-7 7 7 7" /></svg>
  ),
  home: (s = 26) => (
    <svg width={s} height={s} viewBox="0 0 24 24" {...P}><path d="M3.5 10.5L12 3.5l8.5 7V20.5h-17z" /></svg>
  ),
  plus: (s = 26) => (
    <svg width={s} height={s} viewBox="0 0 24 24" {...P} strokeWidth={2.2}><path d="M12 4v16M4 12h16" /></svg>
  ),
  person: (s = 26) => (
    <svg width={s} height={s} viewBox="0 0 24 24" {...P}><circle cx="12" cy="8.5" r="3.8" /><path d="M4.5 20.5c.6-4 3.6-6.2 7.5-6.2s6.9 2.2 7.5 6.2" /></svg>
  ),
  chat: (s = 26) => (
    <svg width={s} height={s} viewBox="0 0 24 24" {...P}><path d="M4 4.5h16v11.5H9.5L5 20v-4H4z" /></svg>
  ),
  search: (s = 26) => (
    <svg width={s} height={s} viewBox="0 0 24 24" {...P} strokeWidth={2.2}><circle cx="10.5" cy="10.5" r="6.5" /><path d="M15.5 15.5L20 20" /></svg>
  ),
  calendar: (s = 26) => (
    <svg width={s} height={s} viewBox="0 0 24 24" {...P}><rect x="3.5" y="5" width="17" height="15" rx="1.5" /><path d="M3.5 10h17M8 3v4M16 3v4" /></svg>
  ),
  send: (s = 24) => (
    <svg width={s} height={s} viewBox="0 0 24 24" {...P}><path d="M21 3L3 10.5l7.5 3L13.5 21z" /><path d="M10.5 13.5L21 3" /></svg>
  ),
  mic: (s = 26) => (
    <svg width={s} height={s} viewBox="0 0 24 24" {...P}><rect x="9" y="3" width="6" height="11" rx="3" /><path d="M5.5 11a6.5 6.5 0 0013 0M12 17.5V21" /></svg>
  ),
  pin: (s = 34) => (
    <svg width={s} height={s} viewBox="0 0 24 24"><path fill="#B2222A" d="M12 2a7 7 0 00-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 00-7-7z" /><circle cx="12" cy="9" r="2.6" fill="#fff" /></svg>
  ),
  avatar: (s = 96) => (
    <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="#A3A3AB" strokeWidth="1.3"><circle cx="12" cy="8.5" r="3.6" /><path d="M5 20c.8-4 3.4-6 7-6s6.2 2 7 6" /></svg>
  ),
}

/* ---------- ヘッダー ----------
   隠し操作：タイトル部分を長押し → 次のシーン ／ 3回タップ → シーン一覧 */
export function Header({ title }) {
  const nav = useNav()
  const timer = useRef(null)
  const long = useRef(false)
  const taps = useRef({ n: 0, t: 0 })

  const down = () => {
    long.current = false
    timer.current = setTimeout(() => {
      long.current = true
      nav.next()
    }, 650)
  }
  const up = () => clearTimeout(timer.current)
  const click = () => {
    if (long.current) return
    const now = Date.now()
    const t = taps.current
    t.n = now - t.t < 450 ? t.n + 1 : 1
    t.t = now
    if (t.n >= 3) {
      t.n = 0
      nav.openMenu()
    }
  }

  return (
    <header className="hdr">
      <button className="hdr-back" aria-label="戻る" onClick={nav.back}>
        {Icon.back()}
      </button>
      <h1
        className="hdr-title"
        onPointerDown={down}
        onPointerUp={up}
        onPointerLeave={up}
        onPointerCancel={up}
        onClick={click}
        onContextMenu={(e) => e.preventDefault()}
      >
        {title}
      </h1>
    </header>
  )
}

/* ---------- タブバー（見た目だけ） ---------- */
const TABS = {
  juku: [
    ['home', 'ホーム', Icon.home],
    ['post', '募集', Icon.plus],
    ['tutor', '講師', Icon.person],
    ['msg', 'メッセージ', Icon.chat],
  ],
  koshi: [
    ['search', 'さがす', Icon.search],
    ['plan', '予定', Icon.calendar],
    ['msg', 'メッセージ', Icon.chat],
    ['me', 'マイページ', Icon.person],
  ],
}

export function TabBar({ app, active }) {
  return (
    <nav className="tabbar">
      {TABS[app].map(([key, label, icon]) => (
        <div key={key} className={'tab' + (key === active ? ' is-on' : '')}>
          {icon()}
          <span>{label}</span>
        </div>
      ))}
    </nav>
  )
}

/* ---------- 画面の骨組み ---------- */
export function Screen({ title, app, tab, footer, children, bodyClass = '', noTabs = false }) {
  return (
    <div className="screen">
      <Header title={title} />
      <main className={'body ' + bodyClass}>{children}</main>
      {footer && <div className="footer">{footer}</div>}
      {!noTabs && <TabBar app={app} active={tab} />}
    </div>
  )
}

export function Stars({ value, size = 20, onChange, color = '#B8860B', empty = '#DCDCE0' }) {
  return (
    <span className="stars" style={{ fontSize: size }}>
      {[1, 2, 3, 4, 5].map((i) => (
        <span
          key={i}
          role={onChange ? 'button' : undefined}
          aria-label={onChange ? `${i}つ星` : undefined}
          onClick={onChange ? () => onChange(i) : undefined}
          style={{ color: i <= value ? color : empty }}
        >
          ★
        </span>
      ))}
    </span>
  )
}
