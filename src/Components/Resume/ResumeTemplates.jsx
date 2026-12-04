import { SECTIONS, splitList } from './resumeData';

const contacts = (data) => [data.email, data.phone, data.address, data.linkedin, data.github].filter(Boolean);

const Block = ({ title, color, children }) => (
    <section className="mb-4">
        <h2 className="text-[13px] font-bold uppercase tracking-wider border-b mb-2 pb-1" style={{ color, borderColor: color }}>{title}</h2>
        {children}
    </section>
);

const Summary = ({ data, color }) => data.summary && <Block title="Summary" color={color}><p className="whitespace-pre-line">{data.summary}</p></Block>;

const Tags = ({ title, value, color, list }) => {
    const items = splitList(value);
    if (!items.length) return null;
    return (
        <Block title={title} color={color}>
            {list ? <ul className="space-y-1">{items.map((item, i) => <li key={i}>{item}</li>)}</ul> : <p>{items.join(' • ')}</p>}
        </Block>
    );
};

const Entries = ({ data, section, color }) => {
    const [[main], [sub], [side]] = SECTIONS[section].fields;
    const items = data[section].filter(item => item[main] || item[sub] || item.details);
    if (!items.length) return null;
    return (
        <Block title={SECTIONS[section].title} color={color}>
            {items.map(item => (
                <div key={item.id} className="mb-3 break-inside-avoid">
                    <div className="flex justify-between gap-3">
                        <strong>{item[main]}</strong>
                        <span className="text-gray-500 text-right">{item[side]}</span>
                    </div>
                    <div className="italic text-gray-600">{item[sub]}</div>
                    <ul className="list-disc ml-4">
                        {item.details.split('\n').filter(line => line.trim()).map((line, i) => <li key={i}>{line}</li>)}
                    </ul>
                </div>
            ))}
        </Block>
    );
};

const Body = ({ data, color }) => (
    <>
        <Summary data={data} color={color} />
        <Entries data={data} section="experience" color={color} />
        <Entries data={data} section="projects" color={color} />
        <Entries data={data} section="education" color={color} />
    </>
);

const Photo = ({ data, className }) => data.photo && <img src={data.photo} alt="" className={`object-cover ${className}`} />;
const name = (data) => data.fullName || 'Your Name';
const headline = (data) => data.headline || 'Professional Title';

// 1. coloured sidebar on the left
const Modern = ({ data }) => (
    <div className="resume-page flex">
        <aside className="w-[34%] bg-slate-800 text-white p-6">
            <Photo data={data} className="w-32 h-32 rounded-full mx-auto mb-4" />
            <Block title="Contact" color="#93c5fd"><ul className="space-y-1 break-all">{contacts(data).map((c, i) => <li key={i}>{c}</li>)}</ul></Block>
            <Tags title="Skills" value={data.skills} color="#93c5fd" list />
            <Tags title="Languages" value={data.languages} color="#93c5fd" list />
        </aside>
        <main className="flex-1 p-8">
            <h1 className="text-3xl font-bold">{name(data)}</h1>
            <p className="text-lg text-blue-700 mb-5">{headline(data)}</p>
            <Body data={data} color="#1d4ed8" />
        </main>
    </div>
);

// 2. single column, plain text: easiest for applicant tracking systems to read
const Classic = ({ data }) => (
    <div className="resume-page p-10 font-serif">
        <header className="text-center mb-5">
            <h1 className="text-3xl font-bold uppercase">{name(data)}</h1>
            <p className="text-base">{headline(data)}</p>
            <p className="break-words">{contacts(data).join('  |  ')}</p>
        </header>
        <Body data={data} color="#111827" />
        <Tags title="Skills" value={data.skills} color="#111827" />
        <Tags title="Languages" value={data.languages} color="#111827" />
    </div>
);

// 3. lots of white space
const Minimal = ({ data }) => (
    <div className="resume-page p-12">
        <header className="flex items-center justify-between gap-6 mb-8">
            <div>
                <h1 className="text-4xl font-light">{name(data)}</h1>
                <p className="text-gray-500 text-base">{headline(data)}</p>
                <p className="text-gray-500 mt-2 break-words">{contacts(data).join(' · ')}</p>
            </div>
            <Photo data={data} className="w-24 h-24 rounded-lg" />
        </header>
        <Body data={data} color="#6b7280" />
        <Tags title="Skills" value={data.skills} color="#6b7280" />
        <Tags title="Languages" value={data.languages} color="#6b7280" />
    </div>
);

// 4. colour banner on top
const Creative = ({ data }) => (
    <div className="resume-page">
        <header className="bg-gradient-to-r from-violet-700 to-pink-600 text-white p-8 flex items-center gap-5">
            <Photo data={data} className="w-28 h-28 rounded-full border-4 border-white" />
            <div className="min-w-0">
                <h1 className="text-3xl font-extrabold">{name(data)}</h1>
                <p className="text-lg">{headline(data)}</p>
                <p className="break-words">{contacts(data).join(' • ')}</p>
            </div>
        </header>
        <div className="p-8">
            <Tags title="Skills" value={data.skills} color="#7c3aed" />
            <Body data={data} color="#7c3aed" />
            <Tags title="Languages" value={data.languages} color="#7c3aed" />
        </div>
    </div>
);

// 5. two columns with the side panel on the right
const Executive = ({ data }) => (
    <div className="resume-page p-8">
        <header className="border-l-8 border-emerald-700 pl-4 mb-6">
            <h1 className="text-3xl font-bold">{name(data)}</h1>
            <p className="text-lg text-emerald-700">{headline(data)}</p>
        </header>
        <div className="flex gap-6">
            <main className="flex-1 min-w-0"><Body data={data} color="#047857" /></main>
            <aside className="w-[30%]">
                <Photo data={data} className="w-full aspect-square rounded-lg mb-4" />
                <Block title="Contact" color="#047857"><ul className="space-y-1 break-all">{contacts(data).map((c, i) => <li key={i}>{c}</li>)}</ul></Block>
                <Tags title="Skills" value={data.skills} color="#047857" list />
                <Tags title="Languages" value={data.languages} color="#047857" list />
            </aside>
        </div>
    </div>
);

const TEMPLATES = { Modern, Classic, Minimal, Creative, Executive };

const ResumePage = ({ template, data }) => {
    const Template = TEMPLATES[template];
    return <Template data={data} />;
};

export default ResumePage;
