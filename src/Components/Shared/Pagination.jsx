// first, last, and the pages around the current one
const numbers = (page, pages) => [...new Set([1, page - 1, page, page + 1, pages])]
    .filter(n => n >= 1 && n <= pages)
    .sort((a, b) => a - b);

const Pagination = ({ page, pages, onChange }) => {
    if (pages <= 1) return null;
    const list = numbers(page, pages);

    return (
        <nav className="join flex justify-center my-8" aria-label="Pages">
            <button className="join-item btn" disabled={page === 1} onClick={() => onChange(page - 1)}>« Prev</button>
            {list.map((n, i) => (
                <button key={n} className={`join-item btn ${n === page ? 'btn-primary' : ''}`}
                    aria-current={n === page ? 'page' : undefined} onClick={() => onChange(n)}>
                    {i > 0 && n - list[i - 1] > 1 ? `… ${n}` : n}
                </button>
            ))}
            <button className="join-item btn" disabled={page === pages} onClick={() => onChange(page + 1)}>Next »</button>
        </nav>
    );
};

export default Pagination;
