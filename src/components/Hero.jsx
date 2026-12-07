// src/components/Hero.jsx
import React from 'react';
import { Link } from 'react-router-dom';

const Hero = () => {
  return (
    <section id="hero" className="bg-navy-blue text-alpine-white py-20">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-4xl font-bold mb-4">Your AI Strategy Sherpa</h1>
          <img src="/ai-serpa.jpg" alt="AI Sherpa guiding businesses through technology transformation" className="mx-auto mb-8 rounded-lg shadow-lg" />
          <p className="text-xl mb-4">
            SherpaTech.AI guides small and medium businesses through the AI landscape,
            helping you reach new heights with practical AI solutions.
          </p>
          <p className="text-lg mb-8 opacity-90">
            We help you decide where AI fits, put it to work in the tools you already use,
            and train your team to run it on their own.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/services" className="btn bg-alpine-white text-navy-blue hover:bg-ice-blue">
              Explore Services
            </Link>
            <Link to="/assessment" className="btn btn-secondary">
              Take the AI Readiness Assessment
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
