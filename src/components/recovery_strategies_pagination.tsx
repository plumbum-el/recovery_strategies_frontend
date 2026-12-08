import { Pagination } from 'react-bootstrap';

export function StrategyPagination({ currentPage, totalPages, disabled, onPageChange }: {
    currentPage: number; totalPages: number; disabled: boolean; onPageChange: (page: number) => void;
}) {
    if (totalPages <= 1) return null;
    const pages = Array.from({ length: Math.min(3, totalPages) }, (_, i) =>
        Math.max(1, Math.min(currentPage - 1, totalPages - 2)) + i);
    return <nav aria-label="Страницы каталога" className="strategy-pagination">
        <p className="text-secondary text-center small mb-2">Страница {currentPage} из {totalPages}</p>
        <Pagination size="sm" className="justify-content-center flex-wrap mb-0">
            <Pagination.First disabled={disabled || currentPage <= 1} onClick={() => onPageChange(1)} />
            <Pagination.Prev disabled={disabled || currentPage <= 1} onClick={() => onPageChange(currentPage - 1)} />
            {pages[0] > 1 && <Pagination.Ellipsis disabled />}
            {pages.map(page => <Pagination.Item key={page} active={page === currentPage}
                disabled={disabled} onClick={() => onPageChange(page)}>{page}</Pagination.Item>)}
            {pages[pages.length - 1] < totalPages && <Pagination.Ellipsis disabled />}
            <Pagination.Next disabled={disabled || currentPage >= totalPages} onClick={() => onPageChange(currentPage + 1)} />
            <Pagination.Last disabled={disabled || currentPage >= totalPages} onClick={() => onPageChange(totalPages)} />
        </Pagination>
    </nav>;
}
