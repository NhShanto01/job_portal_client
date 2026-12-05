import React, { useState } from 'react';
import { FaSearch, FaMapMarkerAlt, FaBriefcase } from 'react-icons/fa';
import { motion } from 'motion/react';
import team1 from '../../assets/team/team-1.jpg';
import team2 from '../../assets/team/team-2.jpg';
import { Link, useNavigate } from 'react-router-dom';
import { CATEGORIES } from '../../utils/format';
import useList from '../../Hooks/useList';
import { isClosed } from '../../utils/deadline';

const POPULAR = ['Designer', 'Developer', 'Engineer', 'React', 'Marketing'];

const Banner = () => {
    const [category, setCategory] = useState('');
    const [location, setLocation] = useState('');
    const [keyword, setKeyword] = useState('');
    const navigate = useNavigate();
    const { data: jobs } = useList('/jobs');
    const open = jobs.filter(job => !isClosed(job.applicationDeadline)).length;

    const handleSearch = (e) => {
        e.preventDefault();
        const query = new URLSearchParams();
        if (category) query.set('category', category);
        if (location) query.set('location', location);
        if (keyword.trim()) query.set('q', keyword.trim());
        navigate(`/all-jobs?${query}`);
    };

    return (
        <div className="hero bg-[#f9fbff] py-16 px-6 lg:px-24 text-gray-800">
            <div className="hero-content flex-col lg:flex-row gap-16">
                {/* Left: Text + Search */}
                <div className="flex-2">
                    <h1 className="text-4xl lg:text-5xl font-bold leading-tight mb-4">
                        The <span className="text-blue-600 bg-blue-100 px-2 rounded">Easiest Way</span> <br />
                        to Get Your New Job
                    </h1>
                    <p className="text-gray-600 text-lg mb-8">
                        Search jobs, build your resume and apply in a few minutes.
                        {open > 0 && <> <strong>{open}</strong> {open === 1 ? 'job is' : 'jobs are'} open right now.</>}
                    </p>

                    {/* Search Form */}
                    <form onSubmit={handleSearch} className="bg-white shadow-md rounded-xl p-4 flex flex-col lg:flex-row lg:flex-wrap gap-4">
                        {/* Category Dropdown */}
                        <div className="flex items-center border rounded-md px-3 py-2 gap-2 flex-1 lg:min-w-48">
                            <FaBriefcase className="text-gray-400" />
                            <select
                                value={category}
                                onChange={(e) => setCategory(e.target.value)}
                                className="outline-none w-full text-sm bg-transparent"
                            >
                                <option value="">Select Category</option>
                                {CATEGORIES.map(item => <option key={item} value={item}>{item}</option>)}
                            </select>
                        </div>

                        {/* Location Dropdown */}
                        <div className="flex items-center border rounded-md px-3 py-2 gap-2 flex-1 lg:min-w-48">
                            <FaMapMarkerAlt className="text-gray-400" />
                            <select
                                value={location}
                                onChange={(e) => setLocation(e.target.value)}
                                className="outline-none w-full text-sm bg-transparent"
                            >
                                <option value="">Select Location</option>
                                <option value="Dhaka">Dhaka</option>
                                <option value="Chattogram">Chattogram</option>
                                <option value="Sylhet">Sylhet</option>
                                <option value="Remote">Remote</option>
                            </select>
                        </div>

                        {/* Keyword input */}
                        <input
                            value={keyword}
                            onChange={(e) => setKeyword(e.target.value)}
                            type="text"
                            placeholder="Keyword"
                            className="border rounded-md px-3 py-2 text-sm flex-1 outline-none"
                        />

                        {/* Search Button */}
                        <button type="submit" className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 flex items-center justify-center gap-2 cursor-pointer">
                            <FaSearch /> Search
                        </button>
                    </form>

                    {/* Popular Searches */}
                    <div className="mt-6 text-sm text-gray-600">
                        <strong>Popular Searches: </strong>
                        {POPULAR.map(term => (
                            <Link key={term} to={`/all-jobs?q=${term}`} className="text-blue-600 hover:underline mr-2">{term}</Link>
                        ))}
                    </div>
                </div>

                {/* Right: Images with Motion (hidden on sm, md) */}
                <div className="flex-1 hidden md:flex flex-col gap-6">
                    <motion.img
                        src={team1}
                        animate={{ y: [20, 50, 20] }}
                        transition={{ duration: 10, repeat: Infinity }}
                        className="w-72 mx-auto lg:mx-0 rounded-t-[40px] rounded-br-[40px] border-l-4 border-b-4 border-blue-600 shadow-2xl shadow-blue-400"
                    />
                    <motion.img
                        src={team2}
                        animate={{ x: [50, 70, 50] }}
                        transition={{ duration: 5, repeat: Infinity }}
                        className="w-72 mx-auto lg:mx-0 rounded-t-[40px] rounded-br-[40px] border-l-4 border-b-4 border-blue-600 shadow-2xl shadow-blue-300"
                    />
                </div>
            </div>
        </div>
    );
};

export default Banner;
