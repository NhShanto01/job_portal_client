import { useState } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { FaBolt } from 'react-icons/fa';
import Swal from 'sweetalert2';
import useAuth from '../../Hooks/useAuth';
import useAxiosSecure from '../../Hooks/useAxiosSecure';
import { quickDetails } from '../../utils/quickApply';
import { toast } from '../../utils/format';

const QuickApply = ({ jobId, title }) => {
    const { user } = useAuth();
    const axiosSecure = useAxiosSecure();
    const queryClient = useQueryClient();
    const [sending, setSending] = useState(false);
    const details = quickDetails(user.profile);

    if (!details) {
        return <Link to="/dashboard" className="link text-sm">Add LinkedIn, GitHub and a resume to your profile for 1-click apply</Link>;
    }

    const handleApply = async () => {
        // shows exactly what will be sent before anything leaves
        const answer = await Swal.fire({
            titleText: `Apply for ${title}?`,
            text: `Sending: ${details.resumeName}, ${details.linkedin}, ${details.github}`,
            showCancelButton: true,
            confirmButtonText: 'Send application',
        });
        if (!answer.isConfirmed) return;
        setSending(true);
        try {
            await axiosSecure.post('/job-applications', { jobId, linkedin: details.linkedin, github: details.github, useSaved: true });
            // the applicant count of the job changed too
            queryClient.invalidateQueries({ queryKey: ['job', jobId] });
            await queryClient.invalidateQueries({ queryKey: ['my-applications'] });
            Swal.fire(toast('success', 'Your application has been submitted'));
        } catch (error) {
            Swal.fire(toast('error', error.response?.data?.message || 'Could not apply'));
            // someone else may have taken the last place
            queryClient.invalidateQueries({ queryKey: ['job', jobId] });
            setSending(false);
        }
    };

    return (
        <button type="button" onClick={handleApply} disabled={sending} className="btn btn-success">
            <FaBolt /> 1-click Apply
        </button>
    );
};

export default QuickApply;
