import { useEffect, useState } from 'react';
import { AppRoute, ProductCategoryId } from './types';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ProductsPage } from './pages/ProductsPage';
import { GlobalSourcingPage } from './pages/GlobalSourcingPage';
import { ContactPage } from './pages/ContactPage';

const ROUTE_PATHS: Record<AppRoute, string> = {
  home: '/',
  about: '/about',
  products: '/products',
  'global-sourcing': '/global-sourcing',
  contact: '/contact',
};

const ROUTE_TITLES: Record<AppRoute, string> = {
  home: 'Vamiimports — Connecting Global Flavours to Local Markets',
  about: 'Vamiimports — About Us',
  products: 'Vamiimports — B2B Product Catalogue',
  'global-sourcing': 'Vamiimports — Global Sourcing',
  contact: 'Vamiimports — Contact Us',
};

function parseRouteFromLocation(): AppRoute {
  const path = window.location.pathname.toLowerCase();
  if (path.startsWith('/about')) return 'about';
  if (path.startsWith('/products')) return 'products';
  if (path.startsWith('/global-sourcing')) return 'global-sourcing';
  if (path.startsWith('/contact')) return 'contact';
  return 'home';
}

export default function App() {
  const [currentRoute, setCurrentRoute] = useState<AppRoute>(() => parseRouteFromLocation());
  const [selectedCategory, setSelectedCategory] = useState<ProductCategoryId>('all');
  const [inquiryCategory, setInquiryCategory] = useState<ProductCategoryId | undefined>(undefined);
  const [inquiryProductNote, setInquiryProductNote] = useState<string | undefined>(undefined);

  useEffect(() => {
    document.title = ROUTE_TITLES[currentRoute];
  }, [currentRoute]);

  useEffect(() => {
    const handlePopState = () => {
      setCurrentRoute(parseRouteFromLocation());
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = (route: AppRoute, options?: { category?: ProductCategoryId }) => {
    if (options?.category) {
      setSelectedCategory(options.category);
    }
    if (route !== 'contact') {
      setInquiryCategory(undefined);
      setInquiryProductNote(undefined);
    }
    setCurrentRoute(route);
    const targetPath = ROUTE_PATHS[route];
    if (window.location.pathname !== targetPath) {
      window.history.pushState({}, '', targetPath);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleInquireProduct = (category: ProductCategoryId, productTitle: string) => {
    setInquiryCategory(category);
    setInquiryProductNote(productTitle);
    setCurrentRoute('contact');
    window.history.pushState({}, '', ROUTE_PATHS.contact);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface">
      <Navbar currentRoute={currentRoute} onNavigate={navigate} />

      <main className="flex-1">
        {currentRoute === 'home' && <HomePage onNavigate={navigate} />}
        {currentRoute === 'about' && <AboutPage onNavigate={navigate} />}
        {currentRoute === 'products' && (
          <ProductsPage
            activeCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
            onInquireProduct={handleInquireProduct}
            onNavigate={navigate}
          />
        )}
        {currentRoute === 'global-sourcing' && <GlobalSourcingPage onNavigate={navigate} />}
        {currentRoute === 'contact' && (
          <ContactPage
            initialCategory={inquiryCategory}
            initialProductNote={inquiryProductNote}
          />
        )}
      </main>

      <Footer onNavigate={navigate} />
    </div>
  );
}
