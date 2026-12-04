import { useState, type FormEvent } from 'react';
import { Check, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { motion } from 'framer-motion';
import { Reveal } from '../components/Reveal';
import { IMAGES } from '../data/images';

export function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('Expedition Consultation');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [reference, setReference] = useState('');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, subject, message }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? 'Could not submit your message.');
        setSubmitting(false);
        return;
      }
      setReference(data.reference);
      setName('');
      setEmail('');
      setMessage('');
    } catch {
      setError('Network error reaching our Kathmandu office desk. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-white">
      <section className="relative flex min-h-[88svh] overflow-hidden bg-[#071017] text-white sm:min-h-[92svh]">
        <img
          src={IMAGES.amaDablam.src}
          alt={IMAGES.amaDablam.alt}
          referrerPolicy="no-referrer"
          className="absolute inset-0 h-full w-full scale-[1.02] object-cover object-[center_46%]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#06111A]/90 via-[#06111A]/40 to-[#06111A]/10" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#06111A]/78 via-[#06111A]/5 to-[#06111A]/38" />
        <div className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[#06111A]/45 to-transparent" aria-hidden="true" />

        <div className="relative mx-auto flex min-h-[88svh] w-full max-w-[1360px] flex-col px-6 pb-10 pt-28 sm:min-h-[92svh] sm:pb-12 lg:px-10 lg:pb-14">
          <div className="mt-auto max-w-[780px] pb-8 sm:pb-12">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.28em] uppercase text-white/78">Contact us · Kathmandu operations</p>
              <h1 className="mt-5 font-serif text-[54px] font-normal leading-[0.94] tracking-[-0.045em] text-white drop-shadow-[0_4px_28px_rgba(0,0,0,0.42)] sm:text-[76px] lg:text-[96px]">
                Let&apos;s find<br />your horizon.
              </h1>
              <p className="mt-7 max-w-[610px] text-[16px] leading-8 text-white/82 sm:text-[18px]">
                Reach our Kathmandu team directly for expedition planning, private trekking logistics, and thoughtful advice on the right mountain journey.
              </p>
            </Reveal>
          </div>

        </div>
      </section>

      <section className="border-b border-[#E8EAE6] bg-white">
        <div className="mx-auto grid max-w-[1360px] grid-cols-1 gap-14 px-6 py-16 lg:grid-cols-12 lg:px-10 lg:py-20">
          {/* Office Details & Location Map */}
          <Reveal className="space-y-8 lg:col-span-5">
            <div>
              <p className="text-[12px] font-medium tracking-[0.16em] text-[#536B5B]">Headquarters</p>
              <h2 className="mt-2 font-serif text-[32px] text-[#171A18]">Kathmandu, Nepal</h2>
            </div>

            <dl className="space-y-5 border-y border-[#E8EAE6] py-6 text-[14px]">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#536B5B]" aria-hidden="true" />
                <div>
                  <dt className="font-medium text-[#171A18]">Office Address</dt>
                  <dd className="mt-0.5 text-[#747A75]">
                    Lazimpat Ward 2, Kathmandu 44600, Nepal (Placeholder Suite Address)
                  </dd>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#536B5B]" aria-hidden="true" />
                <div>
                  <dt className="font-medium text-[#171A18]">Email</dt>
                  <dd className="mt-0.5 text-[#747A75]">
                    <a href="mailto:expeditions@summithouse.np" className="hover:text-[#171A18]">
                      expeditions@summithouse.np
                    </a>
                  </dd>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#536B5B]" aria-hidden="true" />
                <div>
                  <dt className="font-medium text-[#171A18]">Office Telephone</dt>
                  <dd className="mt-0.5 font-mono text-[#747A75]">+977 1-4000-000 (Placeholder)</dd>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MessageCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#536B5B]" aria-hidden="true" />
                <div>
                  <dt className="font-medium text-[#171A18]">WhatsApp Operations Line</dt>
                  <dd className="mt-0.5">
                    <a
                      href="https://wa.me/9779800000000"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono text-[#536B5B] hover:underline"
                    >
                      +977 980-000-0000 (Open WhatsApp)
                    </a>
                  </dd>
                </div>
              </div>
            </dl>

            {/* Architectural Kathmandu Office District Map */}
            <div className="border border-[#E8EAE6] bg-alpine-surface p-5">
              <div className="flex items-center justify-between text-[12px] text-[#747A75]">
                <span>Lazimpat · Kathmandu Valley</span>
                <span className="font-mono tabular-nums">27.7215° N, 85.3206° E</span>
              </div>
              <svg
                viewBox="0 0 420 200"
                className="mt-3 h-auto w-full border border-[#E8EAE6] bg-white"
                role="img"
                aria-label="Schematic district map showing Summit House office in Lazimpat, Kathmandu"
              >
                <g stroke="#E8EAE6" strokeWidth="1.2">
                  <line x1="0" y1="60" x2="420" y2="60" />
                  <line x1="0" y1="130" x2="420" y2="130" />
                  <line x1="120" y1="0" x2="120" y2="200" />
                  <line x1="270" y1="0" x2="270" y2="200" />
                </g>
                <path d="M 180,0 L 185,200" stroke="#D5D8D2" strokeWidth="5" fill="none" />
                <text x="195" y="34" className="fill-[#747A75] font-sans text-[10px]">Lazimpat Rd</text>
                <text x="24" y="148" className="fill-[#747A75] font-sans text-[10px]">Thamel (10 min)</text>
                <text x="285" y="175" className="fill-[#747A75] font-sans text-[10px]">Tribhuvan Intl (25 min)</text>
                <circle cx="183" cy="94" r="9" fill="#536B5B" />
                <circle cx="183" cy="94" r="3" fill="#FFFFFF" />
                <text x="198" y="98" className="fill-[#171A18] font-serif text-[13px] font-semibold">
                  Summit House HQ
                </text>
              </svg>
            </div>
          </Reveal>

          {/* Contact Form */}
          <Reveal delay={0.12} className="border border-[#E8EAE6] bg-alpine-surface p-8 lg:col-span-7 lg:p-10">
            <h2 className="font-serif text-[30px] text-[#171A18]">Send a Message</h2>
            <p className="mt-2 text-[14px] text-[#747A75]">
              Our Kathmandu team responds within one business day (Nepal Standard Time, UTC+5:45).
            </p>

            {reference ? (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="mt-8 border border-[#536B5B]/30 bg-white p-8"
              >
                <div className="flex items-center gap-2 text-[#536B5B]">
                  <Check className="h-5 w-5" aria-hidden="true" />
                  <span className="text-[13px] font-medium">Message Logged</span>
                </div>
                <h3 className="mt-2 font-serif text-[26px] text-[#171A18]">Thank You for Contacting Summit House</h3>
                <p className="mt-2 text-[14px] text-[#747A75]">
                  Reference: <span className="font-mono text-[#171A18]">{reference}</span>. Our operations desk will reply shortly.
                </p>
                <button
                  type="button"
                  onClick={() => setReference('')}
                  className="mt-6 border border-[#171A18] px-5 py-2 text-[13px] font-medium text-[#171A18] hover:bg-[#171A18] hover:text-white cursor-pointer"
                >
                  Send Another Message
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-8 space-y-5">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="contact-name" className="block text-[13px] font-medium text-[#171A18]">
                      Full Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="mt-1.5 w-full border border-[#E8EAE6] bg-white px-4 py-3 text-[14px] focus:border-[#536B5B] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-email" className="block text-[13px] font-medium text-[#171A18]">
                      Email Address *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="mt-1.5 w-full border border-[#E8EAE6] bg-white px-4 py-3 text-[14px] focus:border-[#536B5B] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-subject" className="block text-[13px] font-medium text-[#171A18]">
                    Subject
                  </label>
                  <select
                    id="contact-subject"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="mt-1.5 w-full border border-[#E8EAE6] bg-white px-4 py-3 text-[14px] focus:border-[#536B5B] focus:outline-none"
                  >
                    <option value="Expedition Consultation">Expedition Consultation</option>
                    <option value="Private Trekking Enquiry">Private Trekking Enquiry</option>
                    <option value="Permits & Helicopter Logistics">Permits &amp; Helicopter Logistics</option>
                    <option value="Media & Partnerships">Media &amp; Partnerships</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="contact-message" className="block text-[13px] font-medium text-[#171A18]">
                    Message *
                  </label>
                  <textarea
                    id="contact-message"
                    required
                    rows={5}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share your questions, target season, or preferred contact hours..."
                    className="mt-1.5 w-full border border-[#E8EAE6] bg-white px-4 py-3 text-[14px] focus:border-[#536B5B] focus:outline-none"
                  />
                </div>

                {error && <p className="text-[13px] text-red-700">{error}</p>}

                <button
                  type="submit"
                  disabled={submitting}
                  className="bg-[#171A18] px-8 py-3.5 text-[14px] font-medium text-white transition-colors hover:bg-[#536B5B] disabled:opacity-60 cursor-pointer"
                >
                  {submitting ? 'Sending...' : 'Send Message'}
                </button>
              </form>
            )}
          </Reveal>
        </div>
      </section>
    </div>
  );
}
