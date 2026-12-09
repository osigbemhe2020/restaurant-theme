import type { CategoryInfo } from '@/data/menu';
import type { ProductItem } from '@/data/menu-products';
import MenuProductCard from './MenuProductCard';
import MenuPagination from './MenuPagination';

interface MenuCatalogSectionProps {
  categoryInfo: CategoryInfo;
  activeCategory: string;
  onSelectCategory: (id: string) => void;
  activeDietary: string;
  onSelectDietary: (id: string) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  products: ProductItem[];
  categoriesNav: readonly { id: string; label: string }[];
  fulfilment: {
    modes: readonly { id: string; label: string; active: boolean }[];
    info: string;
  };
  pagination: {
    summary: string;
    pages: readonly { page: string; active: boolean }[];
    nextLabel: string;
  };
}

export default function MenuCatalogSection({
  categoryInfo,
  activeCategory,
  onSelectCategory,
  activeDietary,
  onSelectDietary,
  searchQuery,
  onSearchChange,
  products,
  categoriesNav,
  fulfilment,
  pagination,
}: MenuCatalogSectionProps) {
  return (
    <section id="menu-catalog" className="menu-catalog" aria-label="Menu Catalog">
      {/* Fulfilment Toolbar */}
      <div className="menu-fulfilment-bar">
        <div className="menu-mode-chips">
          {fulfilment.modes.map((mode) => (
            <button
              key={mode.id}
              type="button"
              className={mode.active ? 'menu-chip-active' : 'menu-chip'}
            >
              {mode.label}
            </button>
          ))}
        </div>
        <p className="menu-fulfilment-info">{fulfilment.info}</p>
      </div>

      {/* Category Navigation Tabs */}
      <div className="menu-category-bar" role="tablist" aria-label="Menu categories">
        {categoriesNav.map((cat) => {
          const isActive = activeCategory === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => onSelectCategory(cat.id)}
              className={isActive ? 'menu-chip-active' : 'menu-chip'}
            >
              {cat.label}
            </button>
          );
        })}
      </div>

      {/* Search and Dietary Filter Row */}
      <div className="menu-filter-search-row">
        <input
          type="search"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder={categoryInfo.searchPlaceholder}
          className="menu-search-input"
          aria-label="Search menu items"
        />
        <div className="menu-dietary-chips">
          {categoryInfo.dietaryFilters.map((tag) => {
            const isActive = activeDietary === tag.id;
            return (
              <button
                key={tag.id}
                type="button"
                onClick={() => onSelectDietary(tag.id)}
                className={
                  isActive ? 'menu-dietary-chip-active' : 'menu-dietary-chip'
                }
              >
                {tag.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Count & Sort Info */}
      <div className="menu-count-sort-row">
        <span className="menu-count-text">
          {categoryInfo.sortSummary}
        </span>
        <button type="button" className="menu-sort-text">
          Sort: House favorites ▾
        </button>
      </div>

      {/* Product Grid */}
      <div className="menu-grid">
        {products.map((item) => (
          <MenuProductCard key={item.id} product={item} />
        ))}
      </div>

      {/* Pagination */}
      <MenuPagination data={pagination} />
    </section>
  );
}
