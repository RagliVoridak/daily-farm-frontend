import React from 'react';
import './About.css';

function About() {
    return (
        <div className="max-w-3xl mx-auto p-6 bg-gray-100 rounded-xl shadow-md text-gray-800 leading-relaxed font-sans">
            <h2 className="text-3xl font-bold mb-6 text-center text-gray-900">About Our Mission</h2>
            <p className="mb-4">
                At <strong>Daily Farm</strong>, we believe that the best food doesn't come from factories — it comes from people who care.
            </p>
            <p className="mb-4">
                Our mission is simple: to bridge the gap between local farmers and modern consumers. We help farmers share their harvests with customers who value fresh, seasonal, and naturally grown products.
            </p>
            <p className="mb-4">
                By connecting the field to the table, we’re not just supporting small farms — we’re building a healthier, more transparent food system for everyone.
            </p>
            <p className="mb-4">
                Whether you're a farmer looking to reach new customers, or someone who wants to know where your food comes from — you're in the right place.
            </p>
            <p className="mb-4 text-green-700 font-semibold">
                🌱 Grow local. Eat fresh. Support real people.
            </p>
        </div>
    );
}

export default About;
