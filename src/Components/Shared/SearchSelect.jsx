import { useId, useState } from 'react';
import { FaSearch, FaTimes } from 'react-icons/fa';
import { splitList } from '../../utils/text';

const LIMIT = 50;

// matches at the start of a name come first
const search = (options, query) => {
    const starts = [];
    const contains = [];
    for (const option of options) {
        const at = option.toLowerCase().indexOf(query);
        if (at === 0) starts.push(option);
        else if (at > 0) contains.push(option);
    }
    return [...starts, ...contains];
};

// A text box with a searchable list under it. With `multiple`, every pick becomes a tag
// and the value is the comma separated list of tags. Words not in the list may be typed in.
const SearchSelect = ({ label, value = '', onChange, options, multiple = false, placeholder }) => {
    const id = useId();
    const [typed, setTyped] = useState('');
    const [open, setOpen] = useState(false);
    const [active, setActive] = useState(-1);

    const chosen = multiple ? splitList(value) : [];
    const text = multiple ? typed : value;
    const query = text.trim().toLowerCase();
    const taken = new Set(chosen.map(item => item.toLowerCase()));
    const found = search(options, query).filter(option => !taken.has(option.toLowerCase()));
    const shown = found.slice(0, LIMIT);
    // multiple choice needs an explicit entry for adding a new word
    if (multiple && query && !taken.has(query) && !options.some(option => option.toLowerCase() === query)) {
        shown.push(typed.trim());
    }

    const type = (next) => {
        if (multiple) setTyped(next);
        else onChange(next);
        setOpen(true);
        setActive(-1);
    };

    const pick = (option) => {
        if (multiple) {
            const added = splitList(option).filter(item => !taken.has(item.toLowerCase()));
            onChange([...chosen, ...added].join(', '));
            setTyped('');
        } else {
            onChange(option);
            setOpen(false);
        }
        setActive(-1);
    };

    const handleKey = (e) => {
        if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
            e.preventDefault();
            setOpen(true);
            const step = e.key === 'ArrowDown' ? 1 : -1;
            const next = Math.max(0, Math.min(shown.length - 1, active + step));
            setActive(next);
            document.getElementById(`${id}-${next}`)?.scrollIntoView({ block: 'nearest' });
        } else if (e.key === 'Enter') {
            // Enter chooses from the list instead of sending the form
            e.preventDefault();
            if (open && shown[active]) pick(shown[active]);
            else if (multiple && query) pick(shown[0] || typed);
            else setOpen(false);
        } else if (e.key === 'Escape') {
            setOpen(false);
        }
    };

    return (
        <div className="text-sm">
            <label htmlFor={id}>{label}</label>
            {chosen.length > 0 && (
                <ul className="flex flex-wrap gap-1 my-1">
                    {chosen.map(item => (
                        <li key={item} className="badge badge-neutral gap-1 h-auto">
                            {item}
                            <button type="button" aria-label={`Remove ${item}`} className="cursor-pointer"
                                onClick={() => onChange(chosen.filter(other => other !== item).join(', '))}><FaTimes /></button>
                        </li>
                    ))}
                </ul>
            )}
            <div className="relative">
                <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 z-10 text-gray-400" />
                <input id={id} role="combobox" aria-expanded={open} aria-controls={`${id}-list`} autoComplete="off"
                    className="input input-sm w-full pl-9" placeholder={placeholder} value={text}
                    onChange={e => type(e.target.value)} onFocus={() => setOpen(true)} onClick={() => setOpen(true)}
                    onBlur={() => setOpen(false)} onKeyDown={handleKey} />
                {open && shown.length > 0 && (
                    // keeping the mouse from moving focus leaves the list open while clicking
                    <ul id={`${id}-list`} role="listbox" onMouseDown={e => e.preventDefault()}
                        className="absolute z-30 mt-1 w-full max-h-60 overflow-y-auto bg-base-100 border border-base-300 rounded-box shadow-lg">
                        {shown.map((option, index) => (
                            <li key={option} id={`${id}-${index}`} role="option" aria-selected={index === active}
                                onClick={() => pick(option)} onMouseEnter={() => setActive(index)}
                                className={`px-3 py-1.5 cursor-pointer ${index === active ? 'bg-blue-100' : ''}`}>
                                {multiple && index >= Math.min(found.length, LIMIT) ? `+ Add "${option}"` : option}
                            </li>
                        ))}
                        {found.length > LIMIT && <li className="px-3 py-1.5 text-xs text-gray-500">{found.length - LIMIT} more. Type to search.</li>}
                    </ul>
                )}
            </div>
        </div>
    );
};

export default SearchSelect;
