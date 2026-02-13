import React, { useState, useEffect } from 'react';
import * as Icons from 'lucide-react';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

const Header = () => {
  return (
    <header className="sticky top-0 z-50 bg-white/70 backdrop-blur-xl border-b border-blue-100/50">
      <div className="container mx-auto px-4 md:px-6 py-4 flex items-center justify-between">
        <div className="text-2xl font-bold text-blue-600">Glassify</div>
        <nav className="hidden md:flex items-center gap-6">
          <a href="/" className="text-slate-700 hover:text-blue-600 transition-colors">Home</a>
          <a href="/features" className="text-slate-700 hover:text-blue-600 transition-colors">Features</a>
          <a href="/about" className="text-slate-700 hover:text-blue-600 transition-colors">About</a>
          <a href="/#testimonials" className="text-slate-700 hover:text-blue-600 transition-colors">Testimonials</a>
          <a href="/#contact" className="text-slate-700 hover:text-blue-600 transition-colors">Contact</a>
          <button className="bg-blue-600 text-white px-4 py-2 rounded-lg shadow-md hover:bg-blue-700 hover:scale-105 transition-all">Get Started</button>
        </nav>
        <button className="md:hidden p-2 rounded-lg bg-white/50 backdrop-blur"><Icon name="Menu" className="w-6 h-6 text-slate-700"/></button>
      </div>
    </header>
  );
};

