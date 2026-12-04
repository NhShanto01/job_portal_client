import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import Swal from 'sweetalert2';
import useAuth from '../../Hooks/useAuth';
import ResumeForm from './ResumeForm';
import ResumePage from './ResumeTemplates';
import { TEMPLATE_NAMES, emptyResume } from './resumeData';
import './resume.css';

const load = (key, user) => {
    try {
        const saved = JSON.parse(localStorage.getItem(key));
        if (saved?.data) return saved;
    } catch {
        // a damaged draft is replaced by an empty one
    }
    return { template: 'Modern', data: emptyResume(user) };
};

// shrinks the A4 page to the width of its column
const Preview = ({ children }) => {
    const box = useRef(null);
    const page = useRef(null);
    const [size, setSize] = useState({ scale: 0.5, height: 561 });

    useEffect(() => {
        const observer = new ResizeObserver(() => {
            const scale = Math.min(1, box.current.clientWidth / 794);
            setSize({ scale, height: page.current.offsetHeight * scale });
        });
        observer.observe(box.current);
        observer.observe(page.current);
        return () => observer.disconnect();
    }, []);

    return (
        <div ref={box} className="w-full overflow-hidden shadow-xl border border-base-300" style={{ height: size.height }}>
            <div ref={page} className="w-[794px] origin-top-left" style={{ transform: `scale(${size.scale})` }}>{children}</div>
        </div>
    );
};

const ResumeBuilder = () => {
    const { user } = useAuth();
    const key = `resume:${user.email}`;
    const [initial] = useState(() => load(key, user));
    const [template, setTemplate] = useState(TEMPLATE_NAMES.includes(initial.template) ? initial.template : 'Modern');
    const [data, setData] = useState(initial.data);

    // the draft stays in this browser
    useEffect(() => {
        try {
            localStorage.setItem(key, JSON.stringify({ template, data }));
        } catch (error) {
            console.error('Could not save the resume draft:', error);
        }
    }, [key, template, data]);

    const handleDownload = () => {
        const title = document.title;
        // browsers use the page title as the PDF file name
        document.title = `${data.fullName || 'My'} - Resume`;
        window.print();
        document.title = title;
    };

    const handleClear = async () => {
        const result = await Swal.fire({ icon: 'warning', title: 'Clear the whole resume?', showCancelButton: true });
        if (result.isConfirmed) setData(emptyResume(user));
    };

    return (
        <div>
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <h1 className="text-2xl font-bold">Resume Builder</h1>
                <div className="flex gap-2">
                    <button className="btn btn-sm" onClick={handleClear}>Clear</button>
                    <button className="btn btn-sm btn-primary" onClick={handleDownload}>Download PDF</button>
                </div>
            </div>
            <div className="flex flex-wrap gap-2 mb-4">
                {TEMPLATE_NAMES.map(item => (
                    <button key={item} aria-pressed={item === template} onClick={() => setTemplate(item)}
                        className={`btn btn-sm ${item === template ? 'btn-neutral' : 'btn-outline'}`}>{item}</button>
                ))}
            </div>
            <p className="text-sm text-gray-500 mb-4">Your draft is saved in this browser. For the PDF, choose &quot;Save as PDF&quot; in the print window.</p>
            <div className="grid lg:grid-cols-2 gap-6 items-start">
                <ResumeForm data={data} onChange={setData} />
                <div className="lg:sticky lg:top-4"><Preview><ResumePage template={template} data={data} /></Preview></div>
            </div>
            {createPortal(<div className="resume-print"><ResumePage template={template} data={data} /></div>, document.body)}
        </div>
    );
};

export default ResumeBuilder;
