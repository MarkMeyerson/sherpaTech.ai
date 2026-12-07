import React from 'react';
import { Link } from 'react-router-dom';
import Hero from './Hero';
import FinalHubSpotForm from './FinalHubSpotForm';

const SERVICES = [
  {
    title: 'AI Strategy',
    text: 'A roadmap that matches your goals and your budget, so you know what to do first and what can wait.',
  },
  {
    title: 'AI Implementation',
    text: 'AI built into the workflows and systems you already use, from Microsoft Copilot to custom agents.',
  },
  {
    title: 'AI Training and Support',
    text: 'Hands-on training that leaves you and your team able to use these tools on your own.',
  },
];

const STARTING_POINTS = [
  {
    title: 'AI Readiness Assessment',
    text: 'Answer a short set of questions in your browser and see where your business stands with AI today.',
    to: '/assessment',
    link: 'Take the assessment',
  },
  {
    title: 'Voice AI Interviews',
    text: 'A voice agent runs your stakeholder interviews and returns a structured record and full transcript for every call. Built for consultants, associations and nonprofits that need candid answers at scale.',
    to: '/voice-ai',
    link: 'See how Voice AI works',
  },
  {
    title: 'SherpaSkill',
    text: 'A five-week cohort for non-technical professionals. Learn Microsoft Copilot hands-on, build real workflows, and create your first Copilot Studio agent.',
    to: '/sherpaskill',
    link: 'View the SherpaSkill program',
  },
  {
    title: '5-Week AI Mastery Training',
    text: 'A one-hour intake and five weekly sessions for small business owners. You learn the art of prompting and finish with an AI agent of your own.',
    to: '/training',
    link: 'View the training plan',
  },
];

const PRINCIPLES = [
  {
    title: 'We teach you to fish',
    text: 'We do not set up AI for you and walk away. When we finish, you can build, test and run your own AI workflows.',
  },
  {
    title: 'A map drawn from 30 years',
    text: 'Our guidance comes from three decades of helping organizations through technology change, so you avoid the common wrong turns.',
  },
  {
    title: 'Sized for small businesses',
    text: 'AI tools that cost hundreds of dollars a day a few years ago now cost a few dollars a day. We help you use them without an enterprise budget.',
  },
];

const Home = () => {
  return (
    <div>
      <Hero />

      <section id="what-we-do" className="bg-pearl-white py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center mb-10">
            <h2 className="text-3xl font-bold text-navy-blue mb-4">What we do</h2>
            <p className="text-lg text-mountain-blue">
              Most small businesses do not need a bigger AI budget. They need a clear first step
              and a guide who has made the climb before. A sherpa does not carry you up the
              mountain. We walk beside you with a map.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {SERVICES.map((item) => (
              <div key={item.title} className="bg-alpine-white p-6 rounded-lg shadow-md">
                <h3 className="text-xl font-semibold text-navy-blue mb-3">{item.title}</h3>
                <p className="text-mountain-blue">{item.text}</p>
              </div>
            ))}
          </div>
          <p className="text-center mt-8">
            <Link to="/services" className="text-navy-blue font-semibold hover:text-mountain-blue">
              See all services →
            </Link>
          </p>
        </div>
      </section>

      <section id="get-started" className="bg-ice-blue py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center mb-10">
            <h2 className="text-3xl font-bold text-navy-blue mb-4">Four ways to get started</h2>
            <p className="text-lg text-mountain-blue">
              Pick the path that fits where you are today. Each one stands on its own.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {STARTING_POINTS.map((item) => (
              <div key={item.title} className="bg-alpine-white p-6 rounded-lg shadow-md flex flex-col">
                <h3 className="text-xl font-semibold text-navy-blue mb-3">{item.title}</h3>
                <p className="text-mountain-blue mb-4 flex-grow">{item.text}</p>
                <Link to={item.to} className="text-navy-blue font-semibold hover:text-mountain-blue">
                  {item.link} →
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="how-we-work" className="bg-pearl-white py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-navy-blue mb-10 text-center">How we work</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {PRINCIPLES.map((item) => (
              <div key={item.title}>
                <h3 className="text-xl font-semibold text-navy-blue mb-3">{item.title}</h3>
                <p className="text-mountain-blue">{item.text}</p>
              </div>
            ))}
          </div>
          <p className="text-center mt-8">
            <Link to="/our-why" className="text-navy-blue font-semibold hover:text-mountain-blue">
              Read why we started SherpaTech.AI →
            </Link>
          </p>
        </div>
      </section>

      {/* HubSpot Contact Form Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <FinalHubSpotForm />
        </div>
      </section>
    </div>
  );
};

export default Home;
