import { menuData } from '@/data/menu';

export interface PaginationData {
  summary: string;
  pages: readonly { page: string; active: boolean }[];
  nextLabel: string;
}

interface MenuPaginationProps {
  data?: PaginationData;
}

export default function MenuPagination({ data }: MenuPaginationProps) {
  const pagination = data ?? menuData.pagination;

  return (
    <nav className="menu-pagination" aria-label="Menu pages">
      <p className="menu-pagination-summary">{pagination.summary}</p>
      <div className="menu-pagination-list">
        {pagination.pages.map((item) => (
          <button
            key={item.page}
            type="button"
            className={
              item.active ? 'menu-page-chip-active' : 'menu-page-chip'
            }
            aria-current={item.active ? 'page' : undefined}
          >
            {item.page}
          </button>
        ))}
        <button type="button" className="menu-page-next">
          {pagination.nextLabel}
        </button>
      </div>
    </nav>
  );
}
