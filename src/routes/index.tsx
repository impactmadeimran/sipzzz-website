import { createFileRoute } from '@tanstack/react-router'
import { Instagram, Menu, MessageCircle, X } from 'lucide-react'
import { useCallback, useId, useState } from 'react'

export const Route = createFileRoute('/')({ component: Home })

/** Digits only, country code included (no +). Replace with your WhatsApp number. */
const WHATSAPP_NUMBER_DIGITS = '233200199451'

const navLinks = [
  { href: '#about', label: 'About' },
  { href: '#offer', label: 'What We Offer' },
  { href: '#how', label: 'How It Works' },
  { href: '#contact', label: 'Book Us' },
] as const

/** Replace with your Instagram profile URL. */
const INSTAGRAM_URL =
  'https://www.instagram.com/sipzzz.studios?igsh=bXJtM3RibDE0Z2Zr'

function waUrl(text: string) {
  return `https://wa.me/${WHATSAPP_NUMBER_DIGITS}?text=${encodeURIComponent(text)}`
}

function Home() {
  const [menuOpen, setMenuOpen] = useState(false)
  const formId = useId()

  const closeMenu = useCallback(() => setMenuOpen(false), [])

  return (
    <div className="text-sip-ink">
      <header className="sticky top-0 z-50 border-b border-black/6 bg-sip-bg/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <a
            href="#top"
            className="flex shrink-0 items-center gap-2 rounded-lg outline-none ring-sip-sky/40 focus-visible:ring-2"
            onClick={closeMenu}
          >
            <img
              src="/assets/sipzzz-logo.png"
              alt="sipzzz"
              width={120}
              height={48}
              className="h-9 w-auto object-contain sm:h-10"
            />
          </a>
          <nav
            className="hidden items-center gap-1 md:flex"
            aria-label="Primary"
          >
            {navLinks.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="rounded-full px-2.5 py-2 text-sm font-medium text-sip-muted transition hover:bg-white/70 hover:text-sip-ink lg:px-3"
              >
                {l.label}
              </a>
            ))}
          </nav>
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-black/10 bg-white/90 text-sip-ink shadow-sm transition hover:bg-white md:hidden"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            onClick={() => setMenuOpen((o) => !o)}
          >
            {menuOpen ? (
              <X className="h-5 w-5" aria-hidden />
            ) : (
              <Menu className="h-5 w-5" aria-hidden />
            )}
            <span className="sr-only">
              {menuOpen ? 'Close menu' : 'Open menu'}
            </span>
          </button>
        </div>
        {menuOpen ? (
          <div
            id="mobile-nav"
            className="border-t border-black/6 bg-sip-bg/95 px-4 py-4 backdrop-blur-md md:hidden"
          >
            <div className="mx-auto flex max-w-5xl flex-col gap-1">
              {navLinks.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  className="rounded-xl px-3 py-3 text-base font-medium text-sip-ink hover:bg-white/80"
                  onClick={closeMenu}
                >
                  {l.label}
                </a>
              ))}
              <a
                href="#contact"
                className="sip-btn-primary mt-2 text-center"
                onClick={closeMenu}
              >
                Book Us for Your Event
              </a>
            </div>
          </div>
        ) : null}
      </header>

      <main id="top">
        {/* Hero */}
        <section
          className="relative overflow-hidden border-b border-black/4 px-4 pb-20 pt-12 sm:px-6 sm:pb-24 sm:pt-16"
          aria-labelledby="hero-heading"
        >
          <div
            className="pointer-events-none absolute inset-0 -z-10"
            aria-hidden
            style={{
              background: `
                radial-gradient(70% 55% at 50% -5%, rgba(249, 64, 64, 0.14), transparent 60%),
                radial-gradient(55% 45% at 100% 20%, rgba(59, 184, 232, 0.12), transparent 55%),
                radial-gradient(50% 40% at 0% 80%, rgba(59, 184, 232, 0.08), transparent 50%)
              `,
            }}
          />
          <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
            <img
              src="/assets/sipzzz-logo.png"
              alt=""
              width={280}
              height={112}
              className="mb-8 h-auto w-[min(72vw,280px)] object-contain drop-shadow-sm"
            />
            <h1
              id="hero-heading"
              className="font-display text-4xl font-extrabold leading-[1.08] tracking-tight text-sip-ink sm:text-5xl sm:leading-[1.06]"
            >
              We Bring the Bar to You.
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-sip-muted sm:text-lg">
              sipzzz is Accra&apos;s mobile cocktail bar — serving handcrafted
              drinks at parties, weddings, corporate events, and everything in
              between.
            </p>
            <div className="mt-10 flex flex-col items-stretch gap-3 sm:flex-row sm:justify-center">
              <a
                href="#contact"
                className="sip-btn-primary px-8 py-3.5 text-base"
              >
                Book Us for Your Event
              </a>
              <a
                href={waUrl("Hi sipzzz! I'd love to chat about an event.")}
                target="_blank"
                rel="noreferrer"
                className="sip-btn-outline gap-2 px-8 py-3.5 text-base"
              >
                <span aria-hidden>💬</span>
                Chat with Us on WhatsApp
              </a>
            </div>
          </div>
        </section>

        {/* About */}
        <section
          id="about"
          className="scroll-mt-24 border-b border-black/4 px-4 py-16 sm:px-6 sm:py-20"
          aria-labelledby="about-heading"
        >
          <div className="mx-auto max-w-3xl text-center">
            <h2
              id="about-heading"
              className="font-display text-3xl font-extrabold tracking-tight text-sip-ink sm:text-4xl"
            >
              Who We Are
            </h2>
            <div className="mt-6 space-y-5 text-lg leading-relaxed text-sip-muted sm:text-xl">
              <p>
                We&apos;re sipzzz — a mobile bar service built for people who
                want their event to actually be memorable. We show up with
                everything needed to craft premium cocktails and mocktails
                on-site, so you can focus on your guests while we handle the
                drinks.
              </p>
              <p>
                Whether it&apos;s an intimate birthday dinner or a 300-person
                wedding, we tailor the menu to your vibe, your crowd, and your
                budget. No venue bar? No problem. We bring the full experience
                to you.
              </p>
            </div>
          </div>
        </section>

        {/* What we offer */}
        <section
          id="offer"
          className="scroll-mt-24 px-4 py-16 sm:px-6 sm:py-20"
          aria-labelledby="offer-heading"
        >
          <div className="mx-auto max-w-5xl">
            <h2
              id="offer-heading"
              className="text-center font-display text-3xl font-extrabold tracking-tight text-sip-ink sm:text-4xl"
            >
              What We Do
            </h2>
            <ul className="mt-12 grid gap-5 sm:grid-cols-3">
              <li className="sip-card p-6 sm:p-7">
                <span className="text-4xl" aria-hidden>
                  🍹
                </span>
                <h3 className="mt-4 font-display text-xl font-bold text-sip-ink">
                  Custom Drink Menus
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-sip-muted">
                  Cocktails, mocktails, and signature drinks designed around
                  your event theme and taste.
                </p>
              </li>
              <li className="sip-card p-6 sm:p-7">
                <span className="text-4xl" aria-hidden>
                  🚐
                </span>
                <h3 className="mt-4 font-display text-xl font-bold text-sip-ink">
                  Fully Mobile Setup
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-sip-muted">
                  We arrive fully equipped — bar counter, tools, glassware,
                  garnishes, and all. You don&apos;t lift a finger.
                </p>
              </li>
              <li className="sip-card p-6 sm:p-7">
                <span className="text-4xl" aria-hidden>
                  🎉
                </span>
                <h3 className="mt-4 font-display text-xl font-bold text-sip-ink">
                  Events of All Sizes
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-sip-muted">
                  Birthdays, weddings, corporate hangouts, brand activations,
                  house parties — if there&apos;s a crowd, we&apos;re there.
                </p>
              </li>
            </ul>
          </div>
        </section>

        {/* How it works */}
        <section
          id="how"
          className="scroll-mt-24 border-t border-black/4 px-4 py-16 sm:px-6 sm:py-20"
          aria-labelledby="how-heading"
        >
          <div className="mx-auto max-w-5xl">
            <h2
              id="how-heading"
              className="text-center font-display text-3xl font-extrabold tracking-tight text-sip-ink sm:text-4xl"
            >
              As Easy as 1, 2, 3
            </h2>
            <ol className="mt-12 grid gap-6 sm:grid-cols-3">
              {[
                {
                  step: '1',
                  title: 'Tell Us About Your Event',
                  body: "Reach out via WhatsApp or the form below. Share the date, size, and vibe — we'll take it from there.",
                },
                {
                  step: '2',
                  title: 'We Craft Your Menu',
                  body: 'We put together a custom drink menu tailored to your event, guests, and preferences.',
                },
                {
                  step: '3',
                  title: 'We Show Up & Pour',
                  body: 'On the day, we arrive, set up, and serve. You enjoy the party — we handle the bar.',
                },
              ].map((item) => (
                <li
                  key={item.step}
                  className="sip-card relative overflow-hidden p-6 sm:p-7"
                >
                  <span className="font-display text-5xl font-black text-sip-coral/15">
                    {item.step}
                  </span>
                  <h3 className="mt-2 font-display text-xl font-bold text-sip-ink">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-sip-muted">
                    {item.body}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Gallery / vibe */}
        <section
          id="gallery"
          className="scroll-mt-24 border-y border-black/4 bg-white/35 px-4 py-16 sm:px-6 sm:py-20"
          aria-labelledby="gallery-heading"
        >
          <div className="mx-auto max-w-5xl">
            <h2
              id="gallery-heading"
              className="text-center font-display text-3xl font-extrabold tracking-tight text-sip-ink sm:text-4xl"
            >
              The Vibe
            </h2>
            <div className="mt-10 grid grid-cols-2 grid-rows-[auto_auto_auto] gap-3 sm:grid-cols-4 sm:grid-rows-2 sm:gap-4">
              <div className="sip-card flex aspect-4/5 flex-col items-center justify-center gap-2 bg-linear-to-br from-sip-coral/10 to-white p-4 text-center sm:col-span-1 sm:row-span-2 sm:aspect-auto sm:min-h-0">
                <span className="text-5xl sm:text-6xl" aria-hidden>
                  🍸
                </span>
                <span className="text-xs font-semibold uppercase tracking-wide text-sip-muted">
                  Photo coming soon
                </span>
              </div>
              <div className="sip-card flex aspect-square flex-col items-center justify-center gap-2 bg-linear-to-br from-sip-sky/15 to-white p-4 text-center sm:col-start-2 sm:row-start-1 sm:aspect-auto sm:min-h-[140px]">
                <span className="text-4xl sm:text-5xl" aria-hidden>
                  🥂
                </span>
                <span className="text-xs font-semibold uppercase tracking-wide text-sip-muted">
                  Photo coming soon
                </span>
              </div>
              <div className="sip-card flex aspect-square flex-col items-center justify-center gap-2 bg-linear-to-br from-sip-coral/8 to-sip-sky/10 p-4 text-center sm:col-start-2 sm:row-start-2 sm:aspect-auto sm:min-h-[140px]">
                <span className="text-4xl sm:text-5xl" aria-hidden>
                  🍹
                </span>
                <span className="text-xs font-semibold uppercase tracking-wide text-sip-muted">
                  Photo coming soon
                </span>
              </div>
              <div className="sip-card col-span-2 flex aspect-2/1 flex-col items-center justify-center gap-2 bg-linear-to-r from-sip-sky/12 via-white to-sip-coral/10 p-4 text-center sm:col-span-2 sm:col-start-3 sm:row-span-2 sm:row-start-1 sm:aspect-auto sm:min-h-[200px]">
                <span className="text-5xl sm:text-6xl" aria-hidden>
                  ✨
                </span>
                <span className="text-sm font-semibold text-sip-muted">
                  Your best night, bottled — almost.
                </span>
              </div>
            </div>
            <p className="mx-auto mt-8 max-w-xl text-center text-sip-muted">
              Photos from recent events — more dropping soon. 📸
            </p>
          </div>
        </section>

        {/* Contact */}
        <section
          id="contact"
          className="scroll-mt-24 border-t border-black/6 bg-linear-to-b from-white/50 to-sip-bg px-4 py-16 sm:px-6 sm:py-24"
          aria-labelledby="contact-heading"
        >
          <div className="mx-auto max-w-lg">
            <h2
              id="contact-heading"
              className="text-center font-display text-3xl font-extrabold tracking-tight text-sip-ink sm:text-4xl"
            >
              Let&apos;s Make It Happen
            </h2>
            <p className="mt-3 text-center text-sip-muted">
              Ready to add sipzzz to your event? Fill out the form below or send
              us a WhatsApp message and we&apos;ll get back to you within 24
              hours.
            </p>
            <form
              className="sip-card mt-10 space-y-4 p-6 sm:p-8"
              onSubmit={(e) => {
                e.preventDefault()
                const fd = new FormData(e.currentTarget)
                const name = String(fd.get('name') ?? '').trim()
                const eventType = String(fd.get('eventType') ?? '')
                const eventDate = String(fd.get('eventDate') ?? '')
                const phone = String(fd.get('phone') ?? '').trim()
                const message = String(fd.get('message') ?? '').trim()
                const lines = [
                  `Hi sipzzz! I'd like to book you for an event.`,
                  '',
                  `Name: ${name || '—'}`,
                  `Event type: ${eventType || '—'}`,
                  `Event date: ${eventDate || '—'}`,
                  `Phone / WhatsApp: ${phone || '—'}`,
                  '',
                  message || '(no extra message)',
                ]
                const url = waUrl(lines.join('\n'))
                window.open(url, '_blank', 'noopener,noreferrer')
              }}
            >
              <div>
                <label
                  htmlFor={`${formId}-name`}
                  className="mb-1.5 block text-sm font-semibold text-sip-ink"
                >
                  Name
                </label>
                <input
                  id={`${formId}-name`}
                  name="name"
                  type="text"
                  required
                  className="sip-input"
                  autoComplete="name"
                />
              </div>
              <div>
                <label
                  htmlFor={`${formId}-type`}
                  className="mb-1.5 block text-sm font-semibold text-sip-ink"
                >
                  Event Type
                </label>
                <select
                  id={`${formId}-type`}
                  name="eventType"
                  required
                  className="sip-input"
                >
                  <option value="">Select…</option>
                  <option value="Birthday">Birthday</option>
                  <option value="Wedding">Wedding</option>
                  <option value="Corporate">Corporate</option>
                  <option value="Other">Other</option>
                </select>
              </div>
              <div>
                <label
                  htmlFor={`${formId}-date`}
                  className="mb-1.5 block text-sm font-semibold text-sip-ink"
                >
                  Event Date
                </label>
                <input
                  id={`${formId}-date`}
                  name="eventDate"
                  type="date"
                  required
                  className="sip-input"
                />
              </div>
              <div>
                <label
                  htmlFor={`${formId}-phone`}
                  className="mb-1.5 block text-sm font-semibold text-sip-ink"
                >
                  Phone / WhatsApp
                </label>
                <input
                  id={`${formId}-phone`}
                  name="phone"
                  type="tel"
                  required
                  className="sip-input"
                  placeholder="+233 …"
                  autoComplete="tel"
                />
              </div>
              <div>
                <label
                  htmlFor={`${formId}-msg`}
                  className="mb-1.5 block text-sm font-semibold text-sip-ink"
                >
                  Message
                </label>
                <textarea
                  id={`${formId}-msg`}
                  name="message"
                  rows={4}
                  className="sip-input min-h-[120px] resize-y"
                  placeholder="Tell us about the vibe, location, guest count…"
                />
              </div>
              <button
                type="submit"
                className="sip-btn-primary w-full py-3.5 text-base"
              >
                Send My Request
              </button>
            </form>
            <div className="mt-6 flex justify-center">
              <a
                href={waUrl("Hi sipzzz! I'd love to chat about an event.")}
                target="_blank"
                rel="noreferrer"
                className="sip-btn-outline inline-flex gap-2 px-8 py-3"
              >
                <span aria-hidden>💬</span>
                Chat with Us on WhatsApp
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-black/6 bg-white/40 px-4 py-10 text-center text-sm text-sip-muted sm:px-6">
        <p className="text-xs text-sip-muted/90">
          © 2025 sipzzz. All rights reserved.
        </p>
        <p className="mt-3 font-display text-base font-bold text-sip-ink">
          We bring the bar to you.
        </p>
        <div className="mt-5 flex items-center justify-center gap-4">
          <a
            href={waUrl('Hi sipzzz!')}
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-black/10 bg-white text-sip-ink shadow-sm transition hover:border-sip-sky/40 hover:text-sip-sky"
            aria-label="WhatsApp"
          >
            <MessageCircle className="h-5 w-5" aria-hidden />
          </a>
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-black/10 bg-white text-sip-ink shadow-sm transition hover:border-sip-sky/40 hover:text-sip-sky"
            aria-label="Instagram"
          >
            <Instagram className="h-5 w-5" aria-hidden />
          </a>
        </div>
      </footer>
    </div>
  )
}
