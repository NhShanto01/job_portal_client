import { timeline } from '../../utils/timeline';

const Timeline = ({ application }) => (
    <ol className="steps w-full text-sm">
        {timeline(application).map(step => (
            <li key={step.label} className={`step ${step.done ? (step.failed ? 'step-error' : 'step-success') : ''}`}>
                <span>
                    {step.label}
                    {step.done && step.at && <span className="block text-xs text-gray-500">{new Date(step.at).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })}</span>}
                </span>
            </li>
        ))}
    </ol>
);

export default Timeline;
