import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { NavContext } from './nav.js'
import { Vacancy, Decided, Profile, Checkin, Inbox } from './screens/juku.jsx'
import { Job, Reviews, Chat, Sheet, Report, Rate } from './screens/koshi.jsx'

// 録画の台本の順番。長押しで次へ進むのはこの順
export const SCENES = [
  { id: 'vacancy', app: 'juku', label: '【塾】欠員を登録', C: Vacancy },
  { id: 'job', app: 'koshi', label: '【講師】求人', C: Job },
  { id: 'reviews', app: 'koshi', label: '【講師】口コミ', C: Reviews },
  { id: 'decided', app: 'juku', label: '【塾】講師が決まりました', C: Decided },
  { id: 'profile', app: 'juku', label: '【塾】講師のプロフィール', C: Profile },
  { id: 'sheet', app: 'koshi', label: '【講師】引継ぎシート', C: Sheet },
  { id: 'chat', app: 'koshi', label: '【講師】教室長とのメッセージ', C: Chat },
  { id: 'checkin', app: 'juku', label: '【塾】本人確認', C: Checkin },
  { id: 'report', app: 'koshi', label: '【講師】授業の報告（音声入力）', C: Report },
  { id: 'report-done', app: 'koshi', label: '【講師】授業の報告（下書き完成）', C: (p) => <Report {...p} startDone />, hidden: true },
  { id: 'inbox', app: 'juku', label: '【塾】届いた報告書', C: Inbox },
  { id: 'rate', app: 'koshi', label: '【講師】教室を評価', C: Rate },
]
const byId = Object.fromEntries(SCENES.map((s) => [s.id, s]))
const STORY = SCENES.filter((s) => !s.hidden).map((s) => s.id)

const fromHash = () => {
  const id = location.hash.replace(/^#\/?/, '')
  return byId[id] ? id : 'vacancy'
}

export default function App() {
  const [stack, setStack] = useState(() => [fromHash()])
  const [dir, setDir] = useState('push') // push | pop | swap(アプリ切替)
  const [menu, setMenu] = useState(false)
  const [toast, setToast] = useState(null)
  const [nonce, setNonce] = useState(0) // 同じ画面に入り直したときに状態を初期化する
  const timers = useRef([])
  const current = stack[stack.length - 1]

  useEffect(() => {
    const h = '#/' + current
    if (location.hash !== h) history.replaceState(null, '', h)
  }, [current])

  const clearTimers = () => { timers.current.forEach(clearTimeout); timers.current = [] }

  const show = useCallback((to, mode) => {
    setStack((st) => {
      const from = byId[st[st.length - 1]]
      setDir(from.app !== byId[to].app ? 'swap' : mode)
      return mode === 'reset' ? [to] : [...st, to]
    })
    setNonce((n) => n + 1)
  }, [])

  const nav = useMemo(() => ({
    go(to, delay = 0) {
      clearTimers()
      if (delay) timers.current.push(setTimeout(() => show(to, 'push'), delay))
      else show(to, 'push')
    },
    back() {
      clearTimers()
      setStack((st) => {
        if (st.length > 1) {
          const prev = st[st.length - 2]
          setDir(byId[prev].app !== byId[st[st.length - 1]].app ? 'swap' : 'pop')
          return st.slice(0, -1)
        }
        const i = STORY.indexOf(st[0])
        const prev = STORY[Math.max(0, i - 1)]
        setDir(byId[prev].app !== byId[st[0]].app ? 'swap' : 'pop')
        return [prev]
      })
      setNonce((n) => n + 1)
    },
    next() {
      clearTimers()
      setStack((st) => {
        const cur = st[st.length - 1].replace('-done', '')
        const nxt = STORY[(STORY.indexOf(cur) + 1) % STORY.length]
        setDir(byId[nxt].app !== byId[cur].app ? 'swap' : 'push')
        return [...st, nxt]
      })
      setNonce((n) => n + 1)
    },
    jump(to) {
      clearTimers()
      setMenu(false)
      setDir('swap')
      setStack([to])
      setNonce((n) => n + 1)
    },
    openMenu() { setMenu(true) },
    toast(text) {
      setToast({ text, k: Date.now() })
    },
  }), [show])

  useEffect(() => {
    if (!toast) return
    const id = setTimeout(() => setToast(null), 1800)
    return () => clearTimeout(id)
  }, [toast])

  // PCで確認するときの操作：→ 次、← 戻る、M シーン一覧
  useEffect(() => {
    const onKey = (e) => {
      if (e.target.tagName === 'TEXTAREA' || e.target.tagName === 'INPUT') return
      if (e.key === 'ArrowRight') nav.next()
      if (e.key === 'ArrowLeft') nav.back()
      if (e.key === 'm' || e.key === 'M') setMenu((v) => !v)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [nav])

  const Cur = byId[current].C

  return (
    <NavContext.Provider value={nav}>
      <div className="app">
        <div key={current + nonce} className={'stage anim-' + dir}>
          <Cur />
        </div>

        {toast && <div key={toast.k} className="toast" role="status">{toast.text}</div>}

        {menu && (
          <div className="menu-backdrop" onClick={() => setMenu(false)}>
            <div className="menu" onClick={(e) => e.stopPropagation()}>
              <div className="menu-h">シーンへ移動</div>
              {SCENES.map((s) => (
                <button
                  key={s.id}
                  className={'menu-item' + (s.id === current ? ' is-on' : '')}
                  onClick={() => nav.jump(s.id)}
                >
                  {s.label}
                </button>
              ))}
              <p className="menu-note">ヘッダーのタイトルを長押しで次のシーン、3回タップでこの一覧</p>
            </div>
          </div>
        )}
      </div>
    </NavContext.Provider>
  )
}
