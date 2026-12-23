import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Check, Copy, Mail, MessageCircle, Phone, Send } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolio';
import { EXPO_EASE, MagneticButton, SectionEyebrow, WordReveal } from './MotionPrimitives';

type InquiryKind = 'Full-Time Role' | 'Product Contract' | 'Brand & Media';

export function ContactSection() {
  const { identity } = PORTFOLIO_DATA;
  const [inquiryKind, setInquiryKind] = useState<InquiryKind>('Full-Time Role');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [copied, setCopied] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(identity.contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${identity.contact.email}`;
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitted(true);
  };

  const mailtoHref = `mailto:${identity.contact.email}?subject=${encodeURIComponent(
    `[${inquiryKind}] Inquiry from ${name || 'Portfolio Visitor'}`
  )}&body=${encodeURIComponent(message)}`;

  return (
    <section
      id="contact"
      className="scroll-mt-16 border-t border-[var(--border)] bg-[var(--bg-subtle)] py-24 sm:py-32"
    >
      <div className="container-studio">
        <SectionEyebrow label="07 / Contact & Direct Inquiries" rightText={identity.availability.responseSla} />

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left Direct Channels */}
          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <h2 className="font-display text-[clamp(2rem,3.4vw,3.2rem)] font-bold leading-[1.06] tracking-tight">
                <WordReveal
                  text="Let’s build something lasting."
                  italicWords={['lasting.']}
                />
              </h2>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-[var(--ink-secondary)]">
                Whether you are hiring a Full-Stack Web Developer, building a custom ERP or business
                website, or need graphic design, Reels editing, and social media management — reach
                out directly below.
              </p>

              {/* Direct Contact Cards */}
              <div className="mt-8 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[var(--border-strong)] bg-[var(--surface)] p-4 sm:p-5">
                  <div className="flex items-center gap-3.5">
                    <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[var(--accent-soft)] text-[var(--accent)]">
                      <Mail className="h-4 w-4" />
                    </span>
                    <div>
                      <div className="font-mono-tech text-[10px] tracking-[0.14em] uppercase text-[var(--ink-muted)]">
                        Direct Email
                      </div>
                      <a
                        href={`mailto:${identity.contact.email}`}
                        className="font-display text-base font-semibold text-[var(--ink)] hover:text-[var(--accent)] transition-colors sm:text-lg"
                      >
                        {identity.contact.email}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg)] px-3.5 py-2 font-mono-tech text-[11px] uppercase tracking-[0.1em] text-[var(--ink)] transition hover:border-[var(--accent)] cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-500" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4 sm:p-5">
                  <div className="flex items-center gap-3.5">
                    <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--bg)] text-[var(--ink)]">
                      <Phone className="h-4 w-4" />
                    </span>
                    <div>
                      <div className="font-mono-tech text-[10px] tracking-[0.14em] uppercase text-[var(--ink-muted)]">
                        Phone &amp; WhatsApp
                      </div>
                      <div className="font-display text-base font-semibold text-[var(--ink)]">
                        {identity.contact.phone}
                      </div>
                    </div>
                  </div>
                  <a
                    href={identity.contact.whatsappUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-500/40 bg-emerald-500/10 px-3.5 py-2 font-mono-tech text-[11px] font-medium uppercase tracking-[0.1em] text-emerald-400 transition hover:bg-emerald-500 hover:text-black"
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    <span>Chat on WhatsApp</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Social Links 3x2 */}
            <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3">
              {identity.contact.socials.map((social) => (
                <a
                  key={social.label}
                  href={social.url}
                  target={social.url.startsWith('http') ? '_blank' : undefined}
                  rel={social.url.startsWith('http') ? 'noreferrer' : undefined}
                  className="group flex flex-col justify-between rounded-xl border border-[var(--border)] bg-[var(--surface)] p-3.5 transition hover:border-[var(--accent)]"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono-tech text-[10px] uppercase tracking-[0.12em] text-[var(--ink-muted)]">
                      {social.label}
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[var(--ink-muted)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--accent)]" />
                  </div>
                  <span className="mt-2 truncate font-display text-xs font-semibold text-[var(--ink)]">
                    {social.handle}
                  </span>
                </a>
              ))}
            </div>
          </div>

          {/* Right Inquiry Form */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.55, ease: EXPO_EASE }}
            className="rounded-xl border border-[var(--border-strong)] bg-[var(--surface)] p-6 sm:p-8 lg:col-span-6"
          >
            {submitted ? (
              <div className="flex min-h-[360px] flex-col items-center justify-center text-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-500">
                  <Check className="h-6 w-6" />
                </div>
                <h3 className="mt-5 font-display text-2xl font-bold">
                  Message Ready to Send
                </h3>
                <p className="mt-2 max-w-md text-sm leading-relaxed text-[var(--ink-secondary)]">
                  Thank you, <span className="font-semibold text-[var(--ink)]">{name}</span>. Click
                  below to open your pre-filled email draft directly.
                </p>
                <div className="mt-6 flex flex-wrap justify-center gap-3">
                  <a
                    href={mailtoHref}
                    className="inline-flex items-center gap-2 rounded-lg bg-[var(--ink)] px-5 py-3 font-mono-tech text-xs font-semibold uppercase tracking-[0.12em] text-[var(--bg)] transition hover:bg-[var(--accent)] hover:text-[var(--accent-ink)]"
                  >
                    <Send className="h-3.5 w-3.5" />
                    Open Email App
                  </a>
                  <a
                    href={identity.contact.whatsappUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg border border-emerald-500/40 bg-emerald-500/10 px-5 py-3 font-mono-tech text-xs font-semibold uppercase tracking-[0.12em] text-emerald-400 transition hover:bg-emerald-500 hover:text-black"
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    Chat on WhatsApp
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setName('');
                      setEmail('');
                      setMessage('');
                    }}
                    className="rounded-lg border border-[var(--border-strong)] px-5 py-3 font-mono-tech text-xs uppercase tracking-[0.12em] text-[var(--ink)] cursor-pointer"
                  >
                    Reset Form
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="border-b border-[var(--border)] pb-3 font-mono-tech text-xs tracking-[0.16em] uppercase text-[var(--accent)]">
                  Send a Direct Inquiry
                </div>

                <div>
                  <label className="block font-mono-tech text-[11px] tracking-[0.12em] uppercase text-[var(--ink-muted)]">
                    Engagement Type
                  </label>
                  <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-3">
                    {(['Full-Time Role', 'Product Contract', 'Brand & Media'] as InquiryKind[]).map(
                      (kind) => {
                        const active = inquiryKind === kind;
                        return (
                          <button
                            key={kind}
                            type="button"
                            onClick={() => setInquiryKind(kind)}
                            className={`rounded-lg border px-3 py-2.5 font-mono-tech text-[11px] uppercase tracking-[0.06em] transition cursor-pointer ${
                              active
                                ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--ink)] font-semibold'
                                : 'border-[var(--border)] bg-[var(--bg)] text-[var(--ink-muted)] hover:border-[var(--border-strong)]'
                            }`}
                          >
                            {kind}
                          </button>
                        );
                      }
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block font-mono-tech text-[11px] tracking-[0.12em] uppercase text-[var(--ink-muted)]"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Priya Shah"
                      className="mt-2 w-full rounded-lg border border-[var(--border-strong)] bg-[var(--bg)] px-4 py-3 text-sm text-[var(--ink)] placeholder:text-[var(--ink-muted)]/60 focus:border-[var(--accent)] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block font-mono-tech text-[11px] tracking-[0.12em] uppercase text-[var(--ink-muted)]"
                    >
                      Work Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="hr@company.com"
                      className="mt-2 w-full rounded-lg border border-[var(--border-strong)] bg-[var(--bg)] px-4 py-3 text-sm text-[var(--ink)] placeholder:text-[var(--ink-muted)]/60 focus:border-[var(--accent)] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block font-mono-tech text-[11px] tracking-[0.12em] uppercase text-[var(--ink-muted)]"
                  >
                    Role, Project Scope or Timeline
                  </label>
                  <textarea
                    id="contact-message"
                    required
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share your role details, website/ERP requirements, or timeline..."
                    className="mt-2 w-full resize-none rounded-lg border border-[var(--border-strong)] bg-[var(--bg)] px-4 py-3 text-sm text-[var(--ink)] placeholder:text-[var(--ink-muted)]/60 focus:border-[var(--accent)] focus:outline-none"
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                  <span className="font-mono-tech text-[11px] text-[var(--ink-muted)]">
                    Direct &amp; confidential response.
                  </span>

                  <MagneticButton
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-lg bg-[var(--ink)] px-6 py-3 font-mono-tech text-xs font-semibold uppercase tracking-[0.12em] text-[var(--bg)] transition hover:bg-[var(--accent)] hover:text-[var(--accent-ink)] cursor-pointer"
                  >
                    <span>Send Message</span>
                    <Send className="h-3.5 w-3.5" />
                  </MagneticButton>
                </div>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
