import React from 'react';
import { Link } from 'react-router-dom';

// Shown for any address that is not a page. The build also writes this to 404.html, which the
// host serves with a 404 status.
const NotFound = () => (
  <section className="bg-pearl-white py-20">
    <div className="container mx-auto px-4">
      <div className="max-w-2xl mx-auto text-center">
        <h1 className="text-4xl font-bold text-navy-blue mb-6">Page not found</h1>
        <p className="text-lg mb-8">
          That page does not exist, or it has moved. Here are the places most people are looking for.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Link to="/" className="btn btn-primary">Home</Link>
          <Link to="/services" className="btn btn-primary">Services</Link>
          <Link to="/voice-ai" className="btn btn-primary">Voice AI</Link>
          <Link to="/contact" className="btn btn-primary">Contact</Link>
        </div>
      </div>
    </div>
  </section>
);

export default NotFound;
