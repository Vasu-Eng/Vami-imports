import { Handshake, Compass, Ship, FlaskConical, Network } from 'lucide-react';
import { AppRoute } from '../types';
import { GENERATED_IMAGES } from '../data/catalog';
import { EditorialPlate, ResilientImage } from '../components/EditorialPlates';

interface GlobalSourcingPageProps {
  onNavigate: (route: AppRoute) => void;
}

export function GlobalSourcingPage({ onNavigate }: GlobalSourcingPageProps) {
  return (
    <>
      {/* Global Sourcing Hero Banner */}
      <section className="relative bg-primary text-on-primary overflow-hidden">
        <ResilientImage
          src={GENERATED_IMAGES.globalLogisticsPort}
          alt="International maritime container port at golden hour"
          className="absolute inset-0 w-full h-full object-cover opacity-55"
        />
        <div
          className="absolute inset-0 bg-primary/80 md:bg-transparent md:bg-gradient-to-r md:from-primary md:via-primary/95 md:to-primary/65"
          aria-hidden="true"
        />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28">
          <div className="max-w-2xl flex flex-col gap-5">
            <div className="flex items-center gap-3">
              <span className="w-8 h-px bg-secondary" aria-hidden="true" />
              <span className="font-label text-label-md uppercase tracking-widest text-on-primary">
                International Trade Operations
              </span>
            </div>
            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-primary text-balance">
              Global Sourcing &amp; Supply Chain Precision.
            </h1>
            <p className="font-body text-body-lg text-on-primary/90 text-pretty">
              From direct origin procurement to port clearance and regional distribution, Vamiimports manages
              every link of the international food and beverage supply chain.
            </p>
          </div>
        </div>
      </section>

      {/* Five Core Capabilities */}
      <section className="py-16 md:py-24 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6 items-stretch">
            <div className="lg:col-span-3 p-8 rounded bg-surface-container-lowest border border-outline-variant flex flex-col gap-4">
              <Handshake className="w-8 h-8 text-primary" aria-hidden="true" />
              <h2 className="font-headline text-headline-sm text-on-surface">Global Supplier Partnerships</h2>
              <p className="font-body text-body-md text-on-surface-variant text-pretty">
                Long-term alliances with established agricultural cooperatives, specialty food artisans, and
                certified beverage manufacturers across key producing regions.
              </p>
            </div>

            <div className="lg:col-span-3 p-8 rounded bg-surface-container-lowest border border-outline-variant flex flex-col gap-4">
              <Compass className="w-8 h-8 text-primary" aria-hidden="true" />
              <h2 className="font-headline text-headline-sm text-on-surface">International Procurement</h2>
              <p className="font-body text-body-md text-on-surface-variant text-pretty">
                Strategic commodity and finished-goods purchasing aligned with harvest calendars, contract
                pricing stability, and destination market specifications.
              </p>
            </div>

            <div className="lg:col-span-2 p-8 rounded bg-surface-container-lowest border border-outline-variant flex flex-col gap-4">
              <Ship className="w-8 h-8 text-primary" aria-hidden="true" />
              <h2 className="font-headline text-headline-sm text-on-surface">
                Import &amp; Logistics Capabilities
              </h2>
              <p className="font-body text-body-md text-on-surface-variant text-pretty">
                Coordinated ocean, air, and overland freight with customs brokerage and temperature-controlled
                transit management.
              </p>
            </div>

            <div className="lg:col-span-2 p-8 rounded bg-surface-container-lowest border border-outline-variant flex flex-col gap-4">
              <FlaskConical className="w-8 h-8 text-primary" aria-hidden="true" />
              <h2 className="font-headline text-headline-sm text-on-surface">Product Quality Assurance</h2>
              <p className="font-body text-body-md text-on-surface-variant text-pretty">
                Pre-shipment sampling, batch documentation verification, and labeling compliance checks tailored
                to local food regulations.
              </p>
            </div>

            <div className="lg:col-span-2 p-8 rounded bg-surface-container-lowest border border-outline-variant flex flex-col gap-4">
              <Network className="w-8 h-8 text-primary" aria-hidden="true" />
              <h2 className="font-headline text-headline-sm text-on-surface">Supply Chain Management</h2>
              <p className="font-body text-body-md text-on-surface-variant text-pretty">
                End-to-end inventory forecasting, buffer stock coordination, and scheduled B2B replenishment
                for commercial partners.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Quality Assurance Showcase */}
      <section className="py-16 md:py-24 bg-surface-container-low border-y border-outline-variant">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6">
              <div className="rounded overflow-hidden border border-outline-variant bg-surface-container-lowest aspect-[4/3]">
                <EditorialPlate variant="quality" className="w-full h-full" />
              </div>
            </div>
            <div className="lg:col-span-6 flex flex-col gap-5">
              <span className="font-label text-label-md uppercase tracking-widest text-primary">
                Compliance &amp; Traceability
              </span>
              <h2 className="font-display text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
                Structured Oversight from Origin to Destination
              </h2>
              <p className="font-body text-body-md text-on-surface-variant text-pretty">
                Every commercial shipment is supported by complete export documentation, phytosanitary and
                origin records where applicable, and clear batch-level traceability.
              </p>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-sm bg-primary text-on-primary font-label text-label-lg hover:bg-charcoal transition-colors whitespace-nowrap cursor-pointer"
                >
                  Discuss Sourcing Requirements
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
