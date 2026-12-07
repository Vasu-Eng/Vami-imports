import { AppRoute, ProductCategoryId } from '../types';
import { CORPORATE_CONTACT } from '../data/catalog';

interface FooterProps {
  onNavigate: (route: AppRoute, options?: { category?: ProductCategoryId }) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const divisions: { label: string; category: ProductCategoryId }[] = [
    { label: 'Food & Grocery', category: 'food-grocery' },
    { label: 'Beverages', category: 'beverages' },
    { label: 'Functional Food Ingredients', category: 'functional' },
    { label: 'Processed Food', category: 'processed' },
    { label: 'Specialty Ingredients', category: 'specialty' },
  ];

  const navItems: { label: string; route: AppRoute }[] = [
    { label: 'Home', route: 'home' },
    { label: 'About Us', route: 'about' },
    { label: 'Products', route: 'products' },
    { label: 'Global Sourcing', route: 'global-sourcing' },
    { label: 'Contact Us', route: 'contact' },
  ];

  return (
    <footer className="bg-primary text-on-primary border-t-2 border-secondary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          <div className="flex flex-col gap-4">
            <span className="font-display text-title-lg tracking-wider font-semibold text-on-primary">
              VAMIIMPORTS
            </span>
            <p className="font-body text-body-sm text-on-primary/80 text-pretty">
              International food and beverage import, sourcing, and B2B distribution partner serving wholesalers,
              retailers, hospitality, and FMCG brands.
            </p>
          </div>

          <div className="flex flex-col gap-3">
            <span className="font-label text-label-md uppercase tracking-widest text-secondary">
              Navigation
            </span>
            <ul className="flex flex-col gap-2">
              {navItems.map((item) => (
                <li key={item.route}>
                  <button
                    type="button"
                    onClick={() => onNavigate(item.route)}
                    className="font-body text-body-sm text-on-primary/85 hover:text-on-primary transition-colors cursor-pointer"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-3">
            <span className="font-label text-label-md uppercase tracking-widest text-secondary">
              Product Divisions
            </span>
            <ul className="flex flex-col gap-2">
              {divisions.map((div) => (
                <li key={div.category}>
                  <button
                    type="button"
                    onClick={() => onNavigate('products', { category: div.category })}
                    className="font-body text-body-sm text-on-primary/85 hover:text-on-primary transition-colors cursor-pointer"
                  >
                    {div.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-3">
            <span className="font-label text-label-md uppercase tracking-widest text-secondary">
              Trade Desk
            </span>
            <ul className="flex flex-col gap-2 font-body text-body-sm text-on-primary/85">
              <li>{CORPORATE_CONTACT.headquarters}</li>
              <li>
                <a
                  href={`mailto:${CORPORATE_CONTACT.email}`}
                  className="hover:text-on-primary transition-colors"
                >
                  {CORPORATE_CONTACT.email}
                </a>
              </li>
              <li>{CORPORATE_CONTACT.phone}</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-on-primary/15 flex flex-col sm:flex-row items-center justify-between gap-4">
          <span className="font-body text-body-sm text-on-primary/70">
            © 2026 Vamiimports. All rights reserved.
          </span>
          <span className="font-body text-body-sm text-on-primary/70">
            B2B Import &amp; International Food Trading
          </span>
        </div>
      </div>
    </footer>
  );
}
