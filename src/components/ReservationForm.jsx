import { useState } from 'react'
import { supabase } from '../lib/supabase'
import './ReservationForm.css'

const LINE_URL = import.meta.env.VITE_LINE_URL || '#'
const PHONE = import.meta.env.VITE_PHONE || '0X-XXXX-XXXX'

const TIME_SLOTS = ['09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00', '19:00']

export default function ReservationForm() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    date1: '',
    time1: '',
    date2: '',
    time2: '',
    message: '',
  })
  const [status, setStatus] = useState('idle') // idle | loading | success | error

  const handleChange = (e) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!form.name || !form.email) return

    setStatus('loading')
    try {
      const { error } = await supabase.from('reservations').insert([{
        name: form.name,
        email: form.email,
        phone: form.phone || null,
        date1: form.date1 || null,
        time1: form.time1 || null,
        date2: form.date2 || null,
        time2: form.time2 || null,
        message: form.message || null,
      }])

      if (error) throw error
      setStatus('success')
      setForm({ name: '', email: '', phone: '', date1: '', time1: '', date2: '', time2: '', message: '' })
    } catch (err) {
      console.error(err)
      setStatus('error')
    }
  }

  return (
    <section id="reservation" className="reservation-section">
      <div className="reservation-inner">
        <div className="reservation-header fade-up">
          <div className="section-label">Reservation</div>
          <h2 className="section-title">ご予約・お問い合わせ</h2>
          <div className="gold-line" />
          <p className="section-desc">
            無理な勧誘は一切ございません。<br />
            安心してカウンセリングをご予約ください。
          </p>
        </div>

        {/* Contact options */}
        <div className="contact-options fade-up delay-1">
          <a href={`tel:${PHONE.replace(/-/g, '')}`} className="contact-option contact-phone">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
              <path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1-9.4 0-17-7.6-17-17 0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1L6.6 10.8z"/>
            </svg>
            <span>お電話</span>
            <strong>{PHONE}</strong>
          </a>

          <a href={LINE_URL} target="_blank" rel="noopener noreferrer" className="contact-option contact-line">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
              <path d="M19.365 9.863c.349 0 .63.285.63.631 0 .345-.281.63-.63.63H17.61v1.125h1.755c.349 0 .63.283.63.63 0 .344-.281.629-.63.629h-2.386c-.345 0-.627-.285-.627-.629V8.108c0-.345.282-.63.627-.63h2.386c.349 0 .63.285.63.63 0 .349-.281.63-.63.63H17.61v1.125h1.755zm-3.855 3.016c0 .27-.174.51-.432.596-.064.021-.133.031-.199.031-.211 0-.391-.09-.51-.25l-2.443-3.317v2.94c0 .344-.279.629-.631.629-.346 0-.626-.285-.626-.629V8.108c0-.27.173-.51.43-.595.06-.023.136-.033.194-.033.195 0 .375.104.495.254l2.462 3.33V8.108c0-.345.282-.63.63-.63.345 0 .63.285.63.63v4.771zm-5.741 0c0 .344-.282.629-.631.629-.345 0-.627-.285-.627-.629V8.108c0-.345.282-.63.627-.63.349 0 .631.285.631.63v4.771zm-2.466.629H4.917c-.345 0-.63-.285-.63-.629V8.108c0-.345.285-.63.63-.63.348 0 .63.285.63.63v4.141h1.756c.348 0 .629.283.629.63 0 .344-.281.629-.629.629M24 10.314C24 4.943 18.615.572 12 .572S0 4.943 0 10.314c0 4.811 4.27 8.842 10.035 9.608.391.082.923.258 1.058.59.12.301.079.766.038 1.08l-.164 1.02c-.045.301-.24 1.186 1.049.645 1.291-.539 6.916-4.078 9.436-6.975C23.176 14.393 24 12.458 24 10.314"/>
            </svg>
            <span>LINE</span>
            <strong>LINEで相談</strong>
          </a>
        </div>

        {/* Email form */}
        {status === 'success' ? (
          <div className="form-success fade-up">
            <div className="success-icon">✓</div>
            <h3>送信が完了しました</h3>
            <p>ご入力いただいたメールアドレス宛に確認メールをお送りします。<br />2〜3営業日以内にご連絡いたします。</p>
          </div>
        ) : (
          <form className="reservation-form fade-up delay-2" onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-group">
                <label>お名前 <span className="required">必須</span></label>
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="山田 花子"
                  required
                />
              </div>
              <div className="form-group">
                <label>メールアドレス <span className="required">必須</span></label>
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="example@mail.com"
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label>電話番号</label>
              <input
                type="tel"
                name="phone"
                value={form.phone}
                onChange={handleChange}
                placeholder="0X-XXXX-XXXX"
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>第1希望 日付</label>
                <input type="date" name="date1" value={form.date1} onChange={handleChange} />
              </div>
              <div className="form-group">
                <label>第1希望 時間</label>
                <select name="time1" value={form.time1} onChange={handleChange}>
                  <option value="">選択してください</option>
                  {TIME_SLOTS.map(t => <option key={t} value={t}>{t}</option>)}
                </select>
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>第2希望 日付</label>
                <input type="date" name="date2" value={form.date2} onChange={handleChange} />
              </div>
              <div className="form-group">
                <label>第2希望 時間</label>
                <select name="time2" value={form.time2} onChange={handleChange}>
                  <option value="">選択してください</option>
                  {TIME_SLOTS.map(t => <option key={t} value={t}>{t}</option>)}
                </select>
              </div>
            </div>

            <div className="form-group">
              <label>ご質問・ご要望</label>
              <textarea
                name="message"
                value={form.message}
                onChange={handleChange}
                rows={4}
                placeholder="ご自由にご記入ください"
              />
            </div>

            {status === 'error' && (
              <div className="form-error">
                送信に失敗しました。内容を確認の上、再度お試しください。
              </div>
            )}

            <button type="submit" className="btn-primary submit-btn" disabled={status === 'loading'}>
              {status === 'loading' ? '送信中...' : '送信する'}
              {status !== 'loading' && (
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M2 21l21-9L2 3v7l15 2-15 2v7z"/>
                </svg>
              )}
            </button>
          </form>
        )}
      </div>
    </section>
  )
}
