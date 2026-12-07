import { AppRoute, ProductCategoryId } from '../types';
import { PRODUCT_FILTER_TABS, PRODUCTS_CATALOGUE } from '../data/catalog';
import { EditorialPlate, ResilientImage } from '../components/EditorialPlates';

interface ProductsPageProps {
  activeCategory: ProductCategoryId;
  onSelectCategory: (category: ProductCategoryId) => void;
  onInquireProduct: (category: ProductCategoryId, productTitle: string) => void;
  onNavigate: (route: AppRoute) => void;
}

export function ProductsPage({
  activeCategory,
  onSelectCategory,
  onInquireProduct,
}: ProductsPageProps) {
  const filteredProducts =
    activeCategory === 'all'
      ? PRODUCTS_CATALOGUE
      : PRODUCTS_CATALOGUE.filter((item) => item.category === activeCategory);

  return (
    <>
      {/* Catalogue Header */}
      <section className="py-14 md:py-20 bg-surface border-b border-outline-variant">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <span className="w-8 h-px bg-secondary" aria-hidden="true" />
              <span className="font-label text-label-md uppercase tracking-widest text-primary">
                B2B Trade Catalogue
              </span>
            </div>
            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface text-balance">
              International Product Portfolio
            </h1>
            <p className="font-body text-body-lg text-on-surface-variant text-pretty">
              Explore our wholesale and commercial food &amp; beverage lines. Select any category below to
              filter and submit a trade specification inquiry.
            </p>
          </div>

          {/* Category Filter Tabs */}
          <div
            className="mt-10 flex flex-wrap items-center gap-2"
            role="tablist"
            aria-label="Product Categories"
          >
            {PRODUCT_FILTER_TABS.map((tab) => {
              const isActive = activeCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => onSelectCategory(tab.id)}
                  className={`px-4 py-2 rounded-sm font-label text-label-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-primary text-on-primary'
                      : 'border border-outline-variant bg-surface-container-lowest text-on-surface hover:border-primary'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Product Grid */}
      <section className="py-14 md:py-20 bg-surface-container-low">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
            {filteredProducts.map((product) => (
              <article
                key={product.id}
                className="flex flex-col justify-between bg-surface-container-lowest border border-outline-variant rounded overflow-hidden transition-shadow duration-200 hover:shadow-md"
              >
                <div>
                  <div className="aspect-[4/3] w-full overflow-hidden bg-surface-container">
                    {product.imageSrc ? (
                      <ResilientImage
                        src={product.imageSrc}
                        alt={product.imageAlt}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <EditorialPlate
                        variant={product.editorialPlate ?? 'processed'}
                        className="w-full h-full"
                      />
                    )}
                  </div>
                  <div className="p-6 flex flex-col gap-3">
                    <div className="flex flex-col gap-1">
                      <span className="font-label text-label-md text-on-surface-variant">
                        {product.categoryLabel} · Origin: {product.origin}
                      </span>
                      <h2 className="font-headline text-headline-sm text-on-surface">{product.title}</h2>
                    </div>
                    <p className="font-body text-body-md text-on-surface-variant text-pretty">
                      {product.description}
                    </p>
                    <p className="font-body text-body-sm text-primary pt-1">
                      Formats: {product.packagingSpec}
                    </p>
                  </div>
                </div>
                <div className="px-6 pb-6 pt-3 border-t border-outline-variant/60">
                  <button
                    type="button"
                    onClick={() => onInquireProduct(product.category, product.title)}
                    className="inline-flex w-full items-center justify-center gap-2 px-4 py-2.5 rounded-sm border border-primary text-primary font-label text-label-lg hover:bg-primary hover:text-on-primary transition-colors whitespace-nowrap cursor-pointer"
                  >
                    Submit Product Inquiry
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
