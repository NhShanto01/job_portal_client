import { FaFlag } from 'react-icons/fa';
import Swal from 'sweetalert2';
import { secureApi } from '../../api/client';
import { toast } from '../../utils/format';

const REASONS = ['Fake or scam', 'Asks for money', 'Wrong information', 'Offensive content', 'Other'];

const ReportButton = ({ jobId }) => {
    const handleReport = async () => {
        const { value } = await Swal.fire({
            title: 'Report this job',
            html: `<select id="report-reason" class="swal2-select" aria-label="Reason">
                    <option value="">Choose a reason</option>
                    ${REASONS.map(reason => `<option>${reason}</option>`).join('')}
                </select>
                <textarea id="report-details" class="swal2-textarea" maxlength="500" placeholder="Details (optional)" aria-label="Details"></textarea>`,
            showCancelButton: true,
            confirmButtonText: 'Send report',
            preConfirm: () => {
                const reason = document.getElementById('report-reason').value;
                if (!reason) return Swal.showValidationMessage('Choose a reason');
                return { reason, details: document.getElementById('report-details').value };
            },
        });
        if (!value) return;
        try {
            await secureApi.post(`/jobs/${jobId}/report`, value);
            Swal.fire(toast('success', 'Thank you. An admin will look at it.'));
        } catch (error) {
            Swal.fire(toast('info', error.response?.data?.message || 'Could not send the report'));
        }
    };

    return (
        <button type="button" onClick={handleReport} className="btn btn-sm btn-ghost text-error">
            <FaFlag /> Report job
        </button>
    );
};

export default ReportButton;
