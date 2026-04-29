import { useEffect, useRef, useState } from 'react'
import styles from './Contact.module.css'

export default function Contact() {
  const rootRef = useRef<HTMLDivElement>(null)
  const [sent, setSent] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', message: '' })

  useEffect(() => {
    const els = rootRef.current?.querySelectorAll('[data-fade]')
    if (!els) return
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) (e.target as HTMLElement).classList.add(styles.visible)
      })
    }, { threshold: 0.1 })
    els.forEach(el => io.observe(el))
    return () => io.disconnect()
  }, [])

  const handleSubmit = () => {
    if (!form.name || !form.email || !form.message) return
    // In production, wire this to EmailJS / Formspree / your API
    setSent(true)
  }

  return (
    <div className={styles.root} ref={rootRef}>
      <div className={styles.bg} aria-hidden>
        <div className={styles.line} style={{ top: '20%', right: '-5%', width: '55%', transform: 'rotate(8deg)' }} />
        <div className={styles.line} style={{ bottom: '25%', left: '-5%', width: '40%', transform: 'rotate(-6deg)' }} />
        <div className={styles.circle} style={{ top: '-80px', left: '10%', width: '300px', height: '300px' }} />
        <div className={styles.circle} style={{ bottom: '-60px', right: '8%', width: '240px', height: '240px' }} />
      </div>

      <div className={styles.container}>
        <div className={styles.header} data-fade>
          <span className={styles.sectionTag}>// contact</span>
          <h1 className={styles.heading}>Let's work together.</h1>
          <p className={styles.subText}>
            Available for full-time roles and select freelance projects.
            Drop me a message and I'll get back within 24h.
          </p>
        </div>

        <div className={styles.grid}>
          {/* Contact info */}
          <div className={styles.infoCol} data-fade>
            <div className={styles.infoCard}>
              <div className={styles.statusRow}>
                <span className={styles.dot} />
                <span className={styles.statusText}>Available for opportunities</span>
              </div>
            </div>

            <div className={styles.links}>
              <a href="mailto:rushibarawkar98@gmail.com" className={styles.link} data-hover>
                <span className={styles.linkIcon}>✉</span>
                <span className={styles.linkLabel}>rushibarawkar98@gmail.com</span>
              </a>
              <a href="https://in.linkedin.com/in/rushikesh-barawkar-b8458b201" target="_blank" rel="noopener noreferrer" className={styles.link} data-hover>
                <span className={styles.linkIcon}>in</span>
                <span className={styles.linkLabel}>linkedin.com/in/rushikesh-barawkar</span>
              </a>
              <a href="tel:+917757900609" className={styles.link} data-hover>
                <span className={styles.linkIcon}>☎</span>
                <span className={styles.linkLabel}>+91 77579 00609</span>
              </a>
            </div>

            <div className={styles.location}>
              <span className={styles.locationPin}>📍</span>
              <span>Pune, Maharashtra, India</span>
            </div>
          </div>

          {/* Form */}
          <div className={styles.formCol} data-fade>
            {sent ? (
              <div className={styles.successBox}>
                <div className={styles.successIcon}>✓</div>
                <p className={styles.successText}>Message received. I'll be in touch soon.</p>
              </div>
            ) : (
              <div className={styles.form}>
                <div className={styles.fieldGroup}>
                  <label className={styles.label}>Name</label>
                  <input
                    className={styles.input}
                    placeholder="Rushikesh"
                    value={form.name}
                    onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                  />
                </div>
                <div className={styles.fieldGroup}>
                  <label className={styles.label}>Email</label>
                  <input
                    className={styles.input}
                    type="email"
                    placeholder="you@company.com"
                    value={form.email}
                    onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                  />
                </div>
                <div className={styles.fieldGroup}>
                  <label className={styles.label}>Message</label>
                  <textarea
                    className={styles.textarea}
                    placeholder="Hi Rushi, I'd love to discuss..."
                    rows={5}
                    value={form.message}
                    onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
                  />
                </div>
                <button className={styles.submitBtn} data-hover onClick={handleSubmit}>
                  Send message →
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
