import Swal from 'sweetalert2';
import { today } from '../../utils/deadline';

// asks for the interview time; resolves to null when cancelled
const askInterview = async (current) => {
    const { value } = await Swal.fire({
        title: 'Set interview',
        html: `<label for="interview-at">Date and time</label>
            <input id="interview-at" type="datetime-local" class="swal2-input" min="${today()}T00:00">
            <input id="interview-note" class="swal2-input" maxlength="300" placeholder="Place or meeting link (optional)" aria-label="Place or meeting link">`,
        showCancelButton: true,
        confirmButtonText: 'Save',
        // values are set here rather than in the markup, so typed text is never read as HTML
        didOpen: () => {
            document.getElementById('interview-at').value = current?.at || '';
            document.getElementById('interview-note').value = current?.note || '';
        },
        preConfirm: () => {
            const at = document.getElementById('interview-at').value;
            if (!at) return Swal.showValidationMessage('Choose a date and time');
            return { at, note: document.getElementById('interview-note').value };
        },
    });
    return value || null;
};

export default askInterview;
