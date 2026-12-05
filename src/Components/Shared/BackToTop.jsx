import { useEffect, useState } from 'react';
import { FaArrowUp } from 'react-icons/fa';

const SHOW_AFTER = 400;

// works for the whole window and for the dashboard, whose content scrolls on its own
const BackToTop = () => {
    const [scrolled, setScrolled] = useState(null);

    useEffect(() => {
        const handleScroll = (e) => {
            const box = e.target === document ? document.documentElement : e.target;
            // small scrolling lists and sliders do not count
            if (box !== document.documentElement && !box.hasAttribute?.('data-scroll-root')) return;
            setScrolled(box.scrollTop > SHOW_AFTER ? box : null);
        };
        document.addEventListener('scroll', handleScroll, true);
        return () => document.removeEventListener('scroll', handleScroll, true);
    }, []);

    if (!scrolled) return null;

    return (
        <button type="button" onClick={() => scrolled.scrollTo({ top: 0, behavior: 'smooth' })} aria-label="Back to top" title="Back to top"
            className="btn btn-circle fixed bottom-6 right-6 z-50 bg-blue-600 text-white border-none shadow-lg hover:bg-blue-700">
            <FaArrowUp />
        </button>
    );
};

export default BackToTop;
