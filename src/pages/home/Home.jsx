import React from 'react';
import Banner from './Banner';
import PremiumBiodatas from './PremiumBiodatas';
import SuccessStorySection from './SuccessStorySection';
import SuccessCounterSection from './SuccessCounterSection';
import HowItWorks from './HowItWorks';

const Home = () => {
    return (
        <div>
            <Banner></Banner>
            <PremiumBiodatas></PremiumBiodatas>
            <HowItWorks></HowItWorks>
            <SuccessCounterSection></SuccessCounterSection>
            <SuccessStorySection></SuccessStorySection>
            
        </div>
    );
};

export default Home;