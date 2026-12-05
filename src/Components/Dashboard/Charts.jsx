import { useState } from 'react';

// one measure per chart, so one colour and no legend; every value is also written as text
export const BarList = ({ title, rows, emptyText }) => {
    const max = Math.max(1, ...rows.map(row => row.count));

    return (
        <section className="card bg-base-100 border border-base-300 p-4">
            <h2 className="font-bold mb-3">{title}</h2>
            {!rows.length && <p className="text-sm text-gray-500">{emptyText}</p>}
            <ul className="space-y-2">
                {rows.map(row => (
                    <li key={row.id || row.name} className="grid grid-cols-[minmax(0,9rem)_1fr_2.5rem] items-center gap-2 text-sm rounded hover:bg-base-200"
                        title={`${row.name}: ${row.count}`}>
                        <span className="truncate">{row.name}</span>
                        <span className="h-3">
                            <span className="block h-full rounded-r" style={{ width: `${(row.count / max) * 100}%`, background: 'var(--chart)' }} />
                        </span>
                        <span className="text-right tabular-nums">{row.count}</span>
                    </li>
                ))}
            </ul>
        </section>
    );
};

const shortDay = (day) => new Date(`${day}T00:00:00`).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });

export const DailyColumns = ({ title, days }) => {
    const [active, setActive] = useState(null);
    const max = Math.max(1, ...days.map(d => d.count));
    const total = days.reduce((sum, d) => sum + d.count, 0);
    const shown = active ?? days.length - 1;

    return (
        <section className="card bg-base-100 border border-base-300 p-4">
            <h2 className="font-bold">{title}</h2>
            <p className="text-sm mb-2" role="status">
                {active === null ? `${total} in total. Point at a day for its count.` : `${shortDay(days[shown].day)}: ${days[shown].count}`}
            </p>
            <p className="text-xs text-gray-500">{max}</p>
            <div className="flex items-end gap-0.5 h-40 border-b border-t border-base-300" onMouseLeave={() => setActive(null)}>
                {days.map((d, index) => (
                    // the whole column is the hover target, not just the bar
                    <button key={d.day} type="button" aria-label={`${shortDay(d.day)}: ${d.count}`}
                        onMouseEnter={() => setActive(index)} onFocus={() => setActive(index)} onBlur={() => setActive(null)}
                        className={`flex-1 h-full flex items-end justify-center ${active === index ? 'bg-base-200' : ''}`}>
                        <span className="block w-full max-w-6 rounded-t" style={{ height: `${(d.count / max) * 100}%`, background: 'var(--chart)' }} />
                    </button>
                ))}
            </div>
            <div className="flex justify-between text-xs text-gray-500 mt-1">
                <span>{shortDay(days[0].day)}</span>
                <span>{shortDay(days[days.length - 1].day)}</span>
            </div>
            <details className="text-sm mt-2">
                <summary className="cursor-pointer">Show as table</summary>
                <table className="table table-xs">
                    <thead><tr><th>Day</th><th>Applications</th></tr></thead>
                    <tbody>{days.map(d => <tr key={d.day}><td>{shortDay(d.day)}</td><td>{d.count}</td></tr>)}</tbody>
                </table>
            </details>
        </section>
    );
};
