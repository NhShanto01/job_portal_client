import { Link } from 'react-router-dom';
import { CATEGORIES } from '../../utils/format';

const Categories = () => (
    <div className='grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 text-center my-8'>
        {CATEGORIES.map(category => (
            <Link key={category} to={`/all-jobs?category=${category}`}
                className='bg-gray-50 hover:bg-blue-100 p-4 rounded-lg border-2 border-blue-200 hover:border-blue-400 transition-all duration-300 hover:text-blue-500'>
                {category}
            </Link>
        ))}
    </div>
);

export default Categories;
