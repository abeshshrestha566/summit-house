import { useEffect, useState, type FormEvent, type ReactNode } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronDown,
  Clock3,
  Copy,
  FileText,
  MapPin,
  MessageCircle,
  Minus,
  Plus,
  ShieldCheck,
  Mountain,
  Activity,
} from 'lucide-react';
import { EXPEDITIONS } from '../data/expeditions';
import { IMAGES } from '../data/images';
import { MediaImage } from '../components/MediaImage';

type RequiredField = 'fullName' | 'email' | 'country' | 'phone';

const FIELD_IDS: Record<RequiredField, string> = {
  fullName: 'enq-name',
  email: 'enq-email',
  country: 'enq-country',
  phone: 'enq-phone',
};

const DEPARTURE_OPTIONS = [
  'Spring 2027 (April – May)',
  'Autumn 2027 (September – November)',
  'Karakoram Summer 2027 (June – August)',
  'Austral Summer 2027/28 (Dec – Feb)',
  'Custom Private Departure Dates',
];

const REASSURANCE = [
  { icon: Clock3, title: 'Reply within 24 hours', body: 'From our Kathmandu operations desk.' },
  { icon: FileText, title: 'Route dossier included', body: 'With pre-consultation options.' },
  { icon: MapPin, title: 'Planned in Kathmandu', body: 'By the team who guide the route.' },
];

const NEXT_STEPS = [
  { title: 'Enquiry logged', body: 'Our Kathmandu operations desk receives your request.' },
  { title: 'Dossier within 24 hours', body: 'You receive your route dossier and pre-consultation options.' },
  { title: 'One-on-one video review', body: 'Confirmed climbers meet our guiding lead to shape the plan.' },
];

const EXPLORE_LINKS = [
  { to: '/expeditions', icon: Mountain, title: 'Compare expeditions', body: 'Altitude, season, duration, and technical grade side by side.' },
  { to: '/training', icon: Activity, title: 'Training & preparation', body: 'The fitness and technical benchmarks for each tier.' },
  { to: '/safety', icon: ShieldCheck, title: 'Safety standards', body: 'How we plan for weather, medical response, and evacuation.' },
];

const inputClass = (hasError: boolean) =>
  `mt-2 w-full min-h-12 rounded-xl border bg-white px-4 py-3 text-[15px] text-[#15212A] placeholder:text-[#87959E] transition-colors focus:outline-none focus:ring-2 ${
    hasError
      ? 'border-[#C0574F] focus:border-[#C0574F] focus:ring-[#C0574F]/15'
      : 'border-[#D6E0E6] focus:border-[#607E91] focus:ring-[#607E91]/15'
  }`;

function Field({
  id,
  label,
  required,
  hint,
  error,
  children,
}: {
  id: string;
  label: string;
  required?: boolean;
  hint?: string;
  error?: string;
  children: ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="block text-[14px] font-semibold text-[#15212A]">
        {label}
        {required && <span className="ml-0.5 text-[#526C7D]" aria-hidden="true">*</span>}
      </label>
      {children}
      {error ? (
        <p id={`${id}-error`} role="alert" className="mt-2 text-[13px] text-[#A3362F]">{error}</p>
      ) : hint ? (
        <p id={`${id}-hint`} className="mt-2 text-[13px] text-[#71818B]">{hint}</p>
      ) : null}
    </div>
  );
}

function GroupHeading({ step, title }: { step: number; title: string }) {
  return (
    <div className="flex items-center gap-3">
      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#29495D] font-mono text-[11px] font-semibold text-white">{step}</span>
      <p className="font-mono text-[11px] font-semibold tracking-[0.18em] uppercase text-[#526C7D]">{title}</p>
      <span className="h-px flex-1 bg-[#E3EAEF]" aria-hidden="true" />
    </div>
  );
}