const Footer = () => {
  return (
    <footer className="bg-slate-50 border-t border-slate-200/70">
      <div className="container mx-auto px-4 md:px-6 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          <div>
            <div className="text-xl font-bold text-blue-600 mb-2">Glassify</div>
            <p className="text-slate-600 text-sm">Modern solutions with crystal clarity.</p>
          </div>
          <div>
            <div className="font-semibold text-slate-800 mb-2">Product</div>
            <ul className="space-y-2 text-slate-600 text-sm">
              <li><a href="/features" className="hover:text-blue-600">Features</a></li>
              <li><a href="#pricing" className="hover:text-blue-600">Pricing</a></li>
              <li><a href="#integrations" className="hover:text-blue-600">Integrations</a></li>
            </ul>
          </div>
          <div>
            <div className="font-semibold text-slate-800 mb-2">Company</div>
            <ul className="space-y-2 text-slate-600 text-sm">
              <li><a href="/about" className="hover:text-blue-600">About</a></li>
              <li><a href="#careers" className="hover:text-blue-600">Careers</a></li>
              <li><a href="#blog" className="hover:text-blue-600">Blog</a></li>
            </ul>
          </div>
          <div>
            <div className="font-semibold text-slate-800 mb-2">Support</div>
            <ul className="space-y-2 text-slate-600 text-sm">
              <li><a href="/#contact" className="hover:text-blue-600">Contact</a></li>
              <li><a href="#help" className="hover:text-blue-600">Help Center</a></li>
              <li><a href="#status" className="hover:text-blue-600">Status</a></li>
            </ul>
          </div>
        </div>
        <div className="mt-8 pt-8 border-t border-slate-200 text-center text-slate-500 text-sm">
          © 2024 Glassify. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

const TeamCard = ({ name, role, bio, photo }) => (
  <div className="bg-white/60 backdrop-blur-lg rounded-2xl p-6 border border-blue-100/60 shadow-md text-center">
    <img
      src={photo}
      alt={name}
      className="w-24 h-24 rounded-full mx-auto mb-4 object-cover"
      onError={(e) => { e.target.onerror = null; e.target.src = 'https://placehold.co/96x96/1a1a2e/eaeaea?text=User'; }}
    />
    <h3 className="text-lg font-semibold text-slate-800">{name}</h3>
    <p className="text-blue-600 font-medium mb-2">{role}</p>
    <p className="text-slate-600 text-sm">{bio}</p>
  </div>
);

const ValueCard = ({ icon, title, description }) => (
  <div className="bg-white/60 backdrop-blur-lg rounded-2xl p-6 border border-blue-100/60 shadow-md">
    <div className="mb-4 w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center">
      <Icon name={icon} className="w-6 h-6 text-blue-600" />
    </div>
    <h3 className="text-lg font-semibold text-slate-800 mb-2">{title}</h3>
    <p className="text-slate-600">{description}</p>
  </div>
);

export default function About() {
  const [team, setTeam] = useState([]);

  useEffect(() => {
    // TODO: connect API endpoint /api/team
    setTeam([
      {
        id: 1,
        name: 'Alice Johnson',
        role: 'CEO & Co-Founder',
        bio: 'Alice has 15 years of experience leading product teams at Fortune 500 companies. She’s passionate about building tools that empower people.',
        photo: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop&auto=format'
      },
      {
        id: 2,
        name: 'Mark Lee',
        role: 'CTO & Co-Founder',
        bio: 'Mark is a full-stack engineer with a background in distributed systems. He previously led engineering at a global fintech startup.',
        photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&auto=format'
      },
      {
        id: 3,
        name: 'Sara Kim',
        role: 'Head of Design',
        bio: 'Sara specializes in human-centered design. She’s worked with brands like Spotify and Airbnb to craft intuitive digital experiences.',
        photo: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop&auto=format'
      },
      {
        id: 4,
        name: 'David Chen',
        role: 'Lead Engineer',
        bio: 'David is a backend architect with deep expertise in cloud infrastructure. He’s a contributor to several open-source projects.',
        photo: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&auto=format'
      },
      {
        id: 5,
        name: 'Emily Rodriguez',
        role: 'Head of Marketing',
        bio: 'Emily has led growth at multiple SaaS startups. She’s passionate about storytelling and building communities around products.',
        photo: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=400&fit=crop&auto=format'
      },
      {
        id: 6,
        name: 'James O’Brien',
        role: 'Customer Success Lead',
        bio: 'James has a background in education and support. He ensures every customer gets the most out of Glassify from day one.',
        photo: 'https://images.unsplash.com/photo-1566492031773-4f4e44671d66?w=400&h=400&fit=crop&auto=format'
      }
    ]);
  }, []);

  const values = [
    { icon: 'Heart', title: 'Customer First', description: 'Every decision we make starts with the question: how does this help our users?' },
    { icon: 'Eye', title: 'Transparency', description: 'We believe in open communication, clear pricing, and honest feedback.' },
    { icon: 'Zap', title: 'Bias for Action', description: 'We move fast, iterate quickly, and learn from every release.' },
    { icon: 'Users', title: 'Inclusivity', description: 'We build for everyone. Diversity in our team leads to better products.' },
    { icon: 'Leaf', title: 'Sustainability', description: 'We design for the long term—scalable, maintainable, and responsible.' },
    { icon: 'Sparkles', title: 'Craftsmanship', description: 'We take pride in the details. Quality is not negotiable.' }
  ];

  return (
    <>
      <Header />
      <main>
        <section className="py-12 md:py-24 lg:py-32 bg-gradient-to-br from-blue-50 to-indigo-50">
          <div className="container mx-auto px-4 md:px-6">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h1 className="text-4xl md:text-6xl font-extrabold text-slate-900 mb-6">Our Story</h1>
                <p className="text-slate-700 mb-4 max-w-prose">
                  Glassify was founded in 2021 by a small group of product builders who were frustrated by the complexity of existing tools. We believed that clarity should be the default—not a feature.
                </p>
                <p className="text-slate-700 max-w-prose">
                  What started as a side project quickly grew into a mission: to build software that feels invisible—tools that get out of your way so you can focus on what matters.
                </p>
              </div>
              <div className="rounded-2xl overflow-hidden shadow-xl">
                <img
                  src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=600&fit=crop&auto=format"
                  alt="Team collaboration"
                  className="w-full h-full object-cover"
                  onError={(e) => { e.target.onerror = null; e.target.src = 'https://placehold.co/800x600/1a1a2e/eaeaea?text=Story'; }}
                />
              </div>
            </div>
          </div>
        </section>

        <section className="py-12 md:py-24 lg:py-32 bg-white">
          <div className="container mx-auto px-4 md:px-6">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="rounded-2xl overflow-hidden shadow-xl">
                <img
                  src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&h=600&fit=crop&auto=format"
                  alt="Mission vision"
                  className="w-full h-full object-cover"
                  onError={(e) => { e.target.onerror = null; e.target.src = 'https://placehold.co/800x600/1a1a2e/eaeaea?text=Mission'; }}
                />
              </div>
              <div>
                <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-6">Mission & Vision</h2>
                <div className="mb-6">
                  <h3 className="text-xl font-semibold text-blue-600 mb-2">Mission</h3>
                  <p className="text-slate-700 max-w-prose">
                    To empower teams with transparent, elegant tools that reduce complexity and amplify focus.
                  </p>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-blue-600 mb-2">Vision</h3>
                  <p className="text-slate-700 max-w-prose">
                    A world where technology feels effortless—where every interaction is intuitive, every workflow is seamless, and every team can do their best work.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-12 md:py-24 lg:py-32 bg-slate-50">
          <div className="container mx-auto px-4 md:px-6">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-4">Meet the Team</h2>
              <p className="text-slate-600 max-w-prose mx-auto">The people behind the product. We’re a distributed team spanning 4 countries and 6 time zones.</p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-12">
              {team.map((member) => (
                <TeamCard key={member.id} name={member.name} role={member.role} bio={member.bio} photo={member.photo} />
              ))}
            </div>
          </div>
        </section>

        <section className="py-12 md:py-24 lg:py-32 bg-white">
          <div className="container mx-auto px-4 md:px-6">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-4">Our Values</h2>
              <p className="text-slate-600 max-w-prose mx-auto">These principles guide every decision we make—from product design to customer support.</p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-12">
              {values.map((v) => (
                <ValueCard key={v.title} icon={v.icon} title={v.title} description={v.description} />
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}