import React from 'react';
import Banner from './Banner';
import HotJobs from './HotJobs';
import HotBlogs from './HotBlogs';
import RecommendedStrip from './RecommendedStrip';
import DemoBlogs from './DemoBlogs';

const root = () => {
    return (
        <div>
            <Banner />
            <RecommendedStrip />
            <HotJobs />
            {/* <DemoBlogs /> */}
            <HotBlogs />
        </div>
    );
};

export default root;