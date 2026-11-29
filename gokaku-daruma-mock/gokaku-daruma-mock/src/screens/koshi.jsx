import { useEffect, useRef, useState } from 'react'
import { Screen, Icon, Stars } from '../ui.jsx'
import { useNav } from '../nav.js'
import { SHEETS } from './sheetData.js'

/* ⑥ 求人 */
export function Job() {
  const nav = useNav()
  const [applied, setApplied] = useState(false)
  const apply = () => {
    if (applied) return
    setApplied(true)
    nav.toast('応募しました。先着で決まりました')
    nav.go('decided', 1100)
  }
  return (
    <Screen
      title="求人"
      app="koshi"
      tab="search"
      bodyClass="flush"
      footer={
        <div className="btn-row">
          <button className="btn btn-outline btn-icon" aria-label="教室に質問">{Icon.chat(24)}</button>
          <button className={'btn btn-primary grow' + (applied ? ' is-saved' : '')} onClick={apply}>
            {applied ? '✓ 応募しました' : '応募する'}
          </button>
        </div>
      }
    >
      <div className="hero-photo"><span className="photo-count">1 / 4</span></div>
      <div className="job-head">
        <div className="muted">個別指導学院ひばり 南大沢教室</div>
        <div className="job-title">中3 数学・1対2</div>
        <div className="job-date">11月28日（土）18:00〜21:00</div>
        <button className="link-red link-btn job-rating" onClick={() => nav.go('reviews')}>★ 4.6（18件）›</button>
      </div>
      <section className="card map-card">
        <div className="map">
          <div className="road road-h" />
          <div className="road road-v" />
          <div className="map-pin">{Icon.pin()}</div>
        </div>
        <div className="pad">
          <div>南大沢駅 徒歩4分</div>
          <div className="muted">八王子市南大沢〇-〇-〇（仮）</div>
        </div>
      </section>
      <section className="card rows">
        <div className="row"><span className="row-k">賃金</span><span className="row-v big">6,500円</span></div>
        <div className="row"><span className="row-k">交通費・支払日</span><span className="row-v">上限1,000円・12/25</span></div>
      </section>
    </Screen>
  )
}

/* ⑦ 口コミ */
const REVIEWS = [
  { s: 5, who: '大学3年・11月', t: 'シートで前回の範囲が分かり、準備しやすかった。' },
  { s: 4, who: '大学4年・10月', t: 'ビルの入口が少し分かりにくかった。', reply: '教室：入口の写真を追加しました' },
  { s: 5, who: '大学2年・10月', t: '教材の場所がすぐ分かった。' },
]
export function Reviews() {
  return (
    <Screen title="口コミ" app="koshi" tab="search">
      <div className="rv-top">
        <div className="rv-score">4.6</div>
        <div>
          <Stars value={5} size={26} />
          <div className="muted">18件・また働きたい 89%</div>
        </div>
      </div>
      <section className="card pad bars">
        {[['引継ぎ', 4.8], ['教室長', 4.6], ['働きやすさ', 4.4]].map(([k, v]) => (
          <div className="bar-row" key={k}>
            <span className="bar-k">{k}</span>
            <span className="bar"><i style={{ width: (v / 5) * 100 + '%' }} /></span>
            <b>{v}</b>
          </div>
        ))}
      </section>
      <section className="card">
        {REVIEWS.map((r, i) => (
          <div className="rv" key={i}>
            <div className="rv-h"><Stars value={r.s} size={18} /><span className="muted">{r.who}</span></div>
            <p className="body-text">{r.t}</p>
            {r.reply && <div className="rv-reply">{r.reply}</div>}
          </div>
        ))}
      </section>
    </Screen>
  )
}

