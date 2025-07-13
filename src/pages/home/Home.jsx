import React from 'react';
import Banner from './Banner';
import PremiumBiodatas from './PremiumBiodatas';
import SuccessStorySection from './SuccessStorySection';

const Home = () => {
    return (
        <div>
            <Banner></Banner>
            <PremiumBiodatas></PremiumBiodatas>
            <SuccessStorySection></SuccessStorySection>
        </div>
    );
};

export default Home;