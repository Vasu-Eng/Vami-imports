import { AppRoute, ProductCategoryId } from '../types';
import { GENERATED_IMAGES } from '../data/catalog';
import { EditorialPlate, ResilientImage } from '../components/EditorialPlates';

interface AboutPageProps {
  onNavigate: (route: AppRoute, options?: { category?: ProductCategoryId }) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <>
      {/* Editorial Page Header */}
      <section className="py-16 md:py-24 bg-surface border-b border-outline-variant">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl flex flex-col gap-6">
            <div className="flex items-center gap-3">
              <span className="w-8 h-px bg-secondary" aria-hidden="true" />
              <span className="font-label text-label-md uppercase tracking-widest text-primary">
                About Vamiimports
              </span>
            </div>
            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface text-balance">
              A Trusted Bridge in International Food &amp; Beverage Trade.
            </h1>
            <p className="font-body text-body-lg text-on-surface-variant text-pretty max-w-2xl">
              Vamiimports is an international food and beverage import and trading house dedicated to
              connecting high-integrity global producers with commercial buyers, wholesalers, retailers, and
              hospitality groups.
            </p>
          </div>
        </div>
      </section>

      {/* Company Introduction & Large Editorial Photo */}
      <section className="py-16 md:py-24 bg-surface-container-lowest">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7">
              <div className="rounded overflow-hidden border border-outline-variant">
                <ResilientImage
                  src={GENERATED_IMAGES.aboutSourcingEditorial}
                  alt="Vamiimports global sourcing and botanical inventory"
                  className="w-full aspect-[4/3] object-cover"
                />
              </div>
            </div>
            <div className="lg:col-span-5 flex flex-col gap-5">
              <span className="font-label text-label-md uppercase tracking-widest text-primary">
                Company Introduction
              </span>
              <h2 className="font-display text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
                Built for Commercial Reliability.
              </h2>
              <p className="font-body text-body-md text-on-surface-variant text-pretty">
                Operating across B2B import, distribution, and supply, Vamiimports manages the complexities
                of cross-border food trade so our partners can focus on their markets.
              </p>
              <p className="font-body text-body-md text-on-surface-variant text-pretty">
                Whether supplying bulk functional ingredients to FMCG manufacturers or curated specialty lines
                to hotel and retail groups, we prioritize consistency, documentation accuracy, and responsive
                trade service.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-16 md:py-24 bg-primary text-on-primary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16">
            <div className="p-8 md:p-10 rounded border border-on-primary/15 bg-on-primary/5 flex flex-col gap-4">
              <span className="font-label text-label-md uppercase tracking-widest text-secondary">
                Our Vision
              </span>
              <h2 className="font-display text-headline-md text-on-primary">
                Setting the Benchmark for Cross-Border Culinary Trade
              </h2>
              <p className="font-body text-body-md text-on-primary/85 text-pretty">
                To be the preferred international food and beverage import partner recognized for provenance
                integrity, supply chain transparency, and enduring commercial relationships.
              </p>
            </div>

            <div className="p-8 md:p-10 rounded border border-on-primary/15 bg-on-primary/5 flex flex-col gap-4">
              <span className="font-label text-label-md uppercase tracking-widest text-secondary">
                Our Mission
              </span>
              <h2 className="font-display text-headline-md text-on-primary">
                Delivering Global Quality with Local Precision
              </h2>
              <p className="font-body text-body-md text-on-primary/85 text-pretty">
                To source, import, and distribute distinguished food and beverage products through disciplined
                supplier partnerships, strict quality governance, and dependable B2B logistics.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Sourcing Philosophy & Quality/Reliability */}
      <section className="py-16 md:py-24 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5 flex flex-col gap-3">
              <span className="font-label text-label-md uppercase tracking-widest text-primary">
                Sourcing Philosophy
              </span>
              <h2 className="font-display text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
                Provenance First, Always.
              </h2>
            </div>
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="p-6 rounded bg-surface-container-lowest border border-outline-variant flex flex-col gap-2">
                <h3 className="font-headline text-headline-sm text-on-surface">Direct Origin Alignment</h3>
                <p className="font-body text-body-md text-on-surface-variant text-pretty">
                  We work closely with primary producers and export-ready processors to preserve authenticity
                  and reduce unnecessary intermediaries.
                </p>
              </div>
              <div className="p-6 rounded bg-surface-container-lowest border border-outline-variant flex flex-col gap-2">
                <h3 className="font-headline text-headline-sm text-on-surface">Responsible Continuity</h3>
                <p className="font-body text-body-md text-on-surface-variant text-pretty">
                  Multi-harvest planning and dual-corridor logistics protect our B2B clients against seasonal
                  volatility.
                </p>
              </div>
            </div>
          </div>

          <div className="h-px bg-outline-variant" aria-hidden="true" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 flex flex-col gap-5">
              <span className="font-label text-label-md uppercase tracking-widest text-primary">
                Quality &amp; Reliability
              </span>
              <h2 className="font-display text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
                Uncompromising Standards Across Every Shipment.
              </h2>
              <p className="font-body text-body-md text-on-surface-variant text-pretty">
                Every product line enters our portfolio only after thorough specification verification,
                packaging integrity review, and regulatory compliance checks for destination markets.
              </p>
              <p className="font-body text-body-md text-on-surface-variant text-pretty">
                Our approach to international trade combines clear incoterms, proactive customs
                documentation, and responsive communication from contract to delivery.
              </p>
            </div>
            <div className="lg:col-span-6">
              <div className="rounded overflow-hidden border border-outline-variant bg-surface-container-lowest aspect-[4/3]">
                <EditorialPlate variant="quality" className="w-full h-full" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Band */}
      <section className="py-16 bg-primary-container border-t border-outline-variant">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center gap-6">
          <h2 className="font-display text-display-md-mobile md:text-display-md text-on-primary-container text-balance">
            Let&apos;s Build a Global Food Connection.
          </h2>
          <div className="flex flex-wrap justify-center gap-4">
            <button
              type="button"
              onClick={() => onNavigate('products', { category: 'all' })}
              className="inline-flex items-center justify-center px-6 py-3 rounded-sm border border-primary text-primary font-label text-label-lg hover:bg-primary hover:text-on-primary transition-colors whitespace-nowrap cursor-pointer"
            >
              Explore Our Products
            </button>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="inline-flex items-center justify-center px-6 py-3 rounded-sm bg-primary text-on-primary font-label text-label-lg hover:bg-charcoal transition-colors whitespace-nowrap cursor-pointer"
            >
              Contact Our Team
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