/* ⑧ 教室長とのメッセージ */
const REPLIES = {
  '出発しました': '気をつけてお越しください。',
  '遅れます': '了解です！',
  '着きました': 'ありがとうございます。3階の受付でお待ちしています。',
}
export function Chat() {
  const [msgs, setMsgs] = useState([
    { day: '11月26日' },
    { me: true, t: '当日は何時に入ればよいですか？' },
    { t: '17:45に3階の受付へお願いします。筆記用具だけで大丈夫です。' },
    { photo: true },
    { day: '11月28日' },
    { me: true, t: '5分ほど遅れます' },
    { t: '了解です！' },
  ])
  const end = useRef(null)
  useEffect(() => { end.current?.scrollIntoView({ behavior: 'smooth', block: 'end' }) }, [msgs])

  const quick = (t) => {
    setMsgs((m) => [...m, { me: true, t }])
    setTimeout(() => setMsgs((m) => [...m, { t: REPLIES[t] }]), 1100)
  }

  return (
    <Screen
      title="佐藤 教室長"
      app="koshi"
      noTabs
      bodyClass="chat"
      footer={
        <>
          <div className="quick">
            {Object.keys(REPLIES).map((t) => (
              <button key={t} className="chip-btn" onClick={() => quick(t)}>{t}</button>
            ))}
          </div>
          <div className="compose">
            <input readOnly placeholder="メッセージ" aria-label="メッセージ" />
            <button className="send" aria-label="送る">{Icon.send()}</button>
          </div>
        </>
      }
    >
      {msgs.map((m, i) =>
        m.day ? (
          <div className="chat-day" key={i}>{m.day}</div>
        ) : m.photo ? (
          <div className="bubble-photo" key={i}><div /></div>
        ) : (
          <div className={'bubble ' + (m.me ? 'me' : 'them')} key={i}>{m.t}</div>
        )
      )}
      <div ref={end} />
    </Screen>
  )
}

/* ⑨ 引継ぎシート */
export function Sheet() {
  const [who, setWho] = useState(0)
  const s = SHEETS[who]
  return (
    <Screen title="引継ぎシート" app="koshi" noTabs bodyClass="compact sheet">
      <div className="seg">
        {SHEETS.map((x, i) => (
          <button key={x.name} className={'seg-b' + (i === who ? ' is-on' : '')} onClick={() => setWho(i)}>
            {x.name}
          </button>
        ))}
      </div>

      <div className="watermark" aria-hidden="true">
        {Array.from({ length: 14 }).map((_, i) => <span key={i}>山本 翔太 11/28 17:40</span>)}
      </div>

      <div key={who} className="sheet-body">
        <section className="card pad">
          <div className="sheet-when">11/28（土）18:00〜19:30・数学・1対2</div>
          <div className="body-text">教材：<b>ひばり中3数学ワーク（2026年度版）</b></div>
          <div className="muted small-plus">教室の棚B-3。解答は教室長の机の右の引き出し</div>
          <div className="muted small">佐藤教室長が公開 11/26 21:10・読む目安 5分</div>
        </section>

        <section className="card pad">
          <div className="sec-h">{s.prev.h}</div>
          <p className="body-text" dangerouslySetInnerHTML={{ __html: s.prev.body }} />
          <p className="body-text"><b>宿題</b>　{s.prev.hw}</p>
        </section>

        <section className="card pad">
          <div className="sec-h">今回の授業</div>
          <div className="goal">
            <p><b>ゴール</b>　{s.now.goal}</p>
            <p><b>範囲</b>　{s.now.range}</p>
            <p><b>優先</b>　{s.now.prio}</p>
          </div>
        </section>

        <section className="card pad">
          <div className="sec-h">到達度</div>
          <div className="lvl"><span className="tag tag-ok">できる</span><p dangerouslySetInnerHTML={{ __html: s.lvl.can }} /></div>
          <div className="lvl">
            <span className="tag tag-ng">つまずき</span>
            <p>{s.lvl.trip}<span className="hint">→ {s.lvl.hint}</span></p>
          </div>
        </section>

        <section className="card pad">
          <div className="sec-h">授業の進め方</div>
          <p className="body-text"><b>いつもの言い方</b>　{s.how.say}</p>
          <p className="body-text"><b>質問のさせ方</b>　{s.how.ask}</p>
        </section>

        <section className="card pad">
          <div className="sec-h">生徒について</div>
          <p className="body-text"><b>接し方</b>　{s.about}</p>
          <div className="goal-box">
            <div className="goal-box-h">目標と受験</div>
            <p>{s.goal.school}</p>
            <p>{s.goal.score}<b>{s.goal.target}</b></p>
          </div>
        </section>
      </div>
    </Screen>
  )
}

