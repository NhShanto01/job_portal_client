import { useCallback, useEffect, useRef, useState } from 'react';
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import BlogCard from './BlogCard';

const DELAY = 4000;

// distance between the left edges of two neighbouring slides
const stepOf = (track) => (track.children[1]
    ? track.children[1].offsetLeft - track.children[0].offsetLeft
    : track.clientWidth);

// shows 1, 2 or 3 blogs at a time and moves on by itself unless the reader is using it
const BlogSlider = ({ blogs }) => {
    const track = useRef(null);
    const [index, setIndex] = useState(0);
    const [positions, setPositions] = useState(1);
    const [paused, setPaused] = useState(false);

    const measure = useCallback(() => {
        const box = track.current;
        // a last resize or scroll event can arrive while the page is being left
        if (!box) return;
        const step = stepOf(box);
        const perView = Math.max(1, Math.round(box.clientWidth / step));
        const count = Math.max(1, blogs.length - perView + 1);
        setPositions(count);
        setIndex(Math.max(0, Math.min(count - 1, Math.round(box.scrollLeft / step))));
    }, [blogs.length]);

    useEffect(() => {
        const observer = new ResizeObserver(measure);
        observer.observe(track.current);
        return () => observer.disconnect();
    }, [measure]);

    const goTo = useCallback((next) => {
        const box = track.current;
        if (!box) return;
        const target = (next + positions) % positions;
        box.scrollTo({ left: target * stepOf(box), behavior: 'smooth' });
    }, [positions]);

    useEffect(() => {
        if (paused || positions < 2 || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        const timer = setTimeout(() => goTo(index + 1), DELAY);
        return () => clearTimeout(timer);
    }, [paused, positions, index, goTo]);

    const arrow = 'btn btn-circle btn-sm bg-blue-500 text-white hover:bg-blue-600 border-none';

    return (
        <div aria-roledescription="carousel" aria-label="Blogs"
            onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}
            onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}
            onTouchStart={() => setPaused(true)}>
            <div ref={track} onScroll={measure}
                className="relative flex gap-4 overflow-x-auto snap-x snap-mandatory pb-3 [scrollbar-width:none]">
                {blogs.map(blog => (
                    <div key={blog._id} className="snap-start shrink-0 w-full md:w-[calc((100%-1rem)/2)] lg:w-[calc((100%-2rem)/3)] *:h-full">
                        <BlogCard blog={blog} />
                    </div>
                ))}
            </div>
            {positions > 1 && (
                <div className="flex items-center justify-center gap-3 mt-3">
                    <button type="button" className={arrow} aria-label="Previous blog" onClick={() => goTo(index - 1)}><FaChevronLeft /></button>
                    {Array.from({ length: positions }, (_, i) => (
                        <button key={i} type="button" aria-label={`Show slide ${i + 1}`} aria-current={i === index} onClick={() => goTo(i)}
                            className={`h-2.5 rounded-full transition-all cursor-pointer ${i === index ? 'w-6 bg-blue-600' : 'w-2.5 bg-blue-200'}`} />
                    ))}
                    <button type="button" className={arrow} aria-label="Next blog" onClick={() => goTo(index + 1)}><FaChevronRight /></button>
                </div>
            )}
        </div>
    );
};

export default BlogSlider;
