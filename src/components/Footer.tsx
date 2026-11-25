import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';

export function Footer() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');

  const handleSubscribe = async (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setStatus('submitting');
    setMessage('');
    try {
      const res = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      if (!res.ok) {
        setStatus('error');
        setMessage(data.error ?? 'Subscription could not be completed.');
        return;
      }
      setStatus('success');
      setMessage(data.message ?? 'Subscribed to seasonal dispatches.');
      setEmail('');
    } catch {
      setStatus('error');
      setMessage('Unable to reach server. Please try again.');
    }
  };

  return (
    <footer className="border-t border-[#E8EAE6] bg-white text-[#171A18]">
      <div className="mx-auto max-w-[1360px] px-6 py-16 lg:px-10 lg:py-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Brand & Newsletter */}
          <div className="lg:col-span-4 space-y-6">
            <div>
              <Link to="/" className="font-serif text-2xl font-medium tracking-tight text-[#171A18]">
                Summit House
              </Link>
              <p className="mt-1 text-[12px] tracking-wider text-[#747A75]">
                Nepal · High Altitude Expeditions
              </p>
            </div>
            <p className="max-w-sm text-[14px] leading-relaxed text-[#747A75]">
              An independent Kathmandu-based mountaineering house guiding 8,000-metre peaks, technical Nepalese climbs, Seven Summits, and private Himalayan treks.
            </p>

            <div className="pt-2">
              <p className="text-[13px] font-medium text-[#171A18]">Seasonal Weather &amp; Dispatch Notes</p>
              <form onSubmit={handleSubscribe} className="mt-3 flex max-w-sm border border-[#E8EAE6] focus-within:border-[#536B5B]">
                <label htmlFor="footer-newsletter" className="sr-only">
                  Email address for newsletter
                </label>
                <input
                  id="footer-newsletter"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email address"
                  className="w-full bg-white px-3.5 py-2.5 text-[13px] text-[#171A18] placeholder:text-[#747A75] focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  aria-label="Subscribe to newsletter"
                  className="flex items-center justify-center bg-[#171A18] px-4 text-white transition-colors hover:bg-[#536B5B] disabled:opacity-60 cursor-pointer"
                >
                  {status === 'success' ? (
                    <Check className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  )}
                </button>
              </form>
              {message && (
                <p
                  className={`mt-2 text-[12px] ${
                    status === 'error' ? 'text-red-700' : 'text-[#536B5B]'
                  }`}
                >
                  {message}
                </p>
              )}
            </div>
          </div>

          {/* Navigation Columns */}
          <div className="lg:col-span-8 grid grid-cols-2 gap-8 sm:grid-cols-4">
            <div>
              <h3 className="font-serif text-[18px] text-[#171A18]">Expeditions</h3>
              <ul className="mt-4 space-y-2.5 text-[13px] text-[#747A75]">
                <li><Link to="/8000m-peaks" className="hover:text-[#171A18] transition-colors">All 14 Eight-Thousanders</Link></li>
                <li><Link to="/expeditions/everest" className="hover:text-[#171A18] transition-colors">Mount Everest</Link></li>
                <li><Link to="/expeditions/k2" className="hover:text-[#171A18] transition-colors">K2 Karakoram</Link></li>
                <li><Link to="/expeditions/manaslu" className="hover:text-[#171A18] transition-colors">Manaslu</Link></li>
                <li><Link to="/seven-summits" className="hover:text-[#171A18] transition-colors">Seven Summits</Link></li>
                <li><Link to="/expeditions" className="hover:text-[#171A18] transition-colors">All Expeditions</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="font-serif text-[18px] text-[#171A18]">Peak Climbing</h3>
              <ul className="mt-4 space-y-2.5 text-[13px] text-[#747A75]">
                <li><Link to="/peak-climbing" className="hover:text-[#171A18] transition-colors">6,000m – 7,000m Peaks</Link></li>
                <li><Link to="/expeditions/ama-dablam" className="hover:text-[#171A18] transition-colors">Ama Dablam</Link></li>
                <li><Link to="/expeditions/himlung-himal" className="hover:text-[#171A18] transition-colors">Himlung Himal</Link></li>
                <li><Link to="/expeditions/island-peak" className="hover:text-[#171A18] transition-colors">Island Peak</Link></li>
                <li><Link to="/expeditions/lobuche-east" className="hover:text-[#171A18] transition-colors">Lobuche East</Link></li>
                <li><Link to="/expeditions/mera-peak" className="hover:text-[#171A18] transition-colors">Mera Peak</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="font-serif text-[18px] text-[#171A18]">Trekking</h3>
              <ul className="mt-4 space-y-2.5 text-[13px] text-[#747A75]">
                <li><Link to="/trekking" className="hover:text-[#171A18] transition-colors">All Trekking Routes</Link></li>
                <li><Link to="/trekking/everest-base-camp" className="hover:text-[#171A18] transition-colors">Everest Base Camp</Link></li>
                <li><Link to="/trekking/everest-three-passes" className="hover:text-[#171A18] transition-colors">Everest Three Passes</Link></li>
                <li><Link to="/trekking/manaslu-circuit" className="hover:text-[#171A18] transition-colors">Manaslu Circuit</Link></li>
                <li><Link to="/trekking/upper-mustang" className="hover:text-[#171A18] transition-colors">Upper Mustang</Link></li>
                <li><Link to="/trekking/annapurna-base-camp" className="hover:text-[#171A18] transition-colors">Annapurna Base Camp</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="font-serif text-[18px] text-[#171A18]">House &amp; Desk</h3>
              <ul className="mt-4 space-y-2.5 text-[13px] text-[#747A75]">
                <li><Link to="/about" className="hover:text-[#171A18] transition-colors">About Us</Link></li>
                <li><Link to="/team" className="hover:text-[#171A18] transition-colors">Our Team</Link></li>
                <li><Link to="/safety" className="hover:text-[#171A18] transition-colors">Safety &amp; Responsibility</Link></li>
                <li><Link to="/training" className="hover:text-[#171A18] transition-colors">Training &amp; Prep</Link></li>
                <li><Link to="/gallery" className="hover:text-[#171A18] transition-colors">Gallery</Link></li>
                <li><Link to="/journal" className="hover:text-[#171A18] transition-colors">Journal</Link></li>
                <li><Link to="/faq" className="hover:text-[#171A18] transition-colors">FAQ</Link></li>
              </ul>
            </div>
          </div>
        </div>

        {/* Kathmandu Office & Legal Bar */}
        <div className="mt-14 flex flex-col justify-between gap-6 border-t border-[#E8EAE6] pt-8 text-[12px] text-[#747A75] md:flex-row md:items-center">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <span>Lazimpat Ward 2, Kathmandu 44600, Nepal</span>
            <span aria-hidden="true">·</span>
            <a href="mailto:expeditions@summithouse.np" className="hover:text-[#171A18] transition-colors">
              expeditions@summithouse.np
            </a>
            <span aria-hidden="true">·</span>
            <span>WhatsApp Desk: +977 980-000-0000 (Placeholder)</span>
          </div>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <Link to="/contact" className="hover:text-[#171A18] transition-colors">Contact</Link>
            <Link to="/privacy" className="hover:text-[#171A18] transition-colors">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-[#171A18] transition-colors">Terms &amp; Conditions</Link>
            <span>© {new Date().getFullYear()} Summit House Nepal</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
