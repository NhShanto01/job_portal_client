import { useNavigate, useParams } from 'react-router-dom';
import Swal from 'sweetalert2';
import useAxiosSecure from '../../Hooks/useAxiosSecure';
import { toast } from '../../utils/format';

const JobApply = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const axiosSecure = useAxiosSecure();

    const submitApplication = async (e) => {
        e.preventDefault();
        const data = Object.fromEntries(new FormData(e.target));
        try {
            await axiosSecure.post('/job-applications', { jobId: id, ...data });
            Swal.fire(toast('success', 'Your application has been submitted'));
            navigate('/dashboard/myApplications');
        } catch (error) {
            Swal.fire(toast('error', error.response?.data?.message || 'Something went wrong!'));
        }
    };

    return (
        <div>
            <h1 className='text-center text-3xl font-bold my-6'>Provide Your Important Job's Files and Links</h1>
            <div className="card-body">
                <form onSubmit={submitApplication} className="fieldset">
                    <label className="label">LinkedIn URL</label>
                    <input type="url" name="linkedin" className="input" placeholder="LinkedIn URL" required />
                    <label className="label">GitHub URL</label>
                    <input type="url" name="github" className="input" placeholder="GitHub URL" required />
                    <label className="label">Resume URL</label>
                    <input type="url" name="resume" className="input" placeholder="Resume URL" required />
                    {/* <fieldset className="fieldset">
                        <legend className="fieldset-legend">your Picture</legend>
                        <input type="file" className="file-input" />
                        <label className="label">Max size 2MB</label>
                    </fieldset> */}
                    <button className="btn btn-neutral mt-4">Apply</button>
                </form>
            </div>
        </div>
    );
};

export default JobApply;