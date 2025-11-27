import React from 'react';
import Header from './Header';
import Hero from './Hero';
import NewsSection from './NewsSection';
import Footer from './Footer';

const Home = () => {
    return (
        <div className="min-h-screen flex flex-col font-sans">
            <Header />
            <main className="flex-grow">
                <Hero />
                <NewsSection />
                {/* Additional sections can be added here */}
            </main>
            <Footer />
        </div>
    );
};

export default Home;
