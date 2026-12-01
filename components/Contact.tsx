'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { FaGithub, FaLinkedin } from 'react-icons/fa'
import { SiLeetcode } from 'react-icons/si'
import {
  LuCheck,
  LuCopy,
  LuMail,
  LuSend,
  LuArrowUpRight,
  LuCircleAlert,
  LuCircleCheck,
} from 'react-icons/lu'
import { SITE_CONFIG } from '@/data/portfolio'
import styles from './Contact.module.css'

interface FormState {
  name: string
  email: string
  message: string
}

interface FormErrors {
  name?: string
  email?: string
  message?: string
}

export default function Contact() {
  const [copied, setCopied] = useState(false)
  const [form, setForm] = useState<FormState>({ name: '', email: '', message: '' })
  const [errors, setErrors] = useState<FormErrors>({})
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'unconfigured' | 'error'>('idle')
  const [feedback, setFeedback] = useState('')

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2200)
    } catch {
      // Clipboard API fallback ignored if unavailable
    }
  }

  const validate = () => {
    const next: FormErrors = {}
    if (!form.name.trim()) next.name = 'Please enter your name.'
    if (!form.email.trim()) {
      next.email = 'Please enter your email address.'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.'
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      next.message = 'Please enter a message of at least 10 characters.'
    }
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(`Portfolio Inquiry from ${form.name.trim() || 'Visitor'}`)
    const body = encodeURIComponent(
      `Name: ${form.name.trim()}\nEmail: ${form.email.trim()}\n\n${form.message.trim()}`
    )
    return `mailto:${SITE_CONFIG.email}?subject=${subject}&body=${body}`
  }

  const buildGmailHref = () => {
    const subject = encodeURIComponent(`Portfolio Inquiry from ${form.name.trim() || 'Visitor'}`)
    const body = encodeURIComponent(
      `Name: ${form.name.trim()}\nEmail: ${form.email.trim()}\n\n${form.message.trim()}`
    )
    return `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(SITE_CONFIG.email)}&su=${subject}&body=${body}`
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!validate()) return

    setStatus('submitting')
    setFeedback('')

    try {
      const res = await fetch('/api/send-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      const data = await res.json()

      if (res.status === 503 && data?.code === 'EMAIL_SERVICE_UNCONFIGURED') {
        setStatus('unconfigured')
        setFeedback(
          'Automated server email delivery is not configured in this environment yet. Use the button below to send this pre-filled message directly in your email app.'
        )
        return
      }

      if (!res.ok) {
        setStatus('error')
        setFeedback(data?.error || 'Unable to send message right now. Please email directly.')
        return
      }

      setStatus('success')
      setFeedback('Message sent successfully. I will get back to you soon!')
      setForm({ name: '', email: '', message: '' })
    } catch {
      setStatus('error')
      setFeedback('Network error while sending. You can email me directly instead.')
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }))
    }
  }

  return (
    <>
      <section id="contact" className={styles.contact}>
        <div className="container">
          <motion.div
            className="section-header"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.5 }}
          >
            <span className="section-eyebrow">06 / Contact</span>
            <h2 className="section-title">Let&apos;s Build Something Intelligent.</h2>
            <p className="section-subtitle">
              Have an interesting AI project, opportunity, or technical challenge? I&apos;d love to connect.
            </p>
          </motion.div>

          <div className={styles.grid}>
            {/* Direct Channels */}
            <motion.div
              className={styles.channelsCol}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.45 }}
            >
              <div className={styles.emailCard}>
                <div className={styles.emailTop}>
                  <span className={styles.emailLabel}>DIRECT EMAIL</span>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className={styles.copyBtn}
                    aria-label="Copy email address"
                  >
                    {copied ? <LuCheck /> : <LuCopy />}
                    <span>{copied ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>

                <a href={`mailto:${SITE_CONFIG.email}`} className={styles.emailValue}>
                  <LuMail />
                  <span>{SITE_CONFIG.email}</span>
                </a>

                <p className={styles.emailHint}>
                  Best for AI/ML engineering roles, project collaborations, or technical discussions.
                </p>
              </div>

              <div className={styles.socialGrid}>
                <a
                  href={SITE_CONFIG.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.socialCard}
                >
                  <FaLinkedin className={styles.socialIcon} />
                  <div>
                    <strong>LinkedIn</strong>
                    <span>Connect professionally</span>
                  </div>
                  <LuArrowUpRight className={styles.extIcon} />
                </a>

                <a
                  href={SITE_CONFIG.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.socialCard}
                >
                  <FaGithub className={styles.socialIcon} />
                  <div>
                    <strong>GitHub</strong>
                    <span>@{SITE_CONFIG.githubUsername}</span>
                  </div>
                  <LuArrowUpRight className={styles.extIcon} />
                </a>

                <a
                  href={SITE_CONFIG.leetcodeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.socialCard}
                >
                  <SiLeetcode className={styles.socialIcon} />
                  <div>
                    <strong>LeetCode</strong>
                    <span>@{SITE_CONFIG.leetcodeUsername}</span>
                  </div>
                  <LuArrowUpRight className={styles.extIcon} />
                </a>
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.div
              className={styles.formCard}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.45, delay: 0.08 }}
            >
              <form onSubmit={handleSubmit} className={styles.form} noValidate>
                <div className={styles.fieldRow}>
                  <div className={styles.field}>
                    <label htmlFor="contact-name" className={styles.label}>
                      Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      placeholder="Your name"
                      value={form.name}
                      onChange={handleChange}
                      className={`${styles.input} ${errors.name ? styles.inputErr : ''}`}
                      disabled={status === 'submitting'}
                    />
                    {errors.name && <span className={styles.errMsg}>{errors.name}</span>}
                  </div>

                  <div className={styles.field}>
                    <label htmlFor="contact-email" className={styles.label}>
                      Email
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      placeholder="you@company.com"
                      value={form.email}
                      onChange={handleChange}
                      className={`${styles.input} ${errors.email ? styles.inputErr : ''}`}
                      disabled={status === 'submitting'}
                    />
                    {errors.email && <span className={styles.errMsg}>{errors.email}</span>}
                  </div>
                </div>

                <div className={styles.field}>
                  <label htmlFor="contact-message" className={styles.label}>
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    placeholder="Tell me about the AI/ML role, project, or collaboration..."
                    value={form.message}
                    onChange={handleChange}
                    className={`${styles.textarea} ${errors.message ? styles.inputErr : ''}`}
                    disabled={status === 'submitting'}
                  />
                  {errors.message && <span className={styles.errMsg}>{errors.message}</span>}
                </div>

                <div className={styles.formActions}>
                  <button
                    type="submit"
                    className={styles.submitBtn}
                    disabled={status === 'submitting'}
                  >
                    <LuSend />
                    <span>{status === 'submitting' ? 'Sending...' : 'Send Message'}</span>
                  </button>
                </div>

                {status === 'success' && (
                  <div className={styles.successBox} role="status">
                    <LuCircleCheck />
                    <span>{feedback}</span>
                  </div>
                )}

                {(status === 'unconfigured' || status === 'error') && (
                  <div className={styles.noticeBox} role="status">
                    <div className={styles.noticeHeader}>
                      <LuCircleAlert />
                      <span>{feedback}</span>
                    </div>
                    <div className={styles.fallbackActions}>
                      <a
                        href={buildGmailHref()}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.mailtoFallback}
                      >
                        <LuMail />
                        <span>Send via Gmail (Browser)</span>
                        <LuArrowUpRight />
                      </a>
                      <a href={buildMailtoHref()} className={styles.mailtoSecondary}>
                        <LuMail />
                        <span>Open Default Mail App</span>
                      </a>
                    </div>
                  </div>
                )}
              </form>
            </motion.div>
          </div>
        </div>
      </section>

      <footer className={styles.footer}>
        <div className={`container ${styles.footerInner}`}>
          <div className={styles.footerBrand}>
            <strong>{SITE_CONFIG.name}</strong>
            <span>{SITE_CONFIG.roleTitle}</span>
          </div>
          <div className={styles.footerMeta}>
            <span>Built with Next.js, TypeScript &amp; Framer Motion</span>
            <span>·</span>
            <span>© {new Date().getFullYear()} {SITE_CONFIG.name}</span>
          </div>
        </div>
      </footer>
    </>
  )
}
