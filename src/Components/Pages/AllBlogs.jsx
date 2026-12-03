import { useState } from 'react';
import BlogCard from './BlogCard';
import ListState from '../Shared/ListState';
import useList from '../../Hooks/useList';

const AllBlogs = () => {
  const { data: blogs, isPending, isError } = useList('/blogs');
  const [searchTerm, setSearchTerm] = useState('');
  const term = searchTerm.toLowerCase();

  const filteredBlogs = blogs.filter(blog =>
    blog.b_title?.toLowerCase().includes(term) ||
    blog.a_name?.toLowerCase().includes(term)
  );

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <h2 className="text-4xl font-bold mb-6 text-center">All Blog Posts</h2>
      <div className="mb-8 text-center">
        <input
          type="text"
          placeholder="Search by title or author..."
          className="px-4 py-2 w-full max-w-md border rounded shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>
      <ListState isPending={isPending} isError={isError} isEmpty={!filteredBlogs.length} emptyText="No blogs found." />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredBlogs.map(blog => <BlogCard key={blog._id} blog={blog} />)}
      </div>
    </div>
  );
};

export default AllBlogs;
