import { PageHeader } from '../components/PageHeader';

interface LegalPageProps {
  mode: 'privacy' | 'terms';
}

export function LegalPage({ mode }: LegalPageProps) {
  const isPrivacy = mode === 'privacy';

  return (
    <div className="bg-white">
      <PageHeader
        kicker="Summit House Governance"
        title={isPrivacy ? 'Privacy Policy' : 'Terms & Conditions'}
        description={
          isPrivacy
            ? 'How Summit House handles climber medical questionnaires, passport permit records, and enquiry communications.'
            : 'Operational terms governing Himalayan climbing permits, high-altitude evacuation insurance, weather delays, and booking deposits.'
        }
        breadcrumb={[
          { label: 'Home', to: '/' },
          { label: isPrivacy ? 'Privacy Policy' : 'Terms & Conditions' },
        ]}
      />

      <section className="mx-auto max-w-[820px] space-y-6 px-6 py-16 text-[15px] leading-relaxed text-[#747A75] lg:px-10">
        {isPrivacy ? (
          <>
            <h2 className="font-serif text-[26px] text-[#171A18]">1. Information Collected</h2>
            <p>
              When you submit an expedition enquiry or contact form, Summit House collects your name, email address, phone/WhatsApp contact, country of residence, and voluntary mountaineering history strictly to evaluate expedition readiness and prepare route dossiers.
            </p>
            <h2 className="font-serif text-[26px] text-[#171A18]">2. Permit &amp; Aviation Compliance</h2>
            <p>
              For confirmed departures, passport and evacuation insurance details are shared solely with the Nepal Department of Tourism, national park authorities, and domestic airlines as mandated by law.
            </p>
          </>
        ) : (
          <>
            <h2 className="font-serif text-[26px] text-[#171A18]">1. Mandatory High-Altitude Insurance</h2>
            <p>
              Every expedition and trekking guest must hold valid emergency medical and helicopter evacuation coverage up to the maximum summit elevation of their itinerary before departing Kathmandu.
            </p>
            <h2 className="font-serif text-[26px] text-[#171A18]">2. Mountain Authority &amp; Turnaround Decisions</h2>
            <p>
              Lead guides and Expedition Directors retain sole operational authority over route progression, weather turnarounds, and mandatory descents in the event of acute altitude illness or objective hazards.
            </p>
          </>
        )}
      </section>
    </div>
  );
}
