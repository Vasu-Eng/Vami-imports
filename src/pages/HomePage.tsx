import { useState } from 'react';
import {
  ArrowRight,
  Globe,
  BadgeCheck,
  Truck,
  Package,
  Handshake,
} from 'lucide-react';
import { AppRoute, ProductCategoryId } from '../types';
import { GENERATED_IMAGES, HOME_CATEGORIES, SOURCING_NODES } from '../data/catalog';
import { WORLD_DOTS_PATH } from '../data/worldDots';

const SOURCING_ROUTES: [string, string][] = [
  ['americas-north', 'europe-med'],
  ['americas-south', 'africa-east'],
  ['europe-med', 'asia-east'],
  ['africa-east', 'asia-east'],
  ['asia-east', 'oceania'],
];
import { EditorialPlate, ResilientImage } from '../components/EditorialPlates';

interface HomePageProps {
  onNavigate: (route: AppRoute, options?: { category?: ProductCategoryId }) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const [selectedNodeId, setSelectedNodeId] = useState<string>('europe-med');
  const activeNode = SOURCING_NODES.find((node) => node.id === selectedNodeId) ?? SOURCING_NODES[2];

  return (
    <>
      {/* Hero Section */}
      <section className="relative bg-primary text-on-primary overflow-hidden">
        <ResilientImage
          src={GENERATED_IMAGES.heroGlobalTrade}
          alt="International food ingredients, olive oil, coffee beans, and botanicals"
          className="absolute inset-0 w-full h-full object-cover opacity-65"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-primary via-primary/90 to-primary/45"
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28 lg:py-36">
          <div className="max-w-2xl flex flex-col gap-6">
            <div className="flex items-center gap-3">
              <span className="w-8 h-px bg-secondary" aria-hidden="true" />
              <span className="font-label text-label-md uppercase tracking-widest text-secondary">
                International Food &amp; Beverage Trading
              </span>
            </div>

            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-primary text-balance">
              Connecting Global Flavours to Local Markets.
            </h1>

            <p className="font-body text-body-lg text-on-primary/90 text-pretty max-w-xl">
              Your trusted partner in international food and beverage sourcing, imports, and distribution.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                type="button"
                onClick={() => onNavigate('products')}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-sm bg-secondary text-on-secondary font-label text-label-lg transition-colors duration-150 hover:bg-surface-container-lowest hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Explore Our Products</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-sm border border-on-primary/50 bg-transparent text-on-primary font-label text-label-lg transition-colors duration-150 hover:bg-surface-container-lowest hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-on-primary whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Partner With Us</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-16 md:py-24 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
            <div className="lg:col-span-6 flex flex-col gap-6">
              <div className="flex items-center gap-3">
                <span className="w-6 h-px bg-secondary" aria-hidden="true" />
                <span className="font-label text-label-md uppercase tracking-widest text-primary">
                  Our Commitment
                </span>
              </div>
              <h2 className="font-display text-display-md-mobile md:text-display-md text-on-surface text-balance">
                Bringing the World&apos;s Finest Food &amp; Beverages Closer.
              </h2>
              <p className="font-body text-body-lg text-on-surface-variant text-pretty">
                Vamiimports bridges international food producers with regional distributors, wholesalers,
                retailers, hospitality groups, and FMCG enterprises.
              </p>
              <p className="font-body text-body-md text-on-surface-variant text-pretty">
                Through disciplined supplier selection, transparent import operations, and dependable
                cold-chain and ambient logistics, we deliver consistent product quality from origin markets
                directly to commercial shelves and kitchens.
              </p>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="inline-flex items-center gap-2 font-label text-label-lg text-primary border-b border-secondary pb-1 hover:text-charcoal transition-colors duration-150 cursor-pointer"
                >
                  <span>Discover Our Story</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded overflow-hidden border border-outline-variant bg-surface-container-lowest">
                <ResilientImage
                  src={GENERATED_IMAGES.aboutSourcingEditorial}
                  alt="International food and botanical sourcing warehouse"
                  className="w-full aspect-[4/3] object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Product Categories */}
      <section className="py-16 md:py-24 bg-surface-container-low border-y border-outline-variant">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl flex flex-col gap-3">
              <span className="font-label text-label-md uppercase tracking-widest text-primary">
                Portfolio Overview
              </span>
              <h2 className="font-display text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
                Curated B2B Product Categories
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('products', { category: 'all' })}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-sm border border-primary bg-transparent text-primary font-label text-label-lg transition-colors duration-150 hover:bg-primary hover:text-on-primary self-start md:self-auto whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>View Full Catalogue</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6 items-stretch">
            {HOME_CATEGORIES.map((category) => (
              <button
                key={category.id}
                type="button"
                onClick={() => onNavigate('products', { category: category.filterKey })}
                className={`${category.spanClass} group flex flex-col text-left bg-surface-container-lowest border border-outline-variant rounded overflow-hidden transition-all duration-200 hover:border-secondary hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-pointer`}
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-surface-container">
                  {category.imageSrc ? (
                    <ResilientImage
                      src={category.imageSrc}
                      alt={category.imageAlt}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  ) : (
                    <EditorialPlate
                      variant={category.editorialPlate ?? 'bulk'}
                      className="w-full h-full transition-transform duration-300 group-hover:scale-105"
                    />
                  )}
                </div>
                <div className="p-6 flex flex-col gap-2 flex-1 w-full">
                  <div className="flex items-center justify-between gap-2 w-full">
                    <h3 className="font-headline text-headline-sm text-on-surface group-hover:text-primary transition-colors">
                      {category.title}
                    </h3>
                    <ArrowRight
                      className="w-5 h-5 text-primary shrink-0 transition-transform duration-200 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </div>
                  <p className="font-body text-body-md text-on-surface-variant text-pretty">
                    {category.description}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Vamiimports */}
      <section className="py-16 md:py-24 bg-primary text-on-primary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-4 flex flex-col gap-4">
              <span className="font-label text-label-md uppercase tracking-widest text-secondary">
                Why Vamiimports
              </span>
              <h2 className="font-display text-headline-lg-mobile md:text-headline-lg text-on-primary text-balance">
                Why Choose Vamiimports?
              </h2>
              <p className="font-body text-body-md text-on-primary/80 text-pretty">
                Built on operational discipline, direct origin relationships, and dependable B2B execution.
              </p>
            </div>

            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="p-6 rounded border border-on-primary/15 bg-on-primary/5 flex flex-col gap-3">
                <Globe className="w-7 h-7 text-secondary" aria-hidden="true" />
                <h3 className="font-headline text-headline-sm text-on-primary">Global Supplier Network</h3>
                <p className="font-body text-body-md text-on-primary/80 text-pretty">
                  Direct partnerships with vetted agricultural cooperatives, specialty processors, and
                  international beverage producers.
                </p>
              </div>

              <div className="p-6 rounded border border-on-primary/15 bg-on-primary/5 flex flex-col gap-3">
                <BadgeCheck className="w-7 h-7 text-secondary" aria-hidden="true" />
                <h3 className="font-headline text-headline-sm text-on-primary">Quality-Focused Sourcing</h3>
                <p className="font-body text-body-md text-on-primary/80 text-pretty">
                  Rigorous product specification review, batch traceability, and sensory consistency checks
                  before shipment.
                </p>
              </div>

              <div className="p-6 rounded border border-on-primary/15 bg-on-primary/5 flex flex-col gap-3">
                <Truck className="w-7 h-7 text-secondary" aria-hidden="true" />
                <h3 className="font-headline text-headline-sm text-on-primary">Reliable Import Operations</h3>
                <p className="font-body text-body-md text-on-primary/80 text-pretty">
                  End-to-end customs clearance, freight coordination, and temperature-controlled warehousing
                  built for continuity.
                </p>
              </div>

              <div className="p-6 rounded border border-on-primary/15 bg-on-primary/5 flex flex-col gap-3">
                <Package className="w-7 h-7 text-secondary" aria-hidden="true" />
                <h3 className="font-headline text-headline-sm text-on-primary">Competitive B2B Solutions</h3>
                <p className="font-body text-body-md text-on-primary/80 text-pretty">
                  Flexible container, pallet, and private-label supply programs tailored for wholesalers,
                  retailers, and HoReCa.
                </p>
              </div>

              <div className="sm:col-span-2 p-6 rounded border border-secondary/40 bg-on-primary/5 flex flex-col sm:flex-row sm:items-center gap-4">
                <Handshake className="w-8 h-8 text-secondary shrink-0" aria-hidden="true" />
                <div className="flex flex-col gap-1">
                  <h3 className="font-headline text-headline-sm text-on-primary">
                    Long-Term Business Partnerships
                  </h3>
                  <p className="font-body text-body-md text-on-primary/80 text-pretty">
                    Dedicated trade account management focused on multi-season supply stability and shared
                    commercial growth.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Global Sourcing Map Section */}
      <section className="py-16 md:py-24 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto text-center flex flex-col gap-4 mb-12">
            <span className="font-label text-label-md uppercase tracking-widest text-primary">
              International Network
            </span>
            <h2 className="font-display text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
              Global Sourcing &amp; Distribution Network
            </h2>
            <p className="font-body text-body-md text-on-surface-variant text-pretty">
              Coordinating international procurement corridors from origin agricultural regions to regional
              wholesale and retail hubs.
            </p>
          </div>

          <div className="rounded border border-outline-variant bg-surface-container-lowest p-6 md:p-10">
            <svg
              viewBox="0 0 1000 460"
              className="w-full h-auto"
              role="img"
              aria-label="Stylized world map illustrating international sourcing and distribution corridors"
            >
              <rect width="1000" height="460" fill="#FFFFFF" />
              {/* Dotted World Map */}
              <path
                d={WORLD_DOTS_PATH}
                fill="none"
                stroke="#D5DED7"
                strokeWidth="5"
                strokeLinecap="round"
              />

              {/* Trade Corridor Arcs (drawn node to node) */}
              <g fill="none" stroke="#C6A66B" strokeWidth="1.75" strokeDasharray="5 4">
                {SOURCING_ROUTES.map(([fromId, toId]) => {
                  const a = SOURCING_NODES.find((n) => n.id === fromId)!;
                  const b = SOURCING_NODES.find((n) => n.id === toId)!;
                  const steep = Math.abs(b.cy - a.cy) > Math.abs(b.cx - a.cx);
                  const mx = steep ? Math.max(a.cx, b.cx) + 30 : (a.cx + b.cx) / 2;
                  const my = steep
                    ? (a.cy + b.cy) / 2
                    : Math.min(a.cy, b.cy) - Math.abs(b.cx - a.cx) * 0.18 - 20;
                  return <path key={`${fromId}-${toId}`} d={`M${a.cx},${a.cy} Q${mx},${my} ${b.cx},${b.cy}`} />;
                })}
              </g>

              {/* Interactive Sourcing & Distribution Nodes */}
              <g>
                {SOURCING_NODES.map((node) => {
                  const isSelected = node.id === activeNode.id;
                  const radius = isSelected ? 9 : node.isPrimaryHub ? 7 : 6;
                  return (
                    <g
                      key={node.id}
                      className="cursor-pointer"
                      onClick={() => setSelectedNodeId(node.id)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setSelectedNodeId(node.id);
                        }
                      }}
                      tabIndex={0}
                      role="button"
                      aria-label={`Inspect ${node.region}: ${node.hub}`}
                    >
                      {isSelected && (
                        <circle
                          cx={node.cx}
                          cy={node.cy}
                          r={16}
                          fill="#C6A66B"
                          fillOpacity="0.22"
                        />
                      )}
                      <circle
                        cx={node.cx}
                        cy={node.cy}
                        r={radius}
                        fill={isSelected ? '#C6A66B' : '#153D32'}
                        stroke={isSelected ? '#153D32' : '#C6A66B'}
                        strokeWidth={isSelected ? 2.5 : 2}
                      />
                    </g>
                  );
                })}
              </g>
            </svg>

            <div className="mt-6 pt-6 border-t border-outline-variant grid grid-cols-1 md:grid-cols-3 gap-6 items-center text-center md:text-left">
              <div className="flex items-center justify-center md:justify-start gap-3">
                <span
                  className="w-3 h-3 rounded-full bg-primary border-2 border-secondary shrink-0"
                  aria-hidden="true"
                />
                <span className="font-body text-body-sm text-on-surface-variant">
                  <strong className="font-semibold text-on-surface">{activeNode.region}:</strong>{' '}
                  {activeNode.commodities}
                </span>
              </div>
              <div className="flex items-center justify-center md:justify-start gap-3">
                <span className="w-6 h-0.5 bg-secondary shrink-0" aria-hidden="true" />
                <span className="font-body text-body-sm text-on-surface-variant">
                  International Maritime &amp; Air Corridors
                </span>
              </div>
              <div className="flex items-center justify-center md:justify-end">
                <button
                  type="button"
                  onClick={() => onNavigate('global-sourcing')}
                  className="font-label text-label-lg text-primary hover:underline whitespace-nowrap cursor-pointer"
                >
                  Explore Sourcing Capabilities →
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action Band */}
      <section className="py-16 md:py-20 bg-primary-container border-t border-outline-variant">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center gap-6">
          <span className="font-label text-label-md uppercase tracking-widest text-primary">
            Trade Partnerships
          </span>
          <h2 className="font-display text-display-md-mobile md:text-display-md text-on-primary-container text-balance">
            Let&apos;s Build a Global Food Connection.
          </h2>
          <p className="font-body text-body-lg text-on-surface-variant max-w-2xl text-pretty">
            Speak with our international procurement and distribution team to discuss product specifications,
            volume programs, and regional supply.
          </p>
          <button
            type="button"
            onClick={() => onNavigate('contact')}
            className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-sm bg-primary text-on-primary font-label text-label-lg transition-colors duration-150 hover:bg-charcoal cursor-pointer"
          >
            Contact Our Team
          </button>
        </div>
      </section>
    </>
  );
}
