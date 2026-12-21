'use client'

import { useState } from 'react'
import Lottie from './wf/Lottie'
import { API_BASE } from '../../lib/api-base'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <section className="footer">
      <div className="footer-spacer" />
      <div className="legal">© Kalaseriet <span className="year">{year}</span></div>

      <div className="footer-wrapper w-layout-layout wf-layout-layout footer-grid">
        {/* Kalasteman */}
        <div className="w-layout-cell footer-cell">
          <div className="text is--footer-label">Kalasteman</div>
          <div className="footer-link-list">
            <a href="/kalas/4-aringar" className="footer-link">Kalas för 4-åringar</a>
            <a href="/kalas/5-aringar" className="footer-link">Kalas för 5-åringar</a>
            <a href="/kalas/6-aringar" className="footer-link">Kalas för 6-åringar</a>
            <a href="/kalas/7-8-aringar" className="footer-link">Kalas för 7 &amp; 8-åringar</a>
            <a href="/populara-kalas" className="footer-link">Populära kalas</a>
            <a href="/kalas" className="footer-link">Alla kalas</a>
          </div>
        </div>

        {/* Sidor */}
        <div className="w-layout-cell footer-cell">
          <div className="text is--footer-label">Sidor</div>
          <div className="footer-link-list">
            <a href="/sa-funkar-det" className="footer-link">Så funkar det</a>
            <a href="/om-kalaseriet" className="footer-link">Om Kalaseriet</a>
            <a href="/kontakt" className="footer-link">Kontakta oss</a>
            <a href="/feedback" className="footer-link">Ge feedback</a>
          </div>
        </div>

        {/* Det finstilta */}
        <div className="w-layout-cell footer-cell">
          <div className="text is--footer-label">Det finstilta</div>
          <div className="footer-link-list">
            <a href="/villkor#nojdhetsgaranti" className="footer-link">Nöjdhetsgaranti</a>
            <a href="/villkor#kopvillkor" className="footer-link">Köpvillkor</a>
            <a href="/villkor#integritetspolicy" className="footer-link">Din integritet</a>
            <a href="/villkor#cookies" className="footer-link">Cookies</a>
          </div>
        </div>

        {/* Newsletter */}
        <div className="w-layout-cell cell is--newsletter">
          <div className="newsletter-wrapper">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/wf/images/tips.svg" loading="lazy" alt="" className="tips" />
            <NewsletterForm />
            <div className="newsletter-disclaimer">
              Få tips &amp; erbjudanden direkt till din E-mail! När du signar upp på nyhetsbrevet godkänner du{' '}
              <a href="/villkor" className="tap-pad">villkoren</a>, vi lovar att inte skicka tråkigheter, för vem gillar egentligen överraskningar ;-)
            </div>
          </div>
        </div>

        {/* Big Lottie logo */}
        <div className="w-layout-cell footer-cell is--bottom">
          <a href="/" className="footer-logo w-inline-block" aria-label="Kalaseriet">
            <Lottie className="logo-anim" src="/wf/documents/logo-anim.json" poster="/wf/images/logo.svg" />
          </a>
        </div>
      </div>

      <div className="footer-spacer is--double" />

      <style>{`
        /* Desktop: 3 link columns on one row, newsletter on its own row below, logo full width below that */
        .footer-grid {
          grid-template-columns: 1.3fr 0.9fr 0.95fr;
          align-items: start;
        }
        .footer-grid > .w-layout-cell { min-width: 0; }
        .footer-grid .cell.is--newsletter { grid-column: 1 / -1; }
        .footer-grid .footer-cell.is--bottom { grid-column: 1 / -1; }
        @media (max-width: 900px) {
          .footer-grid { grid-template-columns: 1fr 1fr; }
          .footer-grid .cell.is--newsletter { grid-column: 1 / -1; }
          .footer-grid .footer-cell.is--bottom { grid-column: 1 / -1; }
        }
        @media (max-width: 560px) {
          .footer-grid { grid-template-columns: 1fr; }
        }
      `}</style>
    </section>
  )
}

// Until there is an email service (backlog), sign-ups go to the shop inbox through the
// Worker's /contact endpoint, subject "Kontakt från Nyhetsbrev". Before this the form
// said thanks and kept nothing.
function NewsletterForm() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState(false)

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (busy || !email) return
    setBusy(true)
    setError(false)
    try {
      const res = await fetch(`${API_BASE}/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          kind: 'contact',
          name: 'Nyhetsbrev',
          email,
          message: 'Vill ha tips & erbjudanden via nyhetsbrevet (anmälan i sidfoten).',
          website: new FormData(e.currentTarget).get('website') ?? '',
        }),
      })
      if (!res.ok) throw new Error()
      setSubmitted(true)
    } catch {
      setError(true)
    }
    setBusy(false)
  }

  if (submitted) {
    return (
      <div className="nyhetskorv" role="status" style={{ justifyContent: 'center', color: 'var(--color--amazon, #3e755a)', fontWeight: 700 }}>
        ✓ Tack! Vi har sparat din e-post.
      </div>
    )
  }

  return (
    <form className="newsletter-form" onSubmit={handleSubmit}>
      <div className="nyhetskorv">
        <div className="newsletter-tf-wrapper">
          {email === '' && (
            <div className="newsletter-tf-cover">
              <div className="newsletter-blinker">|</div>
              <div className="newsletter-cover-text">Tips &amp; trix till kalaset?</div>
            </div>
          )}
          <input
            className="newsletter-tf w-input"
            maxLength={256}
            name="email"
            placeholder="Din e-mail"
            type="email"
            autoComplete="email"
            required
            value={email}
            onChange={e => setEmail(e.target.value)}
          />
        </div>
        <input type="submit" className="button is--special w-button" value={busy ? 'Skickar…' : 'Få direkt ›'} disabled={busy} />
      </div>
      {/* Honeypot: hidden from people, bots fill it. */}
      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true"
        style={{ position: 'absolute', left: '-9999px', width: 1, height: 1, opacity: 0 }} />
      {error && <p role="alert" style={{ color: '#b00020', fontWeight: 600, margin: '0.5rem 0 0' }}>Det gick inte att anmäla dig just nu. Försök igen om en stund.</p>}
    </form>
  )
}