/* ⑩ 授業の報告（音声入力 → AI下書き） */
const SPEED = 50 // 1秒進むのにかかる実時間(ms)。1:12 が約3.6秒で終わる
export function Report({ startDone = false }) {
  const nav = useNav()
  const [phase, setPhase] = useState(startDone ? 'done' : 'idle') // idle | rec | draft | done
  const [sec, setSec] = useState(startDone ? 72 : 0)

  useEffect(() => {
    if (phase !== 'rec') return
    const id = setInterval(() => setSec((s) => Math.min(s + 1, 72)), SPEED)
    return () => clearInterval(id)
  }, [phase])

  useEffect(() => {
    if (phase === 'rec' && sec >= 72) stop()
  }, [sec, phase])

  useEffect(() => {
    if (phase !== 'draft') return
    const id = setTimeout(() => setPhase('done'), 1600)
    return () => clearTimeout(id)
  }, [phase])

  function stop() {
    setSec(72)
    setPhase('draft')
  }
  const tapMic = () => {
    if (phase === 'idle') setPhase('rec')
    else if (phase === 'rec') stop()
  }
  const send = () => {
    nav.toast('報告書を送りました')
    nav.go('inbox', 1000)
  }
  const mmss = `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, '0')}`
  const done = phase === 'done'

  return (
    <Screen title="授業の報告" app="koshi" noTabs bodyClass="compact report">
      <section className={'card mic-card is-' + phase}>
        <button className="mic" onClick={tapMic} aria-label={phase === 'rec' ? '話し終わる' : '話しはじめる'}>
          {phase === 'rec' ? <span className="mic-stop" /> : Icon.mic(26)}
        </button>
        <div className="mic-text">
          <div className="mic-h">K.Sさん 11/28 18:00〜19:30</div>
          {phase === 'idle' && <div className="muted">授業の内容を1分ほど話してください。生徒の名前は言わなくて大丈夫です</div>}
          {phase === 'rec' && (
            <div className="rec-line">
              <span className="wave" aria-hidden="true">
                {Array.from({ length: 18 }).map((_, i) => <i key={i} style={{ animationDelay: `${(i * 137) % 900}ms` }} />)}
              </span>
              <span className="rec-time">{mmss}</span>
            </div>
          )}
          {phase === 'draft' && <div className="muted drafting">名前と学校名を伏せて、下書きを作っています…</div>}
          {done && <div className="muted">1分12秒の話から下書き。確認して直してください</div>}
        </div>
      </section>

      <div className={'draft' + (done ? ' is-done' : '')}>
        <section className="card pad d1">
          <div className="sec-h">やったこと <span className="ai-tag">AI下書き</span></div>
          {done ? (
            <>
              <p className="body-text">ひばり中3数学ワーク p.55〜58（関数 y=ax²・変化の割合）</p>
              <ul className="dots">
                <li>宿題 p.55 練習7〜9の答え合わせ：3問中2問正解。練習9は xの増え方を逆に引いていた</li>
                <li>p.56 例題4で変化の割合の求め方を説明（表で一次関数と比べた）</li>
                <li>練習10〜13を演習。p.59の応用は次回に回した</li>
              </ul>
            </>
          ) : <Skeleton n={3} />}
        </section>

        <section className="card pad d2">
          <div className="sec-h">理解度 <span className="ai-tag">AI下書き</span></div>
          {done ? (
            <>
              <div className="lvl"><span className="tag tag-ok">できた</span><p><b>表から変化の割合を求める</b><br />練習10〜12を3問とも自力で正解</p></div>
              <div className="lvl"><span className="tag tag-mid">もう少し</span><p><b>一次関数との違い</b><br />最初は「傾きと同じで、どこでも一定」と答えた。x=1→2 と 2→3 を表で比べて違うと気づき、自分の言葉で説明できた。ただし練習13の文章題では、また一定として計算した</p></div>
              <div className="lvl"><span className="tag tag-ng">まだ</span><p><b>2点の x の値から式で求める</b><br />練習13で y の値を出す途中で手が止まった。次回の最初に扱いたい</p></div>
            </>
          ) : <Skeleton n={3} />}
        </section>

        <section className="card pad d3">
          <div className="sec-h">宿題・次回 <span className="ai-tag">AI下書き</span></div>
          {done ? <p className="body-text"><b>出した宿題</b>　p.58 練習14・15（表から変化の割合を求める2問）。答え合わせは次回の最初に</p> : <Skeleton n={1} />}
        </section>

        <section className="card pad d4">
          <div className="sec-h">生徒の様子 <span className="ai-tag">AI下書き</span></div>
          {done ? <p className="body-text"><b>よく集中</b>　最初の10分は口数が少なかったが、部活の話のあとは自分から「これ合ってますか」と聞くようになった。解き終わると顔を上げるので、そのときに声をかけると話しやすい</p> : <Skeleton n={2} />}
        </section>

        {done && (
          <>
            <section className="card pad alert d5">
              <div className="alert-h">教室長に確認してほしいこと</div>
              <p className="body-text">授業の後、「併願優遇の内申はいくつ必要か」と聞かれた。分からないと答え、教室長から伝えると話した</p>
            </section>
            <div className="report-meta d5"><span>安全・トラブル：なし</span><span>送り先：高橋先生・佐藤教室長</span></div>
            <button className="btn btn-primary d6" onClick={send}>送る（締め切り 11/29 7:30）</button>
          </>
        )}
      </div>
    </Screen>
  )
}

