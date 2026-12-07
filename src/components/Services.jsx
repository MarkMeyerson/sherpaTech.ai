import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

const SERVICES = [
  {
    id: 'strategy',
    name: 'AI Strategy Consultation',
    lead: 'Develop a customized AI roadmap aligned with your business goals and budget.',
    body: 'We start by learning how your business runs today: where the time goes, which tasks repeat, and where mistakes cost you. From there we map out which AI tools are worth your money, what to do first, and what can wait.',
    points: [
      { text: 'An assessment of where AI fits in your business' },
      { text: 'An actionable implementation roadmap' },
      { text: 'Priorities matched to your budget' },
    ],
    cta: 'Talk to us about strategy',
  },
  {
    id: 'ai-integration',
    name: 'AI Implementation',
    lead: 'Seamlessly integrate AI tools into your existing workflows and systems.',
    body: 'A plan only helps once it is running. We set up AI inside the tools your team already uses, so it fits into the work day instead of adding one more app to check. That can mean Microsoft Copilot, a custom Copilot Studio agent, an automated workflow, or a voice AI agent.',
    points: [
      { text: 'AI set up inside your existing workflows and systems' },
      { text: 'Custom agents and automations for the work that repeats' },
      { text: 'Voice AI agents for interviews at scale', to: '/voice-ai' },
    ],
    cta: 'Talk to us about implementation',
  },
  {
    id: 'training',
    name: 'AI Training & Support',
    lead: 'Empower your team with the knowledge and skills to effectively use AI tools.',
    body: 'Tools only help if people use them. Our training is hands-on and built around real work, for owners, leadership teams and staff. We teach you to fish: when we finish, your team can build and run AI workflows on its own.',
    points: [
      { text: 'SherpaSkill, a five-week Microsoft Copilot cohort', to: '/sherpaskill' },
      { text: '5-Week AI Mastery Training for business owners', to: '/training' },
      { text: 'AI literacy for owners and senior staff', to: '/small-businesses' },
    ],
    cta: 'Talk to us about training',
  },
];

const PHASES = [
  {
    name: 'Business owner AI literacy',
    text: 'A focused course for the owner on AI fundamentals, what the tools can do today, and where they fit your strategy.',
  },
  {
    name: 'Senior staff AI literacy',
    text: 'Your leadership team gets the AI knowledge it needs to drive adoption and new ideas.',
  },
  {
    name: 'Needs assessment and implementation',
    text: 'A thorough evaluation of your business and an actionable implementation roadmap.',
  },
];

const Services = () => {
  const navigate = useNavigate();

  const navigateToContact = (service) => {
    navigate('/contact', {
      state: {
        preselectedService: service
      }
    });
  };

  return (
    <div>
      <section id="services" className="bg-ice-blue py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center mb-10">
            <h1 className="text-3xl font-bold text-navy-blue mb-4">AI Services for Small Businesses</h1>
            <p className="text-lg text-mountain-blue">
              SherpaTech.AI offers three services for small and medium businesses. They work
              on their own or together: plan it, build it, and teach your team to run it.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {SERVICES.map((service) => (
              <div key={service.id} id={service.id} className="bg-alpine-white p-6 rounded-lg shadow-md flex flex-col">
                <h2 className="text-xl font-semibold text-navy-blue mb-3">{service.name}</h2>
                <p className="text-navy-blue font-semibold mb-3">{service.lead}</p>
                <p className="text-mountain-blue mb-4">{service.body}</p>
                <ul className="list-disc pl-5 text-mountain-blue mb-6 space-y-1 flex-grow">
                  {service.points.map((point) => (
                    <li key={point.text}>
                      {point.to ? (
                        <Link to={point.to} className="underline hover:text-navy-blue">{point.text}</Link>
                      ) : (
                        point.text
                      )}
                    </li>
                  ))}
                </ul>
                <button
                  onClick={() => navigateToContact(service.name)}
                  className="text-left text-navy-blue font-semibold hover:text-mountain-blue transition-colors duration-300"
                >
                  {service.cta} →
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="approach" className="bg-pearl-white py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold text-navy-blue mb-4 text-center">Our phased approach</h2>
            <p className="text-lg text-mountain-blue mb-8 text-center">
              For small businesses starting from scratch, we take the climb in three stages.
            </p>
            <ol className="space-y-6">
              {PHASES.map((phase, index) => (
                <li key={phase.name} className="flex gap-4">
                  <span className="flex-shrink-0 w-10 h-10 rounded-full bg-navy-blue text-alpine-white font-bold flex items-center justify-center">
                    {index + 1}
                  </span>
                  <div>
                    <h3 className="text-xl font-semibold text-navy-blue mb-1">{phase.name}</h3>
                    <p className="text-mountain-blue">{phase.text}</p>
                  </div>
                </li>
              ))}
            </ol>
            <p className="text-center mt-8">
              <Link to="/small-businesses" className="text-navy-blue font-semibold hover:text-mountain-blue">
                More on our small business approach →
              </Link>
            </p>
          </div>
        </div>
      </section>

      <section id="next-step" className="bg-ice-blue py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl font-bold text-navy-blue mb-4">Not sure where to start?</h2>
            <p className="text-lg text-mountain-blue mb-8">
              Take the AI Readiness Assessment to see where your business stands, or send us a
              note and we will point you to the right first step.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link to="/assessment" className="btn btn-primary">Take the assessment</Link>
              <Link to="/contact" className="btn btn-primary">Contact us</Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;