export function EnquiryPage() {
  const [searchParams] = useSearchParams();
  const initialSlug = searchParams.get('expedition') ?? '';
  const hasSelectedExpedition = EXPEDITIONS.some((item) => item.slug === initialSlug);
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

  const [touched, setTouched] = useState<Partial<Record<RequiredField, boolean>>>({});
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [confirmationRef, setConfirmationRef] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const paramSlug = searchParams.get('expedition');
    if (paramSlug && EXPEDITIONS.some((e) => e.slug === paramSlug)) {
      setExpedition(paramSlug);
    }
  }, [searchParams]);

  const selectedObj = EXPEDITIONS.find((e) => e.slug === expedition);

  const fieldErrors: Partial<Record<RequiredField, string>> = {};
  if (!fullName.trim()) fieldErrors.fullName = 'Please enter your full name.';
  if (!/^\S+@\S+\.\S+$/.test(email.trim())) fieldErrors.email = 'Please enter a valid email address.';
  if (!country.trim()) fieldErrors.country = 'Please enter your country of residence.';
  if (!phone.trim()) fieldErrors.phone = 'Please enter a phone or WhatsApp number.';
  const completedCount = 4 - Object.keys(fieldErrors).length;
  const shownError = (field: RequiredField) => (touched[field] ? fieldErrors[field] : undefined);
  const markTouched = (field: RequiredField) => setTouched((prev) => ({ ...prev, [field]: true }));

  const handleCopyRef = async () => {
    try {
      await navigator.clipboard.writeText(confirmationRef);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');

    const invalid = (Object.keys(fieldErrors) as RequiredField[]);
    if (invalid.length > 0) {
      setTouched({ fullName: true, email: true, country: true, phone: true });
      setError('Please complete the highlighted fields.');
      document.getElementById(FIELD_IDS[invalid[0]])?.focus();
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
      {hasSelectedExpedition && selectedObj ? (
        <section className="relative overflow-hidden bg-[#071017] pt-[74px] text-white">
          <img
            src={IMAGES[selectedObj.image].src}
            alt=""
            referrerPolicy="no-referrer"
            className="absolute inset-0 h-full w-full object-cover opacity-35 saturate-[0.75]"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#071017] via-[#071017]/90 to-[#071017]/55" aria-hidden="true" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#071017]/75 via-transparent to-[#071017]/25" aria-hidden="true" />

          <div className="relative mx-auto flex w-full max-w-[1280px] flex-col gap-7 px-6 py-9 sm:py-11 lg:flex-row lg:items-end lg:justify-between lg:px-10">
            <div>
              <Link
                to={`/${selectedObj.routeBase}/${selectedObj.slug}`}
                className="inline-flex items-center gap-2 text-[12px] font-semibold text-white/70 transition-colors hover:text-white"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                Back to expedition details
              </Link>
              <p className="mt-7 font-mono text-[10px] font-semibold tracking-[0.2em] uppercase text-[#B9CFDB]">
                Expedition enquiry
              </p>
              <h1 className="mt-3 max-w-3xl font-serif text-[38px] leading-[1.02] tracking-[-0.03em] sm:text-[50px]">
                Enquire about {selectedObj.name}
              </h1>
              <p className="mt-3 max-w-2xl text-[14px] leading-6 text-white/72 sm:text-[15px]">
                Your objective is already selected. Complete the details below and our Kathmandu team will respond within 24 hours.
              </p>
            </div>

            <dl className="flex flex-wrap gap-x-7 gap-y-3 border-t border-white/20 pt-5 text-[12px] lg:max-w-sm lg:justify-end lg:border-l lg:border-t-0 lg:pl-7 lg:pt-0">
              <div>
                <dt className="text-white/55">Elevation</dt>
                <dd className="mt-1 font-semibold text-white">{selectedObj.elevationDisplay}</dd>
              </div>
              <div>
                <dt className="text-white/55">Duration</dt>
                <dd className="mt-1 font-semibold text-white">{selectedObj.durationDisplay}</dd>
              </div>
              <div>
                <dt className="text-white/55">Best season</dt>
                <dd className="mt-1 font-semibold text-white">{selectedObj.bestSeason}</dd>
              </div>
            </dl>
          </div>
        </section>
      ) : (
        <>
          <section className="relative flex min-h-[78svh] w-full flex-col justify-between overflow-hidden bg-[#071017] text-white sm:min-h-[84svh]">
            <img
              src={IMAGES.sevenSummits.src}
              alt={IMAGES.sevenSummits.alt}
              referrerPolicy="no-referrer"
              className="absolute inset-0 h-full w-full scale-[1.02] object-cover object-[center_44%] saturate-[0.9] contrast-[1.06]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#06100F]/92 via-[#06100F]/30 to-[#06100F]/28" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#06100F]/24 via-transparent to-[#06100F]/20" />
            <div className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[#06100F]/52 to-transparent" aria-hidden="true" />

            <div className="relative z-10 mx-auto mt-auto flex w-full max-w-[820px] flex-col items-center px-6 pb-14 pt-44 text-center sm:pb-16 lg:px-10">
              <p className="text-[11px] font-semibold tracking-[0.28em] uppercase text-white/75">Expedition dossier request</p>
              <h1 className="mt-4 font-serif text-[50px] font-normal leading-[0.96] tracking-[-0.04em] text-white drop-shadow-[0_4px_28px_rgba(0,0,0,0.5)] sm:text-[66px] lg:text-[76px]">
                Plan your expedition.
              </h1>
              <p className="mt-5 max-w-[560px] text-[16px] leading-7 text-white/80">
                Tell us where you hope to go. Our Kathmandu team will shape the route with you.
              </p>
              <a href="#enquiry-form" className="mt-8 inline-flex min-h-12 items-center justify-center border border-white/55 bg-white/[0.08] px-7 text-[13px] font-semibold text-white backdrop-blur-sm transition-colors duration-300 hover:border-white hover:bg-white hover:text-[#172420] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#071017]">
                Start your enquiry
              </a>
            </div>
          </section>

          <section aria-label="What to expect" className="relative z-20 -mt-10">
            <div className="absolute inset-x-0 bottom-0 top-10 bg-[#F4F6F7]" aria-hidden="true" />
            <div className="relative mx-auto max-w-[1280px] px-6 lg:px-10">
              <ul className="grid grid-cols-1 divide-y divide-[#E3EAEF] overflow-hidden rounded-[24px] border border-[#D6E0E6] bg-white shadow-[0_24px_60px_-34px_rgba(10,31,44,0.5)] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
                {REASSURANCE.map((item) => {
                  const Icon = item.icon;
                  return (
                    <li key={item.title} className="group flex items-center gap-4 p-5 transition-colors hover:bg-[#F4F7F9] sm:p-6 lg:gap-5 lg:px-8 lg:py-7">
                      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#152B38] text-white shadow-[0_10px_24px_-14px_rgba(10,31,44,0.8)] transition-transform duration-300 group-hover:scale-105">
                        <Icon className="h-5 w-5" strokeWidth={1.7} aria-hidden="true" />
                      </span>
                      <div>
                        <p className="font-serif text-[20px] leading-[1.15] tracking-[-0.01em] text-[#15212A]">{item.title}</p>
                        <p className="mt-1 text-[13px] leading-5 text-[#697983]">{item.body}</p>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
          </section>
        </>
      )}

      {/* Form + sidebar */}
      <section id="enquiry-form" className="scroll-mt-4 bg-[#F4F6F7]">
        <div className="mx-auto grid max-w-[1280px] grid-cols-1 gap-8 px-6 py-12 lg:grid-cols-12 lg:gap-10 lg:px-10 lg:py-20">
          <div className="lg:col-span-8">
            <AnimatePresence mode="wait">
              {confirmationRef ? (
                <motion.div
                  key="confirmation-panel"
                  initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -8 }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  className="rounded-[24px] border border-[#D6E0E6] bg-white p-7 shadow-[0_20px_65px_-45px_rgba(10,31,44,0.4)] sm:p-10"
                  role="status"
                >
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div className="flex items-center gap-4">
                      <svg viewBox="0 0 56 56" className="h-14 w-14 shrink-0" aria-hidden="true">
                        <motion.circle
                          cx="28"
                          cy="28"
                          r="25"
                          fill="#F4F7F9"
                          stroke="#29495D"
                          strokeWidth="1.5"
                          initial={shouldReduceMotion ? { pathLength: 1 } : { pathLength: 0, opacity: 0 }}
                          animate={{ pathLength: 1, opacity: 1 }}
                          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                        />
                        <motion.path
                          d="M17.5 28.5 L24.5 35.5 L39 20.5"
                          fill="none"
                          stroke="#29495D"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          initial={shouldReduceMotion ? { pathLength: 1 } : { pathLength: 0 }}
                          animate={{ pathLength: 1 }}
                          transition={{ duration: 0.4, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
                        />
                      </svg>
                      <p className="font-mono text-[11px] font-semibold tracking-[0.18em] uppercase text-[#526C7D]">Dossier request confirmed</p>
                    </div>
                    <button
                      type="button"
                      onClick={handleCopyRef}
                      className="inline-flex min-h-10 items-center gap-2 rounded-full border border-[#C7D4DC] bg-[#F4F7F9] px-4 font-mono text-[12px] tabular-nums text-[#29495D] transition-colors hover:border-[#29495D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#607E91] focus-visible:ring-offset-2"
                      aria-label="Copy reference number"
                    >
                      Ref: {confirmationRef}
                      {copied ? <Check className="h-3.5 w-3.5" aria-hidden="true" /> : <Copy className="h-3.5 w-3.5" aria-hidden="true" />}
                    </button>
                  </div>

                  <motion.div
                    initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <h2 className="mt-7 font-serif text-[36px] leading-[1.05] tracking-[-0.025em] text-[#15212A] sm:text-[42px]">
                      Your enquiry is registered.
                    </h2>
                    <p className="mt-4 max-w-2xl text-[16px] leading-8 text-[#566772]">
                      Our Kathmandu expedition operations desk has logged your request for{' '}
                      <strong className="font-semibold text-[#15212A]">{selectedObj?.name ?? expedition}</strong>{' '}
                      ({preferredDeparture}) and will send your route dossier and pre-consultation options within 24 hours.
                    </p>

                    <dl className="mt-8 grid grid-cols-1 gap-px overflow-hidden rounded-[18px] border border-[#D6E0E6] bg-[#D6E0E6] text-[14px] sm:grid-cols-2">
                      {[
                        { label: 'Applicant', value: fullName },
                        { label: 'Objective', value: selectedObj?.name ?? expedition },
                        { label: 'Departure window', value: preferredDeparture },
                        { label: 'Party size', value: `${climbers} ${climbers === 1 ? 'climber' : 'climbers'}` },
                      ].map((row) => (
                        <div key={row.label} className="bg-white px-5 py-4">
                          <dt className="text-[13px] text-[#71818B]">{row.label}</dt>
                          <dd className="mt-1 font-semibold text-[#15212A]">{row.value}</dd>
                        </div>
                      ))}
                    </dl>

                    <div className="mt-8 flex flex-wrap gap-3">
                      <Link
                        to="/expeditions"
                        className="group inline-flex min-h-12 items-center gap-2 rounded-full bg-[#152B38] px-7 text-[14px] font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-[#2D4859] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#607E91] focus-visible:ring-offset-2"
                      >
                        Explore more expeditions
                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                      </Link>
                      <button
                        type="button"
                        onClick={() => setConfirmationRef('')}
                        className="inline-flex min-h-12 cursor-pointer items-center rounded-full border border-[#C7D4DC] bg-white px-7 text-[14px] font-semibold text-[#29495D] transition-colors hover:border-[#29495D] hover:bg-[#29495D] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#607E91] focus-visible:ring-offset-2"
                      >
                        Submit another enquiry
                      </button>
                    </div>
                  </motion.div>
                </motion.div>
              ) : (
                <motion.form
                  key="enquiry-form"
                  onSubmit={handleSubmit}
                  noValidate
                  initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -8 }}
                  transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                  className="enquiry-form-panel rounded-[24px] border border-[#D6E0E6] bg-white p-6 shadow-[0_20px_65px_-45px_rgba(10,31,44,0.4)] sm:p-8 lg:p-10"
                >
                  <div className="border-b border-[#E3EAEF] pb-7">
                    <p className="font-mono text-[11px] font-semibold tracking-[0.18em] uppercase text-[#526C7D]">Private expedition planning</p>
                    <h2 className="mt-3 font-serif text-[34px] leading-[1.05] tracking-[-0.025em] text-[#15212A] sm:text-[40px]">
                      Climber &amp; objective details
                    </h2>
                    <p className="mt-3 max-w-2xl text-[15px] leading-7 text-[#697983]">
                      Tell us where you hope to go and the experience you bring. Required fields are marked with an asterisk.
                    </p>
                    <div className="mt-5 flex items-center gap-3" aria-live="polite">
                      <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-[#E3EAEF]">
                        <div
                          className="h-full rounded-full bg-[#29495D] transition-all duration-500"
                          style={{ width: `${(completedCount / 4) * 100}%` }}
                        />
                      </div>
                      <p className="shrink-0 text-[12px] font-medium text-[#71818B]">{completedCount} of 4 required fields</p>
                    </div>
                  </div>

                  {/* 1. About you */}
                  <div className="mt-8 space-y-6">
                    <GroupHeading step={1} title="About you" />
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <Field id="enq-name" label="Full name" required error={shownError('fullName')}>
                        <input
                          id="enq-name"
                          type="text"
                          autoComplete="name"
                          required
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          onBlur={() => markTouched('fullName')}
                          aria-invalid={Boolean(shownError('fullName'))}
                          aria-describedby={shownError('fullName') ? 'enq-name-error' : undefined}
                          className={inputClass(Boolean(shownError('fullName')))}
                        />
                      </Field>
                      <Field id="enq-email" label="Email address" required error={shownError('email')}>
                        <input
                          id="enq-email"
                          type="email"
                          autoComplete="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          onBlur={() => markTouched('email')}
                          aria-invalid={Boolean(shownError('email'))}
                          aria-describedby={shownError('email') ? 'enq-email-error' : undefined}
                          className={inputClass(Boolean(shownError('email')))}
                        />
                      </Field>
                      <Field id="enq-country" label="Country of residence" required error={shownError('country')}>
                        <input
                          id="enq-country"
                          type="text"
                          autoComplete="country-name"
                          required
                          value={country}
                          onChange={(e) => setCountry(e.target.value)}
                          onBlur={() => markTouched('country')}
                          placeholder="e.g., United Kingdom, USA, Switzerland"
                          aria-invalid={Boolean(shownError('country'))}
                          aria-describedby={shownError('country') ? 'enq-country-error' : undefined}
                          className={inputClass(Boolean(shownError('country')))}
                        />
                      </Field>
                      <Field id="enq-phone" label="Phone / WhatsApp" required error={shownError('phone')} hint="Include your country code.">
                        <input
                          id="enq-phone"
                          type="tel"
                          autoComplete="tel"
                          required
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          onBlur={() => markTouched('phone')}
                          placeholder="+44 / +1 / +977 ..."
                          aria-invalid={Boolean(shownError('phone'))}
                          aria-describedby={shownError('phone') ? 'enq-phone-error' : 'enq-phone-hint'}
                          className={inputClass(Boolean(shownError('phone')))}
                        />
                      </Field>
                    </div>
                  </div>

                  {/* 2. Objective */}
                  <div className="mt-10 space-y-6">
                    <GroupHeading step={2} title="Your objective" />
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
                      <div className="sm:col-span-2">
                        <Field id="enq-exp" label="Selected expedition or trek" required>
                          <div className="relative">
                            <select
                              id="enq-exp"
                              value={expedition}
                              onChange={(e) => setExpedition(e.target.value)}
                              className={`${inputClass(false)} appearance-none pr-11`}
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
                            <ChevronDown className="pointer-events-none absolute right-4 top-1/2 mt-1 h-4 w-4 -translate-y-1/2 text-[#697983]" aria-hidden="true" />
                          </div>
                        </Field>
                      </div>

                      <div>
                        <span id="enq-climbers-label" className="block text-[14px] font-semibold text-[#15212A]">Number of climbers</span>
                        <div className="mt-2 flex min-h-12 items-center justify-between rounded-xl border border-[#D6E0E6] bg-white px-1.5" role="group" aria-labelledby="enq-climbers-label">
                          <button
                            type="button"
                            onClick={() => setClimbers((n) => Math.max(1, n - 1))}
                            disabled={climbers <= 1}
                            aria-label="Decrease number of climbers"
                            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg text-[#29495D] transition-colors hover:bg-[#F4F7F9] disabled:cursor-not-allowed disabled:opacity-35 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#607E91]"
                          >
                            <Minus className="h-4 w-4" aria-hidden="true" />
                          </button>
                          <input
                            id="enq-climbers"
                            type="number"
                            min={1}
                            max={20}
                            value={climbers}
                            onChange={(e) => setClimbers(Math.min(20, Math.max(1, Number(e.target.value) || 1)))}
                            aria-labelledby="enq-climbers-label"
                            className="w-12 bg-transparent text-center text-[15px] font-semibold tabular-nums text-[#15212A] [appearance:textfield] focus:outline-none [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
                          />
                          <button
                            type="button"
                            onClick={() => setClimbers((n) => Math.min(20, n + 1))}
                            disabled={climbers >= 20}
                            aria-label="Increase number of climbers"
                            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg text-[#29495D] transition-colors hover:bg-[#F4F7F9] disabled:cursor-not-allowed disabled:opacity-35 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#607E91]"
                          >
                            <Plus className="h-4 w-4" aria-hidden="true" />
                          </button>
                        </div>
                      </div>
                    </div>

                    <fieldset>
                      <legend className="text-[14px] font-semibold text-[#15212A]">Preferred departure window</legend>
                      <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                        {DEPARTURE_OPTIONS.map((option) => {
                          const [title, detail] = option.split(' (');
                          const selected = preferredDeparture === option;
                          return (
                            <label key={option} className="cursor-pointer">
                              <input
                                type="radio"
                                name="enq-departure"
                                value={option}
                                checked={selected}
                                onChange={() => setPreferredDeparture(option)}
                                className="peer sr-only"
                              />
                              <span
                                className={`flex min-h-[60px] items-center justify-between gap-3 rounded-xl border px-4 py-3 transition-all peer-focus-visible:ring-2 peer-focus-visible:ring-[#607E91] peer-focus-visible:ring-offset-2 ${
                                  selected
                                    ? 'border-[#29495D] bg-[#F4F7F9] shadow-[inset_0_0_0_1px_#29495D]'
                                    : 'border-[#D6E0E6] bg-white hover:border-[#8295A1]'
                                }`}
                              >
                                <span>
                                  <span className="block text-[14px] font-semibold leading-5 text-[#15212A]">{title}</span>
                                  {detail && <span className="mt-0.5 block text-[12px] text-[#71818B]">{detail.replace(')', '')}</span>}
                                </span>
                                <span
                                  className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition-colors ${
                                    selected ? 'border-[#29495D] bg-[#29495D] text-white' : 'border-[#C7D4DC] bg-white text-transparent'
                                  }`}
                                  aria-hidden="true"
                                >
                                  <Check className="h-3 w-3" strokeWidth={3} />
                                </span>
                              </span>
                            </label>
                          );
                        })}
                      </div>
                    </fieldset>
                  </div>

                  {/* 3. Experience */}
                  <div className="mt-10 space-y-6">
                    <GroupHeading step={3} title="Experience & notes" />
                    <Field id="enq-experience" label="Previous mountaineering & altitude experience" hint="Optional, but it helps us suggest the right objective.">
                      <textarea
                        id="enq-experience"
                        rows={3}
                        value={experience}
                        onChange={(e) => setExperience(e.target.value)}
                        placeholder="List highest altitude reached, technical peaks climbed, or winter trekking history..."
                        aria-describedby="enq-experience-hint"
                        className={`${inputClass(false)} resize-y`}
                      />
                    </Field>
                    <Field id="enq-message" label="Additional notes or private requests">
                      <textarea
                        id="enq-message"
                        rows={4}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Single-tent preferences, helicopter return options, or training questions..."
                        className={`${inputClass(false)} resize-y`}
                      />
                    </Field>
                  </div>

                  {/* Submit */}
                  <div className="mt-10 border-t border-[#E3EAEF] pt-7">
                    {error && (
                      <p role="alert" className="mb-5 rounded-xl border border-[#E8C4C0] bg-[#FBF1F0] px-4 py-3 text-[14px] text-[#A3362F]">{error}</p>
                    )}
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                      <p className="flex items-center gap-2 text-[13px] text-[#71818B]">
                        <Clock3 className="h-4 w-4 shrink-0" strokeWidth={1.7} aria-hidden="true" />
                        We reply within 24 hours.
                      </p>
                      <button
                        type="submit"
                        disabled={submitting}
                        className="group inline-flex min-h-14 cursor-pointer items-center justify-center gap-2 rounded-full bg-[#152B38] px-9 text-[14px] font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-[#2D4859] hover:shadow-[0_14px_30px_-18px_rgba(15,42,58,0.65)] disabled:translate-y-0 disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#607E91] focus-visible:ring-offset-2"
                      >
                        {submitting ? 'Submitting enquiry...' : 'Submit expedition enquiry'}
                        {!submitting && <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />}
                      </button>
                    </div>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </div>

          {/* Right summary sidebar */}
          <aside className="space-y-5 lg:col-span-4 lg:h-fit lg:[@media(min-height:860px)]:sticky lg:[@media(min-height:860px)]:top-24">
            {selectedObj && (
              <div className="overflow-hidden rounded-[22px] border border-[#D6E0E6] bg-white shadow-[0_14px_42px_-36px_rgba(10,31,44,0.38)]">
                <div className="relative overflow-hidden bg-[#142630]">
                  <MediaImage imageKey={selectedObj.image} aspectClassName="aspect-[16/9]" className="saturate-[0.9]" />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#07131B]/60 via-transparent to-transparent" aria-hidden="true" />
                  <span className="absolute left-4 top-4 rounded-full border border-white/60 bg-white/95 px-3.5 py-2 text-[11px] font-semibold text-[#29495D] shadow-sm">Selected objective</span>
                </div>
                <div className="p-6">
                  <h3 className="font-serif text-[28px] leading-[1.08] tracking-[-0.02em] text-[#15212A]">{selectedObj.name}</h3>
                  <p className="mt-1.5 text-[13px] text-[#71818B]">
                    {selectedObj.location} · {selectedObj.elevationDisplay}
                  </p>
                  <dl className="mt-5 divide-y divide-[#E3EAEF] border-t border-[#E3EAEF] text-[13px]">
                    <div className="flex justify-between gap-4 py-3">
                      <dt className="text-[#71818B]">Duration</dt>
                      <dd className="font-semibold tabular-nums text-[#15212A]">{selectedObj.durationDisplay}</dd>
                    </div>
                    <div className="flex justify-between gap-4 py-3">
                      <dt className="text-[#71818B]">Best season</dt>
                      <dd className="font-semibold text-[#15212A]">{selectedObj.bestSeason}</dd>
                    </div>
                    <div className="flex justify-between gap-4 py-3">
                      <dt className="shrink-0 text-[#71818B]">Guiding ratio</dt>
                      <dd className="max-w-[190px] text-right font-semibold text-[#15212A]">{selectedObj.teamRatio}</dd>
                    </div>
                  </dl>
                </div>
              </div>
            )}

            <div className="rounded-[22px] border border-[#D6E0E6] bg-white p-6 shadow-[0_14px_42px_-36px_rgba(10,31,44,0.38)]">
              <p className="font-mono text-[11px] font-semibold tracking-[0.18em] uppercase text-[#526C7D]">What happens next</p>
              <ol className="mt-5 space-y-5">
                {NEXT_STEPS.map((step, index) => (
                  <li key={step.title} className="flex gap-4">
                    <span className="relative flex flex-col items-center">
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#C7D4DC] bg-[#F4F7F9] font-mono text-[11px] font-semibold text-[#29495D]">{index + 1}</span>
                      {index < NEXT_STEPS.length - 1 && <span className="mt-1 w-px flex-1 bg-[#D6E0E6]" aria-hidden="true" />}
                    </span>
                    <div className="pb-1">
                      <p className="text-[14px] font-semibold text-[#15212A]">{step.title}</p>
                      <p className="mt-1 text-[13px] leading-5 text-[#697983]">{step.body}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <div className="rounded-[22px] bg-[#152B38] p-6 text-white shadow-[0_20px_50px_-34px_rgba(10,31,44,0.7)]">
              <h3 className="font-serif text-[24px] leading-[1.1] tracking-[-0.015em]">Prefer direct messaging?</h3>
              <p className="mt-2 text-[14px] leading-6 text-[#C9D8E1]">
                Connect directly with our Kathmandu Lazimpat office on WhatsApp for rapid permit or schedule answers.
              </p>
              <a
                href="https://wa.me/9779800000000"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-white px-4 py-3 text-[13px] font-semibold text-[#152B38] transition-colors duration-300 hover:bg-[#D8E4EB] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#152B38]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Message Operations on WhatsApp</span>
              </a>
            </div>
          </aside>
        </div>
      </section>

      {/* Still deciding */}
      <section aria-label="Still deciding" className="border-t border-[#D6E0E6] bg-[#F4F7F9]">
        <div className="mx-auto max-w-[1280px] px-6 py-12 lg:px-10 lg:py-16">
          <div className="mb-8 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-[11px] font-semibold tracking-[0.18em] uppercase text-[#526C7D]">Not ready yet?</p>
              <h2 className="mt-3 font-serif text-[32px] leading-[1.05] tracking-[-0.025em] text-[#15212A] sm:text-[38px]">
                Keep exploring
                <span className="block text-[#536E80]">before you enquire.</span>
              </h2>
            </div>
          </div>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {EXPLORE_LINKS.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className="group flex flex-col rounded-[22px] border border-[#D6E0E6] bg-white p-6 shadow-[0_14px_42px_-36px_rgba(10,31,44,0.38)] transition-all duration-500 hover:-translate-y-1 hover:border-[#AEBFC9] hover:shadow-[0_26px_60px_-38px_rgba(10,31,44,0.52)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#607E91] focus-visible:ring-offset-2"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-full border border-[#C7D4DC] bg-[#F4F7F9] text-[#29495D] transition-colors group-hover:border-[#29495D] group-hover:bg-[#29495D] group-hover:text-white">
                    <Icon className="h-5 w-5" strokeWidth={1.7} aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 font-serif text-[24px] leading-[1.1] tracking-[-0.015em] text-[#15212A]">{item.title}</h3>
                  <p className="mt-2 text-[14px] leading-6 text-[#697983]">{item.body}</p>
                  <span className="mt-5 inline-flex items-center gap-2 text-[13px] font-semibold text-[#29495D]">
                    Learn more
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
