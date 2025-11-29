import React from 'react';
import Banner from './Banner';
import Brands from './Brands';
import Reviews from './Reviews';

const reviewPromice=fetch('/reviews.json').then(res=>res.json())

const Home = () => {
    return (
        <div>
            <Banner />
            <Brands />
            <Reviews reviewPromice={reviewPromice} />1
        </div>
    );
};

export default Home;