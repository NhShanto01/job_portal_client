import { useState } from 'react';
import { FaMoon, FaSun } from 'react-icons/fa';

const ThemeToggle = () => {
    const [theme, setTheme] = useState(() => document.documentElement.dataset.theme || 'light');
    const dark = theme === 'dark';

    const handleClick = () => {
        const next = dark ? 'light' : 'dark';
        document.documentElement.dataset.theme = next;
        try {
            localStorage.setItem('theme', next);
        } catch (error) {
            console.error('Could not remember the theme:', error);
        }
        setTheme(next);
    };

    return (
        <button type="button" onClick={handleClick} className="btn btn-ghost btn-circle mr-1"
            aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'} title={dark ? 'Light mode' : 'Dark mode'}>
            {dark ? <FaSun size={18} /> : <FaMoon size={18} />}
        </button>
    );
};

export default ThemeToggle;
