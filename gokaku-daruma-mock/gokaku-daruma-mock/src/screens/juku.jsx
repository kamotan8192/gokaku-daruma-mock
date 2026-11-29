import { useState } from 'react'
import { Screen, Icon } from '../ui.jsx'
import { useNav } from '../nav.js'
import { DAYS, payFor, yen } from '../data.js'

/* ① 欠員を登録 */
export function Vacancy() {
  const nav = useNav()
  const [day, setDay] = useState(28)
  const rate = DAYS.find((x) => x.d === day).rate

  const submit = () => {
    nav.toast('募集を始めました')
    nav.go('job', 900)
  }

  return (
    <Screen
      title="欠員を登録"
      app="juku"
      tab="post"
      footer={
        <>
          <div className="pay-row">
            <span className="pay-label">お支払い（手数料{rate}%）</span>
            <span className="pay-amount" key={rate}>{yen(payFor(rate))}</span>
          </div>
          <button className="btn btn-primary" onClick={submit}>募集する</button>
        </>
      }
    >
      <section className="card cal">
        <div className="cal-month">2026年11月</div>
        <div className="cal-grid">
          {DAYS.map((x) => (
            <div key={x.d} className="cal-col">
              <div className="cal-w">{x.w}</div>
              {x.rate ? (
                <button
                  className={'cal-d' + (day === x.d ? ' is-on' : '') + ' r' + x.rate}
                  onClick={() => setDay(x.d)}
                >
                  <span className="cal-num">{x.d}</span>
                  <span className="cal-rate">{x.rate}%</span>
                </button>
              ) : (
                <div className="cal-d is-past">
                  <span className="cal-num">{x.d}</span>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      <section className="card rows">
        <div className="row"><span className="row-k">時間</span><span className="row-v">18:00〜21:00</span></div>
        <div className="row"><span className="row-k">教科・学年</span><span className="row-v">中3 数学</span></div>
        <div className="row"><span className="row-k">形式</span><span className="row-v">1対2</span></div>
        <div className="row">
          <span className="row-k">条件</span>
          <span className="row-v row-chips">
            <span className="chip">高校受験の経験</span>
            <span className="link-red">＋追加</span>
          </span>
        </div>
      </section>
    </Screen>
  )
}

/* ② 講師が決まりました */
export function Decided() {
  const nav = useNav()
  const publish = () => {
    nav.toast('引継ぎシートを公開しました')
    nav.go('sheet', 900)
  }
  return (
    <Screen
      title="講師が決まりました"
      app="juku"
      tab="post"
      footer={
        <>
          <button className="btn btn-primary" onClick={publish}>引継ぎシートを公開する</button>
          <div className="btn-pair">
            <button className="btn btn-outline" onClick={() => nav.toast('代講のお知らせを保護者に送りました')}>保護者に知らせる</button>
            <button className="btn btn-outline">メッセージ</button>
          </div>
        </>
      }
    >
      <p className="sub-center">11月28日（土）18:00〜21:00・中3 数学</p>
      <section className="card tutor-card">
        <div className="avatar avatar-lg">山</div>
        <div className="tutor-name">山本 翔太</div>
        <div className="tutor-desc">個別指導2年・高校受験の数学</div>
        <div className="tutor-meta">
          <span className="ok">✓ 審査済み</span>
          <span>★ 4.8</span>
          <span>勤務24回</span>
        </div>
        <button className="link-red link-btn" onClick={() => nav.go('profile')}>プロフィールを見る ›</button>
      </section>
    </Screen>
  )
}

/* ③ 講師のプロフィール */
export function Profile() {
  return (
    <Screen
      title="山本 翔太"
      app="juku"
      tab="tutor"
      footer={<button className="btn btn-outline">長期雇用のオファーを送る</button>}
    >
      <div className="prof-head">
        <div className="avatar avatar-md">山</div>
        <div>
          <div className="prof-school">〇〇大学 理学部3年</div>
          <div className="prof-sub">数学・理科／中1〜高1</div>
        </div>
      </div>
      <div className="stats">
        <div className="stat"><b>24</b><span>授業</span></div>
        <div className="stat"><b>100%</b><span>出勤率</span></div>
        <div className="stat"><b>★4.8</b><span>評価</span></div>
      </div>
      <section className="card rows">
        <div className="row"><span className="row-k">指導歴</span><span className="row-v">個別指導塾 2年</span></div>
        <div className="row"><span className="row-k">担当したこと</span><span className="row-v">中学数学・高校受験</span></div>
        <div className="row"><span className="row-k">中学受験の指導</span><span className="row-v">あり（算数）</span></div>
        <div className="row"><span className="row-k">本人の中学受験</span><span className="row-v">あり</span></div>
        <div className="row"><span className="row-k">この教室で</span><span className="row-v">2回</span></div>
      </section>
      <section className="card pad">
        <div className="card-h">この教室の評価</div>
        <p className="body-text">図を使った説明で、生徒が自分で解けるようになっていました。</p>
        <div className="muted small">11月</div>
      </section>
    </Screen>
  )
}

/* ④ 本人確認 */
export function Checkin() {
  const nav = useNav()
  const ok = () => {
    nav.toast('本人確認しました')
    nav.go('report', 900)
  }
  return (
    <Screen
      title="本人確認"
      app="juku"
      tab="home"
      footer={
        <>
          <button className="btn btn-primary" onClick={ok}>本人です</button>
          <button className="text-link" onClick={() => nav.toast('教室長に確認の連絡をしました')}>写真と違う</button>
        </>
      }
    >
      <p className="sub-center">今日 18:00〜 中3 数学</p>
      <section className="card id-card">
        <div className="id-photo">{Icon.avatar(110)}</div>
        <div className="tutor-name">山本 翔太</div>
      </section>
    </Screen>
  )
}

/* ⑤ 届いた報告書 */
export function Inbox() {
  const nav = useNav()
  const [done, setDone] = useState(false)
  const [saved, setSaved] = useState(false)

  return (
    <Screen title="届いた報告書" app="juku" tab="home" bodyClass="compact">
      <div className="inbox-head">
        <div className="inbox-name">K.Sさん・中3数学</div>
        <div className="muted small">11/28（土）18:00〜19:30・山本先生（代講）→ 高橋先生（担当）にも届いています</div>
      </div>

      {done ? (
        <section className="card alert alert-done">✓ 対応済みにしました</section>
      ) : (
        <section className="card alert">
          <div className="alert-h">対応が必要 1件</div>
          <p className="body-text">保護者から「併願優遇の内申はいくつ必要か」という質問を、生徒が預かっています</p>
          <div className="alert-btns">
            <button className="btn btn-dark btn-sm" onClick={() => nav.toast('保護者へのメッセージを開きます')}>保護者に連絡する</button>
            <button className="btn btn-outline btn-sm" onClick={() => setDone(true)}>対応済み</button>
          </div>
        </section>
      )}

      <section className="card pad">
        <div className="sec-h">今日の授業</div>
        <p className="body-text">ワーク p.55〜58。宿題3問中2問正解、練習10〜13を演習。p.59の応用は次回へ</p>
        <div className="lv-list">
          <div className="lv"><span>表から変化の割合を求める</span><b className="lv-ok">できた</b></div>
          <div className="lv"><span>一次関数との違い</span><b className="lv-mid">もう少し</b></div>
          <div className="lv"><span>2点の値から式で求める</span><b className="lv-ng">まだ</b></div>
        </div>
        <p className="body-text muted">様子：よく集中。部活の話のあとは自分から質問した</p>
        <div className="link-red">報告書をすべて見る ›</div>
      </section>

      <section className="card pad">
        <div className="sec-h">次回の引継ぎシート（12/2・高橋先生）</div>
        <dl className="kv">
          <dt>前回やったこと</dt><dd>p.55〜58（練習10〜13）</dd>
          <dt>今回の範囲</dt><dd>練習13のやり直し → p.59 応用①②</dd>
          <dt>宿題</dt><dd>p.58 練習14・15</dd>
        </dl>
        <div className="ai-box">
          <div className="ai-box-h">つまずき（AIの更新案）</div>
          <p>「表では一定でないと分かるが、文章題になると一定として計算してしまう」</p>
        </div>
        <div className="btn-row">
          <button
            className={'btn btn-primary btn-sm grow' + (saved ? ' is-saved' : '')}
            onClick={() => { setSaved(true); nav.toast('下書きを保存しました') }}
          >
            {saved ? '下書きを保存しました' : 'この内容で下書きを保存'}
          </button>
          <button className="btn btn-outline btn-sm">直す</button>
        </div>
      </section>

      <button className="btn btn-outline btn-block-card">山本先生を評価する</button>
    </Screen>
  )
}
