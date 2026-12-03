import { Link } from 'react-router-dom';
import BlogCard from './BlogCard';
import ListState from '../Shared/ListState';
import useList from '../../Hooks/useList';

const HotBlogs = () => {
    const { data: blogs, isPending, isError } = useList('/blogs');

    return (
        <div className="max-w-7xl mx-auto px-4 py-10">
            <h2 className="text-3xl font-bold mb-8 text-center">Latest Job Tips & Blogs</h2>
            <ListState isPending={isPending} isError={isError} isEmpty={!blogs.length} emptyText="No blogs yet." />
            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4'>
                {blogs.slice(0, 3).map(blog => <BlogCard key={blog._id} blog={blog} />)}
            </div>
            <div className="text-center mt-6">
                <Link to="/all-blogs" className="inline-block px-6 py-2 bg-blue-500 text-white rounded hover:bg-blue-600">
                    See All Blogs
                </Link>
            </div>
        </div>
    );
};

export default HotBlogs;