function Skeleton({ n }) {
  return (
    <div className="skel">
      {Array.from({ length: n }).map((_, i) => <i key={i} style={{ width: `${92 - i * 14}%` }} />)}
    </div>
  )
}

/* ⑪ 教室を評価 */
export function Rate() {
  const nav = useNav()
  const [v, setV] = useState({ a: 5, b: 4, c: 4 })
  const [again, setAgain] = useState(true)
  const [sent, setSent] = useState(false)
  return (
    <Screen
      title="教室を評価"
      app="koshi"
      tab="plan"
      footer={
        <button
          className={'btn btn-primary' + (sent ? ' is-saved' : '')}
          onClick={() => { setSent(true); nav.toast('評価を送りました') }}
        >
          {sent ? '✓ 送りました' : '送る'}
        </button>
      }
    >
      <p className="sub-center">ひばり 南大沢教室</p>
      <section className="card rows">
        {[['a', '引継ぎ'], ['b', '教室長'], ['c', '働きやすさ']].map(([k, label]) => (
          <div className="row row-tall" key={k}>
            <span className="row-k">{label}</span>
            <Stars value={v[k]} size={36} color="#F2C230" onChange={(n) => setV({ ...v, [k]: n })} />
          </div>
        ))}
      </section>
      <div className="q-h">また働きたい？</div>
      <div className="btn-pair">
        <button className={'btn choice' + (again ? ' is-on' : '')} onClick={() => setAgain(true)}>はい</button>
        <button className={'btn choice' + (!again ? ' is-on' : '')} onClick={() => setAgain(false)}>いいえ</button>
      </div>
      <textarea className="card memo" placeholder="ひとこと（任意）" rows={4} />
    </Screen>
  )
}
