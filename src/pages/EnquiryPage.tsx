import { useEffect, useState, type FormEvent } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { EXPEDITIONS } from '../data/expeditions';
import { PageHeader } from '../components/PageHeader';

export function EnquiryPage() {
  const [searchParams] = useSearchParams();
  const initialSlug = searchParams.get('expedition') ?? '';
  const shouldReduceMotion = useReducedMotion();

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [country, setCountry] = useState('');
  const [phone, setPhone] = useState('');
  const [expedition, setExpedition] = useState(
    EXPEDITIONS.some((e) => e.slug === initialSlug) ? initialSlug : 'everest'
  );
  const [preferredDeparture, setPreferredDeparture] = useState('Spring 2027 (April – May)');
  const [climbers, setClimbers] = useState(1);
  const [experience, setExperience] = useState('');
  const [message, setMessage] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [confirmationRef, setConfirmationRef] = useState('');

  useEffect(() => {
    const paramSlug = searchParams.get('expedition');
    if (paramSlug && EXPEDITIONS.some((e) => e.slug === paramSlug)) {
      setExpedition(paramSlug);
    }
  }, [searchParams]);

  const selectedObj = EXPEDITIONS.find((e) => e.slug === expedition);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');

    if (!fullName.trim() || !email.includes('@') || !country.trim() || !phone.trim()) {
      setError('Please complete all required personal contact fields.');
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName,
          email,
          country,
          phone,
          expedition: selectedObj?.name ?? expedition,
          preferredDeparture,
          climbers,
          experience,
          message,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? 'Could not submit your enquiry.');
        setSubmitting(false);
        return;
      }
      setConfirmationRef(data.reference);
    } catch {
      setError('Unable to connect to operations server. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-white">
      <PageHeader
        kicker="Expedition Dossier Request"
        title="Enquire & Begin Planning"
        description="Submit your target mountain or trekking objective, preferred window, and climbing background to receive a tailored itinerary dossier and quotation from Kathmandu."
        breadcrumb={[{ label: 'Home', to: '/' }, { label: 'Enquire' }]}
      />

      <section className="bg-white">
        <div className="mx-auto grid max-w-[1360px] grid-cols-1 gap-12 px-6 py-16 lg:grid-cols-12 lg:px-10 lg:py-20">
          <div className="lg:col-span-8">
            <AnimatePresence mode="wait">
              {confirmationRef ? (
                <motion.div
                  key="confirmation-panel"
                  initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -8 }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  className="border border-[#536B5B]/35 bg-[#F7F8F6] p-8 lg:p-12"
                >
                  {/* Subtle Animated Vector Dispatch Seal */}
                  <div className="flex items-center gap-4">
                    <div className="relative flex h-14 w-14 items-center justify-center">
                      <svg viewBox="0 0 56 56" className="h-14 w-14" aria-hidden="true">
                        <motion.circle
                          cx="28"
                          cy="28"
                          r="25"
                          fill="#FFFFFF"
                          stroke="#536B5B"
                          strokeWidth="1.5"
                          initial={shouldReduceMotion ? { pathLength: 1 } : { pathLength: 0, opacity: 0 }}
                          animate={{ pathLength: 1, opacity: 1 }}
                          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                        />
                        <motion.path
                          d="M17.5 28.5 L24.5 35.5 L39 20.5"
                          fill="none"
                          stroke="#536B5B"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          initial={shouldReduceMotion ? { pathLength: 1 } : { pathLength: 0 }}
                          animate={{ pathLength: 1 }}
                          transition={{ duration: 0.4, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
                        />
                      </svg>
                    </div>
                    <div>
                      <p className="text-[12px] font-medium tracking-[0.16em] text-[#536B5B]">
                        Dossier Request Confirmed
                      </p>
                      <p className="mt-0.5 font-mono text-[13px] tabular-nums text-[#747A75]">
                        Ref: {confirmationRef}
                      </p>
                    </div>
                  </div>

                  <motion.div
                    initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <h2 className="mt-6 font-serif text-[34px] leading-tight text-[#171A18]">
                      Your Expedition Enquiry Is Registered
                    </h2>
                    <p className="mt-3 text-[15px] leading-relaxed text-[#747A75]">
                      Our Kathmandu expedition operations desk has logged your request for{' '}
                      <strong className="font-medium text-[#171A18]">
                        {selectedObj?.name ?? expedition}
                      </strong>{' '}
                      ({preferredDeparture}) and will send your route dossier and pre-consultation options within 24 hours.
                    </p>

                    <div className="mt-6 grid grid-cols-1 gap-4 border-y border-[#E8EAE6] py-5 text-[13px] sm:grid-cols-3">
                      <div>
                        <span className="block text-[#747A75]">Applicant</span>
                        <span className="mt-0.5 block font-medium text-[#171A18]">{fullName}</span>
                      </div>
                      <div>
                        <span className="block text-[#747A75]">Objective</span>
                        <span className="mt-0.5 block font-medium text-[#171A18]">
                          {selectedObj?.name ?? expedition}
                        </span>
                      </div>
                      <div>
                        <span className="block text-[#747A75]">Party Size</span>
                        <span className="mt-0.5 block font-mono tabular-nums font-medium text-[#171A18]">
                          {climbers} {climbers === 1 ? 'Climber' : 'Climbers'}
                        </span>
                      </div>
                    </div>

                    <div className="mt-8 flex flex-wrap gap-4">
                      <Link
                        to="/expeditions"
                        className="inline-flex items-center gap-2 bg-[#171A18] px-6 py-3 text-[13px] font-medium text-white transition-colors hover:bg-[#536B5B]"
                      >
                        <span>Explore More Expeditions</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                      <button
                        type="button"
                        onClick={() => setConfirmationRef('')}
                        className="border border-[#E8EAE6] bg-white px-6 py-3 text-[13px] font-medium text-[#171A18] transition-colors hover:border-[#171A18] cursor-pointer"
                      >
                        Submit Another Enquiry
                      </button>
                    </div>
                  </motion.div>
                </motion.div>
              ) : (
                <motion.form
                  key="enquiry-form"
                  onSubmit={handleSubmit}
                  initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -8 }}
                  transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                  className="space-y-6 border border-[#E8EAE6] bg-white p-8 lg:p-10"
                >
                  <h2 className="font-serif text-[30px] text-[#171A18]">Climber &amp; Objective Details</h2>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="enq-name" className="block text-[13px] font-medium text-[#171A18]">
                        Full Name *
                      </label>
                      <input
                        id="enq-name"
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        className="mt-1.5 w-full border border-[#E8EAE6] px-4 py-3 text-[14px] transition-colors focus:border-[#536B5B] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="enq-email" className="block text-[13px] font-medium text-[#171A18]">
                        Email Address *
                      </label>
                      <input
                        id="enq-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="mt-1.5 w-full border border-[#E8EAE6] px-4 py-3 text-[14px] transition-colors focus:border-[#536B5B] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="enq-country" className="block text-[13px] font-medium text-[#171A18]">
                        Country of Residence *
                      </label>
                      <input
                        id="enq-country"
                        type="text"
                        required
                        value={country}
                        onChange={(e) => setCountry(e.target.value)}
                        placeholder="e.g., United Kingdom, USA, Switzerland"
                        className="mt-1.5 w-full border border-[#E8EAE6] px-4 py-3 text-[14px] transition-colors focus:border-[#536B5B] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="enq-phone" className="block text-[13px] font-medium text-[#171A18]">
                        Phone / WhatsApp *
                      </label>
                      <input
                        id="enq-phone"
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+44 / +1 / +977 ..."
                        className="mt-1.5 w-full border border-[#E8EAE6] px-4 py-3 text-[14px] transition-colors focus:border-[#536B5B] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
                    <div className="sm:col-span-2">
                      <label htmlFor="enq-exp" className="block text-[13px] font-medium text-[#171A18]">
                        Selected Expedition or Trek *
                      </label>
                      <select
                        id="enq-exp"
                        value={expedition}
                        onChange={(e) => setExpedition(e.target.value)}
                        className="mt-1.5 w-full border border-[#E8EAE6] bg-white px-4 py-3 text-[14px] transition-colors focus:border-[#536B5B] focus:outline-none"
                      >
                        <optgroup label="8,000m Expeditions">
                          {EXPEDITIONS.filter((e) => e.primaryCategory === '8000m').map((e) => (
                            <option key={e.slug} value={e.slug}>
                              {e.name} ({e.elevationDisplay})
                            </option>
                          ))}
                        </optgroup>
                        <optgroup label="6,000m – 7,000m Peak Climbing">
                          {EXPEDITIONS.filter(
                            (e) => e.primaryCategory === '6000m' || e.primaryCategory === '7000m'
                          ).map((e) => (
                            <option key={e.slug} value={e.slug}>
                              {e.name} ({e.elevationDisplay})
                            </option>
                          ))}
                        </optgroup>
                        <optgroup label="Seven Summits">
                          {EXPEDITIONS.filter((e) => e.primaryCategory === 'seven-summits').map((e) => (
                            <option key={e.slug} value={e.slug}>
                              {e.name} ({e.elevationDisplay})
                            </option>
                          ))}
                        </optgroup>
                        <optgroup label="Himalayan Trekking">
                          {EXPEDITIONS.filter((e) => e.primaryCategory === 'trekking').map((e) => (
                            <option key={e.slug} value={e.slug}>
                              {e.name} ({e.elevationDisplay})
                            </option>
                          ))}
                        </optgroup>
                      </select>
                    </div>

                    <div>
                      <label htmlFor="enq-climbers" className="block text-[13px] font-medium text-[#171A18]">
                        Number of Climbers
                      </label>
                      <input
                        id="enq-climbers"
                        type="number"
                        min={1}
                        max={20}
                        value={climbers}
                        onChange={(e) => setClimbers(Math.max(1, Number(e.target.value) || 1))}
                        className="mt-1.5 w-full border border-[#E8EAE6] px-4 py-3 text-[14px] tabular-nums transition-colors focus:border-[#536B5B] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="enq-departure" className="block text-[13px] font-medium text-[#171A18]">
                      Preferred Departure Window
                    </label>
                    <select
                      id="enq-departure"
                      value={preferredDeparture}
                      onChange={(e) => setPreferredDeparture(e.target.value)}
                      className="mt-1.5 w-full border border-[#E8EAE6] bg-white px-4 py-3 text-[14px] transition-colors focus:border-[#536B5B] focus:outline-none"
                    >
                      <option value="Spring 2027 (April – May)">Spring 2027 (April – May)</option>
                      <option value="Autumn 2027 (September – November)">Autumn 2027 (September – November)</option>
                      <option value="Karakoram Summer 2027 (June – August)">Karakoram Summer 2027 (June – August)</option>
                      <option value="Austral Summer 2027/28 (Dec – Feb)">Austral Summer 2027/28 (Dec – Feb)</option>
                      <option value="Custom Private Departure Dates">Custom Private Departure Dates</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="enq-experience" className="block text-[13px] font-medium text-[#171A18]">
                      Previous Mountaineering &amp; Altitude Experience
                    </label>
                    <textarea
                      id="enq-experience"
                      rows={3}
                      value={experience}
                      onChange={(e) => setExperience(e.target.value)}
                      placeholder="List highest altitude reached, technical peaks climbed, or winter trekking history..."
                      className="mt-1.5 w-full border border-[#E8EAE6] px-4 py-3 text-[14px] transition-colors focus:border-[#536B5B] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label htmlFor="enq-message" className="block text-[13px] font-medium text-[#171A18]">
                      Additional Notes or Private Requests
                    </label>
                    <textarea
                      id="enq-message"
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Single-tent preferences, helicopter return options, or training questions..."
                      className="mt-1.5 w-full border border-[#E8EAE6] px-4 py-3 text-[14px] transition-colors focus:border-[#536B5B] focus:outline-none"
                    />
                  </div>

                  {error && <p className="text-[13px] text-red-700">{error}</p>}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="bg-[#171A18] px-8 py-4 text-[14px] font-medium text-white transition-colors hover:bg-[#536B5B] disabled:opacity-60 cursor-pointer"
                  >
                    {submitting ? 'Submitting Enquiry...' : 'Submit Expedition Enquiry'}
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </div>

          {/* Right Summary Sidebar */}
          <aside className="space-y-6 lg:col-span-4">
            {selectedObj && (
              <div className="border border-[#E8EAE6] bg-[#F7F8F6] p-7">
                <p className="text-[12px] font-medium tracking-wider text-[#536B5B]">Selected Objective</p>
                <h3 className="mt-2 font-serif text-[28px] text-[#171A18]">{selectedObj.name}</h3>
                <p className="text-[13px] text-[#747A75]">
                  {selectedObj.location} · {selectedObj.elevationDisplay}
                </p>
                <dl className="mt-5 space-y-2.5 border-t border-[#E8EAE6] pt-4 text-[13px]">
                  <div className="flex justify-between">
                    <dt className="text-[#747A75]">Duration</dt>
                    <dd className="font-medium tabular-nums">{selectedObj.durationDisplay}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-[#747A75]">Best Season</dt>
                    <dd className="font-medium">{selectedObj.bestSeason}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-[#747A75]">Guiding Ratio</dt>
                    <dd className="font-medium text-right max-w-[180px]">{selectedObj.teamRatio}</dd>
                  </div>
                </dl>
              </div>
            )}

            <div className="border border-[#E8EAE6] bg-white p-7">
              <h3 className="font-serif text-[24px] text-[#171A18]">Prefer Direct Messaging?</h3>
              <p className="mt-2 text-[14px] leading-relaxed text-[#747A75]">
                Connect directly with our Kathmandu Lazimpat office on WhatsApp for rapid permit or schedule answers.
              </p>
              <a
                href="https://wa.me/9779800000000"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 flex w-full items-center justify-center gap-2 border border-[#171A18] py-3 text-[13px] font-medium text-[#171A18] hover:bg-[#171A18] hover:text-white transition-colors"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Message Operations on WhatsApp</span>
              </a>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
