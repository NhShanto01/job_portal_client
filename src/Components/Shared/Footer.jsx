import { Link } from 'react-router-dom';
import logo from '../../assets/job-logo.png'

const Footer = () => {
    return (
        <footer className="footer sm:footer-horizontal bg-base-200 text-base-content p-10">
            <aside>
                <img src={logo} alt="Job Portal Logo" className="w-16 h-16 mb-4" />
                <p className=""><span className='footer-title text-lg'>Job Finder</span> - <span className="text-sm"> 
                    Your Gateway to Opportunities</span>  
                </p>
                
                {/*  */}
            </aside>
            <nav>
                <h6 className="footer-title">Explore</h6>
                <Link to="/all-jobs" className="link link-hover">Jobs</Link>
                <Link to="/all-blogs" className="link link-hover">Blogs</Link>
            </nav>
            <nav>
                <h6 className="footer-title">Company</h6>
                <Link to="/about" className="link link-hover">About us</Link>
                <Link to="/contact-us" className="link link-hover">Contact</Link>
            </nav>
        </footer>
    );
};

export default Footer;