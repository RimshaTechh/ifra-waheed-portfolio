import { motion } from 'framer-motion';
import {
  Check,
  Clock,
  Copy,
  ExternalLink,
  Mail,
  MapPin,
  Send,
  Share2,
} from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { PORTFOLIO_DATA } from '../../data/portfolioData';
import { GlassCard } from '../ui/GlassCard';
import { SectionHeading } from '../ui/SectionHeading';

export function ContactSection() {
  const { personal, socials } = PORTFOLIO_DATA;
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('AI Content Creation');
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personal.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);

    if (!name.trim() || !email.trim() || !message.trim()) {
      setError('Please fill in your name, email address, and project message.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }

    setSubmitted(true);
    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <section id="contact" className="relative py-24 sm:py-28">
      <div className="pointer-events-none absolute right-0 bottom-0 h-96 w-96 rounded-full bg-purple-600/15 blur-[140px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Contact Me"
          title="Let's Create Something"
          highlight="Impactful Together"
          description="Interested in collaborating on AI content, YouTube automation workflows, short-form videos, or stock media? Reach out below."
        />

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Left: Direct Contact & Platforms */}
          <div className="min-w-0 space-y-6 lg:col-span-5">
            <GlassCard hoverEffect={false} className="space-y-5 p-5 sm:p-7">
              <h3 className="text-lg font-bold text-white">Direct Contact</h3>
              <p className="break-words text-sm leading-relaxed text-zinc-400">
                Reach out directly via email or send a message using the form for creative
                collaborations and digital content inquiries.
              </p>

              <div className="space-y-3 pt-1">
                <div className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-3.5">
                  <div className="flex min-w-0 items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-purple-500/15 text-purple-300">
                      <Mail className="h-4 w-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs text-zinc-400">Email</p>
                      <a
                        href={`mailto:${personal.email}`}
                        className="block truncate text-sm font-medium text-white underline-offset-4 transition hover:text-purple-300 hover:underline"
                      >
                        {personal.email}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-zinc-200 transition hover:border-purple-400/50 hover:text-white"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-400" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        Copy
                      </>
                    )}
                  </button>
                </div>

                {personal.location && (
                  <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-500/15 text-blue-300">
                      <MapPin className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="text-xs text-zinc-400">Location</p>
                      <p className="text-sm font-medium text-white">{personal.location}</p>
                    </div>
                  </div>
                )}
              </div>
            </GlassCard>

            <GlassCard hoverEffect={false} className="p-6 sm:p-7">
              <div className="mb-4 flex items-center gap-2 text-sm font-bold text-white">
                <Share2 className="h-4 w-4 text-purple-400" />
                Platforms &amp; Stock Portfolios
              </div>
              <div className="space-y-2.5">
                {socials.map((social) =>
                  social.url ? (
                    <a
                      key={social.label}
                      href={social.url}
                      target="_blank"
                      rel="noreferrer"
                      className="group flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.02] px-4 py-3 transition hover:border-purple-500/40 hover:bg-white/[0.06]"
                    >
                      <div>
                        <p className="text-sm font-semibold text-white">{social.label}</p>
                        <p className="font-mono text-xs text-zinc-400">{social.handle}</p>
                      </div>
                      <ExternalLink className="h-4 w-4 text-zinc-500 transition group-hover:text-purple-300" />
                    </a>
                  ) : (
                    <div
                      key={social.label}
                      aria-disabled="true"
                      className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.02] px-4 py-3 opacity-80"
                    >
                      <div>
                        <p className="text-sm font-semibold text-zinc-200">{social.label}</p>
                        <p className="font-mono text-xs text-zinc-500">{social.handle}</p>
                      </div>
                      <span className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 text-[11px] text-zinc-400">
                        <Clock className="h-3 w-3" />
                        Unavailable
                      </span>
                    </div>
                  )
                )}
              </div>
            </GlassCard>
          </div>

          {/* Right: Interactive Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="min-w-0 lg:col-span-7"
          >
            <form
              onSubmit={handleSubmit}
              noValidate
              className="w-full min-w-0 rounded-2xl border border-white/10 bg-[#0b0b12]/90 p-5 shadow-2xl backdrop-blur-md sm:p-8"
            >
              <h3 className="text-xl font-bold text-white">Send a Message</h3>
              <p className="mt-1 text-sm text-zinc-400">
                Share a brief note about your channel, video idea, or collaboration.
              </p>

              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="mb-2 block text-xs font-medium text-zinc-300">
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      setSubmitted(false);
                    }}
                    placeholder="Your name"
                    className="w-full rounded-xl border border-white/10 bg-black/50 px-4 py-3 text-sm text-white placeholder-zinc-500 transition focus:border-purple-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="contact-email" className="mb-2 block text-xs font-medium text-zinc-300">
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      setSubmitted(false);
                    }}
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-white/10 bg-black/50 px-4 py-3 text-sm text-white placeholder-zinc-500 transition focus:border-purple-500 focus:outline-none"
                  />
                </div>
              </div>

              <div className="mt-5">
                <label htmlFor="contact-topic" className="mb-2 block text-xs font-medium text-zinc-300">
                  Focus Area
                </label>
                <select
                  id="contact-topic"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="w-full rounded-xl border border-white/10 bg-[#07070c] px-4 py-3 text-sm text-white transition focus:border-purple-500 focus:outline-none"
                >
                  <option value="AI Content Creation">AI Content Creation</option>
                  <option value="YouTube Automation">YouTube Automation</option>
                  <option value="TikTok & Facebook Videos">TikTok & Facebook Videos</option>
                  <option value="Stock Media Production">Stock Media Production</option>
                  <option value="General Collaboration">General Collaboration</option>
                </select>
              </div>

              <div className="mt-5">
                <label htmlFor="contact-message" className="mb-2 block text-xs font-medium text-zinc-300">
                  Project Details
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    setSubmitted(false);
                  }}
                  placeholder="Tell me about the style, platform, or creative goal you have in mind..."
                  className="w-full resize-none rounded-xl border border-white/10 bg-black/50 px-4 py-3 text-sm text-white placeholder-zinc-500 transition focus:border-purple-500 focus:outline-none"
                />
              </div>

              {error && (
                <p
                  role="alert"
                  className="mt-4 rounded-xl border border-rose-500/30 bg-rose-500/10 px-4 py-2.5 text-xs text-rose-200"
                >
                  {error}
                </p>
              )}

              {submitted && (
                <div
                  role="status"
                  className="mt-4 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-xs leading-relaxed text-emerald-200"
                >
                  Thank you for reaching out! You can also email directly at{' '}
                  <a
                    href={`mailto:${personal.email}`}
                    className="font-semibold text-white underline underline-offset-2"
                  >
                    {personal.email}
                  </a>
                  .
                </div>
              )}

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <span className="text-xs text-zinc-500">
                  Direct email:{' '}
                  <a
                    href={`mailto:${personal.email}`}
                    className="text-zinc-300 underline-offset-2 transition hover:text-purple-300 hover:underline"
                  >
                    {personal.email}
                  </a>
                </span>
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-[0_0_25px_-5px_rgba(139,92,246,0.5)] transition hover:brightness-110"
                >
                  Send Message
                  <Send className="h-4 w-4" />
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
