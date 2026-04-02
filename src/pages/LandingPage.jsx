import { useEffect, useState } from 'react'
import './LandingPage.css'

const PHONE = import.meta.env.VITE_PHONE || '043-377-0286'
const LINE_URL = import.meta.env.VITE_LINE_URL || 'https://page.line.me/986reqmw'

const SALON = {
  name: 'ラ・ミニョン',
  subtitle: 'ダイエットサロン / 千葉市花見川区',
  tagline: '無理なく理想の体型に！',
  subTagline: '耳ツボダイエット専門サロン。\n3ヶ月の短期集中で、健康的に痩せられます。',
  problems: [
    '食事制限がつらくて続かない',
    '忙しくて運動する時間がない',
    'リバウンドを繰り返している',
  ],
  solutionName: '耳ツボダイエット',
  stats: [
    { num: '3ヶ月', label: '短期集中プログラム' },
    { num: '-10kg', label: '以上目指せる' },
    { num: '30年', label: '以上の実績ある痩身法' },
  ],
  cases: [
    {
      result: '-9.2kg 達成',
      title: '体も軽くなり、本当に良かった！',
      text: '半信半疑でスタートいたしましたが、目標体重を大幅にクリアして終了できました。体も軽く洋服で苦しい思いをしなくなり、本当に良かった！',
      person: 'K様 女性',
      before: '/images/case_1_image_1.webp',
      after: '/images/case_1_image_2.webp',
    },
    {
      result: '-13.0kg 達成',
      title: '食べて痩せられました！',
      text: '食べるのが大好きな私でしたので食べてやせられるのは抵抗なく続けられました。2ヶ月たった時に写真を見せてその違いにおどろいていました。',
      person: 'H様 50代 女性',
      before: '/images/case_2_image_1.webp',
      after: '/images/case_2_image_2.webp',
    },
    {
      result: '-10.6kg 達成',
      title: 'お洒落を楽しむ事ができた！',
      text: '10年前の洋服が着れたり、お洒落を楽しむ事ができて。さらに！ただ痩せるのではなく、健康的に痩せました。自信を持って皆様にもお勧めできます。',
      person: 'Y様 40代 女性',
      before: '/images/case_3_image_1.webp',
      after: '/images/case_3_image_2.webp',
    },
  ],
  offer: {
    badge: '今月 先着10名様限定',
    title: '耳ツボダイエット\nカウンセリング＆施術体験',
    original: '通常 3,080円',
    price: '無料',
    desc: 'カウンセリングではあなたのお悩みや生活習慣などをお聞きし、体重、体脂肪などの測定を行います。その後、あなたに合ったダイエット方法をご提案します。',
  },
  features: [
    {
      num: '01',
      title: '短期間で理想の体型に',
      desc: '耳ツボのやさしい刺激と食事・生活習慣の改善で、短期間で理想の体型に。',
    },
    {
      num: '02',
      title: '食べながら痩せる食事法',
      desc: '３食しっかり食べながら、必要な栄養素を上手に摂る食事法をプロが丁寧にアドバイス。',
    },
    {
      num: '03',
      title: '運動が苦手でも大丈夫',
      desc: 'ジム通いや激しい運動が苦手な方でも無理なく始められるので、安心して理想の体型に。',
    },
  ],
  media: 'テレビ埼玉「ガールズハッピースタイル」でヘルシー耳つぼダイエットが紹介されました！',
  faq: [
    {
      q: 'カウンセリングの内容は？',
      a: 'あなたのお悩みや生活習慣などをお聞きし、体重、体脂肪などを測定します。その後、あなたに合ったダイエット方法をご提案します。',
    },
    {
      q: '本当に痩せられますか？',
      a: 'お一人お一人の悩みや目標に合わせたマンツーマンのサポートで、多くの成功実績のあるダイエット法なので、安心して目標体重を目指せます。',
    },
    {
      q: 'ダイエット期間や費用は？',
      a: 'ダイエットの期間や費用は、個人の体質や目標によっても変わります。カウンセリング時に目標体重に応じたプランをご提案しますので、お気軽にご相談ください。',
    },
    {
      q: '無理な勧誘はありますか？',
      a: '無理な勧誘は一切ございません。安心してカウンセリングをご予約ください。まずはお気軽にお問い合わせください。',
    },
  ],
  staff: {
    name: '種村 和代',
    role: '代表',
    certs: '痩身カウンセラー（日本痩身医学協会）\n日本成人病予防協会　健康管理士一般指導員\n生活習慣病予防アドバイザー\nDNA遺伝子ビューティーアドバイザー認定',
    bio: '耳ツボダイエットでは、リバウンドしにくい健康的なダイエットができます。お悩みや、ご不安を解消するカウンセリングを行っていますので、1人で悩まずご相談ください。',
  },
  access: {
    address: '千葉県 千葉市花見川区 幕張町５丁目３７５−１１',
    hours: '09:30 〜 20:00',
    closed: '日曜・祝日',
    nearest: '幕張駅 徒歩12分',
    parking: '駐車場1台あり',
    payments: '現金 / VISA / Mastercard',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=ラ・ミニョン+千葉市花見川区+幕張町5丁目375-11',
  },
}

