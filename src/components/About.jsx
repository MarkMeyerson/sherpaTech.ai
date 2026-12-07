// src/components/About.jsx
import React from 'react';
import { Link } from 'react-router-dom';

const PRINCIPLES = [
  {
    title: 'We teach you to fish',
    text: 'We do not just implement AI for you. When we finish, you can build, develop and deploy your own AI workflows.',
  },
  {
    title: 'We build in the tools you already know',
    text: 'Putting AI inside the software your team uses every day means it can be working in weeks rather than years.',
  },
  {
    title: 'We stay practical',
    text: 'We simplify the journey, create clear paths forward, and focus on AI solutions that deliver real business value.',
  },
];

const CLIENTS = [
  'Small and medium businesses and their leadership teams',
  'Nonprofits, associations and consultants who need candid input from the people they serve',
  'Professionals at any stage of their career who want to build AI skills',
];

const About = () => {
  return (
    <section id="about" className="bg-pearl-white py-20">
      <div className="container mx-auto px-4">
        <div id="about-us" className="max-w-3xl mx-auto">
          <h1 className="text-3xl font-bold text-navy-blue mb-6 text-center">About SherpaTech.AI</h1>
          <p className="text-lg mb-4">
            At SherpaTech.AI, we are your trusted guides through the complex AI landscape.
            Just as a sherpa guides mountaineers through challenging terrain, we help small and
            medium businesses navigate the world of artificial intelligence. We are based in
            Arlington, Virginia.
          </p>
          <p className="text-lg mb-10">
            We believe everyone deserves access to powerful AI tools, not just large enterprises
            with massive budgets. Tools that cost hundreds of dollars a day a few years ago now
            cost a few dollars a day and can be learned in weeks. Our work is closing that gap.
          </p>

          <h2 className="text-2xl font-bold text-navy-blue mb-4">Our founder</h2>
          <p className="text-lg mb-4">
            SherpaTech.AI was founded by Mark Meyerson, who has spent three decades helping
            organizations through technology change. He earned his MCSE certification in the
            early days of the Microsoft platform, has guided hundreds of organizations through
            major Microsoft transitions, and regularly presents on Copilot and agent development
            in the Azure and AI communities.
          </p>
          <p className="text-lg mb-10">
            The idea for the company came while Mark was working at the World Bank, watching
            enterprise AI training roll out to staff on million-dollar budgets. Small businesses
            and individual professionals were locked out of the same capabilities. SherpaTech.AI
            exists to change that.{' '}
            <Link to="/our-why" className="text-navy-blue font-semibold underline hover:text-mountain-blue">
              Read the full story in Our Why
            </Link>
            .
          </p>

          <h2 className="text-2xl font-bold text-navy-blue mb-4">How we work</h2>
          <div className="space-y-4 mb-10">
            {PRINCIPLES.map((item) => (
              <div key={item.title}>
                <h3 className="text-xl font-semibold text-navy-blue mb-1">{item.title}</h3>
                <p className="text-lg">{item.text}</p>
              </div>
            ))}
          </div>

          <h2 className="text-2xl font-bold text-navy-blue mb-4">Who we work with</h2>
          <ul className="list-disc pl-6 text-lg space-y-2 mb-10">
            {CLIENTS.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>

          <h2 className="text-2xl font-bold text-navy-blue mb-4">Get in touch</h2>
          <p className="text-lg mb-6">
            Email{' '}
            <a href="mailto:info@sherpatech.ai" className="text-navy-blue font-semibold underline hover:text-mountain-blue">
              info@sherpatech.ai
            </a>{' '}
            or send us a note and tell us where you are on the climb.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link to="/contact" className="btn btn-primary">Contact us</Link>
            <Link to="/services" className="btn btn-primary">See our services</Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