function FAQItem({ q, a }) {
  const [open, setOpen] = useState(false)
  return (
    <div className={`faq-item ${open ? 'open' : ''}`}>
      <button className="faq-q" onClick={() => setOpen(!open)}>
        <span className="faq-q-label">Q</span>
        <p>{q}</p>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" className="faq-arrow">
          <path d="M7 10l5 5 5-5z"/>
        </svg>
      </button>
      {open && (
        <div className="faq-a">
          <span className="faq-a-label">A</span>
          <p>{a}</p>
        </div>
      )}
    </div>
  )
}

export default function LandingPage() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach(e => {
        if (e.isIntersecting) e.target.classList.add('visible')
      }),
      { threshold: 0.1 }
    )
    document.querySelectorAll('.fade-up').forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <main>
      {/* HERO */}
      <section id="top" className="hero-section">
        <div className="hero-bg" style={{ backgroundImage: 'url(/images/business_image_1.webp)' }} />
        <div className="hero-content">
          <p className="hero-lead">食べながら、運動せずに、<br />3ヶ月で体が変わる。</p>
          <div className="gold-line" />
          <p className="hero-sub">{SALON.subTagline}</p>
          <div className="hero-limited-badge">今月限定 先着10名様 カウンセリング無料</div>
          <a href="#reservation" className="btn-primary hero-btn-main">
            無料カウンセリングを予約する
          </a>
        </div>
        <div className="hero-scroll-hint">
          <span>scroll</span>
          <div className="hero-scroll-line" />
        </div>
      </section>

      {/* PROBLEM */}
      <section id="problem" className="problem-section">
        <div className="problem-inner problem-inner--with-img">
          <div className="problem-text-col">
            <div className="fade-up">
              <div className="section-label">Problem</div>
              <h2 className="section-title">こんなお悩み<br />ありませんか？</h2>
              <div className="gold-line left" />
            </div>
            <ul className="problem-list">
              {SALON.problems.map((p, i) => (
                <li key={i} className={`problem-item fade-up delay-${i + 1}`}>
                  <span className="x-icon">✗</span>
                  {p}
                </li>
              ))}
            </ul>
            <div className="problem-solution fade-up">
              <div className="arrow-down" />
              <div className="solution-label">
                <strong>{SALON.solutionName}</strong>で解決
              </div>
            </div>
          </div>
          <div className="problem-img-col fade-up delay-2">
            <img src="/images/problem_image.webp" alt="お悩み" className="problem-img" />
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="stats-section">
        <div className="stats-inner">
          {SALON.stats.map((s, i) => (
            <div key={i} className={`stat-item fade-up delay-${i + 1}`}>
              <div className="stat-num">{s.num}</div>
              <div className="stat-label">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* CASES */}
      <section id="cases" className="cases-section">
        <div className="cases-inner">
          <div className="cases-header fade-up">
            <div className="section-label">Success Stories</div>
            <h2 className="section-title">ダイエット成功実例</h2>
            <div className="gold-line" />
          </div>
          <div className="cases-grid">
            {SALON.cases.map((c, i) => (
              <div key={i} className={`case-card fade-up delay-${i + 1}`}>
                <div className="case-images">
                  <div className="case-img-wrap">
                    <img src={c.before} alt="before" className="case-img" />
                    <span className="case-img-label">Before</span>
                  </div>
                  <div className="case-img-arrow">→</div>
                  <div className="case-img-wrap">
                    <img src={c.after} alt="after" className="case-img" />
                    <span className="case-img-label">After</span>
                  </div>
                </div>
                <div className="case-result">{c.result}</div>
                <h3 className="case-title">{c.title}</h3>
                <p className="case-text">{c.text}</p>
                <div className="case-person">（{c.person}）</div>
                <p className="case-disclaimer">効果には個人差があります</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* OFFER */}
      <section id="offer" className="offer-section">
        <div className="offer-inner fade-up">
          <img src="/images/offer_image.webp" alt="キャンペーン" className="offer-img" />
          <div className="offer-badge">{SALON.offer.badge}</div>
          <h2 className="offer-title">{SALON.offer.title}</h2>
          <div className="offer-price-row">
            <span className="offer-original">{SALON.offer.original}</span>
            <span className="offer-arrow-txt">→</span>
            <span className="offer-new">{SALON.offer.price}！</span>
          </div>
          <p className="offer-desc">{SALON.offer.desc}</p>
          <a href="#reservation" className="btn-primary offer-cta">今すぐ予約する</a>
        </div>
      </section>

      {/* FEATURES */}
      <section id="features" className="features-section">
        <div className="features-inner">
          <div className="features-header fade-up">
            <div className="section-label">Features</div>
            <h2 className="section-title">耳ツボダイエット<br /><em>3つの特徴</em></h2>
            <div className="gold-line" />
          </div>
          <div className="features-grid">
            {SALON.features.map((f, i) => (
              <div key={i} className={`feature-card fade-up delay-${i + 1}`}>
                <div className="feature-num">{f.num}</div>
                <h3 className="feature-title">{f.title}</h3>
                <p className="feature-desc">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MEDIA */}
      <section className="media-section">
        <div className="media-inner fade-up">
          <div className="media-tv-icon">📺</div>
          <div>
            <div className="media-label">TVで紹介されました</div>
            <p className="media-text">{SALON.media}</p>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="faq-section">
        <div className="faq-inner">
          <div className="faq-header fade-up">
            <div className="section-label">FAQ</div>
            <h2 className="section-title">よくある質問</h2>
            <div className="gold-line" />
          </div>
          <div className="faq-list fade-up delay-1">
            {SALON.faq.map((item, i) => (
              <FAQItem key={i} q={item.q} a={item.a} />
            ))}
          </div>
        </div>
      </section>

      {/* STAFF */}
      <section id="staff" className="staff-section">
        <div className="staff-inner">
          <div className="staff-info fade-up">
            <div className="section-label">Staff</div>
            <h2 className="section-title">スタッフ紹介</h2>
            <div className="gold-line left" />
            <div className="staff-role">{SALON.staff.role}</div>
            <h3 className="staff-name">{SALON.staff.name}</h3>
            <p className="staff-certs">{SALON.staff.certs}</p>
            <p className="staff-bio">{SALON.staff.bio}</p>
          </div>
          <div className="staff-photo-box fade-up delay-1">
            <img src="/images/staff_image.webp" alt={SALON.staff.name} className="staff-photo" />
          </div>
        </div>
      </section>

      {/* ACCESS */}
      <section id="access" className="access-section">
        <div className="access-inner">
          <div className="access-info fade-up">
            <div className="section-label">Access</div>
            <h2 className="section-title">店舗情報</h2>
            <div className="gold-line left" />
            <dl className="access-list">
              {[
                ['店舗名', SALON.name],
                ['住所', SALON.access.address],
                ['電話', PHONE],
                ['営業時間', SALON.access.hours],
                ['定休日', SALON.access.closed],
                ['アクセス', SALON.access.nearest],
                ['駐車場', SALON.access.parking],
                ['お支払い', SALON.access.payments],
              ].map(([dt, dd]) => (
                <div key={dt} className="access-row">
                  <dt>{dt}</dt>
                  <dd>
                    {dt === '電話'
                      ? <a href={`tel:${String(dd).replace(/-/g,'')}`}>{dd}</a>
                      : dd}
                  </dd>
                </div>
              ))}
            </dl>
            <a href={SALON.access.mapUrl} target="_blank" rel="noopener noreferrer" className="btn-outline map-btn">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
              </svg>
              Googleマップで見る
            </a>
          </div>
          <div className="access-map-wrap fade-up delay-1">
            <iframe
              src="https://maps.google.com/maps?q=35.6612,140.0264&z=15&output=embed"
              width="100%"
              height="360"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              title="ラ・ミニョン 地図"
            />
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <p className="footer-name">{SALON.name}</p>
        <p className="footer-sub">{SALON.subtitle}</p>
        <div className="footer-links">
          <a href="#">プライバシーポリシー</a>
          <span>／</span>
          <a href="#">サイトポリシー</a>
        </div>
        <p className="footer-copy">© {new Date().getFullYear()} {SALON.name} All Rights Reserved.</p>
      </footer>
    </main>
  )
}
