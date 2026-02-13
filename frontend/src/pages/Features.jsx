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
          <a href="/#about" className="text-slate-700 hover:text-blue-600 transition-colors">About</a>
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
              <li><a href="/#about" className="hover:text-blue-600">About</a></li>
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

const FeatureCard = ({ icon, title, description, onClick }) => (
  <button
    type="button"
    onClick={onClick}
    className="bg-white/60 backdrop-blur-lg rounded-2xl p-6 border border-blue-100/60 shadow-md hover:shadow-xl hover:scale-105 transition-all text-left"
  >
    <div className="mb-4 w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center">
      <Icon name={icon} className="w-6 h-6 text-blue-600" />
    </div>
    <h3 className="text-lg font-semibold text-slate-800 mb-2">{title}</h3>
    <p className="text-slate-600">{description}</p>
  </button>
);

const FeatureModal = ({ feature, onClose }) => {
  if (!feature) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm" onClick={onClose}>
      <div className="bg-white/80 backdrop-blur-xl rounded-2xl p-8 max-w-2xl w-full mx-4 border border-blue-100/80 shadow-2xl" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center">
              <Icon name={feature.icon} className="w-6 h-6 text-blue-600" />
            </div>
            <h3 className="text-2xl font-bold text-slate-900">{feature.title}</h3>
          </div>
          <button onClick={onClose} className="p-2 rounded-full hover:bg-slate-200 transition-colors">
            <Icon name="X" className="w-5 h-5 text-slate-600" />
          </button>
        </div>
        <p className="text-slate-700 mb-6">{feature.longDescription}</p>
        <div className="rounded-xl overflow-hidden shadow-lg">
          <img
            src={feature.image}
            alt={feature.title}
            className="w-full h-64 object-cover"
            onError={(e) => { e.target.onerror = null; e.target.src = 'https://placehold.co/800x400/1a1a2e/eaeaea?text=Feature'; }}
          />
        </div>
      </div>
    </div>
  );
};

export default function Features() {
  const [features, setFeatures] = useState([]);
  const [selectedFeature, setSelectedFeature] = useState(null);

  useEffect(() => {
    // TODO: connect API endpoint /api/features
    setFeatures([
      {
        id: 1,
        icon: 'Cpu',
        title: 'Blazing Fast',
        description: 'Optimized performance with cutting-edge tech.',
        longDescription: 'Our platform leverages the latest in serverless architecture and edge caching to deliver millisecond response times globally. Experience instant load times and seamless interactions no matter where your team is located.',
        image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&h=400&fit=crop&auto=format'
      },
      {
        id: 2,
        icon: 'Shield',
        title: 'Secure by Default',
        description: 'Enterprise-grade security baked in.',
        longDescription: 'Security isn’t an afterthought—it’s our foundation. With end-to-end encryption, SOC 2 compliance, and automated threat detection, your data is protected at every layer.',
        image: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=800&h=400&fit=crop&auto=format'
      },
      {
        id: 3,
        icon: 'Palette',
        title: 'Beautiful Design',
        description: 'Aesthetic interfaces that delight users.',
        longDescription: 'Crafted with precision and purpose, every pixel is designed to reduce cognitive load and increase productivity. Our interface adapts to your workflow, not the other way around.',
        image: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=800&h=400&fit=crop&auto=format'
      },
      {
        id: 4,
        icon: 'Zap',
        title: 'Instant Setup',
        description: 'Get started in minutes, not hours.',
        longDescription: 'No complex configurations or lengthy onboarding. Connect your tools, invite your team, and start delivering value from day one with our guided setup wizard.',
        image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800&h=400&fit=crop&auto=format'
      },
      {
        id: 5,
        icon: 'BarChart',
        title: 'Real-time Analytics',
        description: 'Live data insights at your fingertips.',
        longDescription: 'Make informed decisions with live dashboards that update instantly. Track performance, identify bottlenecks, and celebrate wins as they happen.',
        image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=400&fit=crop&auto=format'
      },
      {
        id: 6,
        icon: 'Users',
        title: 'Team Collaboration',
        description: 'Built for seamless team workflows.',
        longDescription: 'Keep everyone aligned with shared workspaces, real-time editing, and contextual comments. Whether you’re remote or in-office, collaboration feels natural.',
        image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&h=400&fit=crop&auto=format'
      },
      {
        id: 7,
        icon: 'Cloud',
        title: 'Cloud Native',
        description: 'Scale effortlessly with cloud infrastructure.',
        longDescription: 'Built on modern cloud architecture, our platform scales automatically to meet demand. No servers to manage, no downtime to worry about.',
        image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=400&fit=crop&auto=format'
      },
      {
        id: 8,
        icon: 'Smartphone',
        title: 'Mobile Optimized',
        description: 'Full functionality on any device.',
        longDescription: 'Access your workspace from anywhere. Our mobile experience is not a scaled-down version—it’s a full-featured extension of your desktop workflow.',
        image: 'https://images.unsplash.com/photo-1554080353-a576cf803bda?w=800&h=400&fit=crop&auto=format'
      },
      {
        id: 9,
        icon: 'Globe',
        title: 'Global CDN',
        description: 'Fast performance worldwide.',
        longDescription: 'With edge locations across six continents, your content is delivered from the nearest server. Experience consistent speed no matter where you are.',
        image: 'https://images.unsplash.com/photo-1452587925148-ce544e77e70d?w=800&h=400&fit=crop&auto=format'
      }
    ]);
  }, []);

  return (
    <>
      <Header />
      <main>
        <section className="py-12 md:py-24 lg:py-32 bg-gradient-to-br from-blue-50 to-indigo-50">
          <div className="container mx-auto px-4 md:px-6">
            <div className="text-center max-w-3xl mx-auto mb-12">
              <h1 className="text-4xl md:text-6xl font-extrabold text-slate-900 mb-6">Everything You Need</h1>
              <p className="text-lg md:text-xl text-slate-700">A complete toolkit for modern teams. Explore our features designed to boost productivity and collaboration.</p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-12">
              {features.map((f) => (
                <FeatureCard key={f.id} icon={f.icon} title={f.title} description={f.description} onClick={() => setSelectedFeature(f)} />
              ))}
            </div>
          </div>
        </section>

        <section className="py-12 md:py-24 lg:py-32 bg-white">
          <div className="container mx-auto px-4 md:px-6 text-center">
            <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-6">Ready to Get Started?</h2>
            <p className="text-slate-600 max-w-prose mx-auto mb-8">Join thousands of teams already using Glassify to work smarter.</p>
            <button className="bg-blue-600 text-white px-6 py-3 rounded-lg shadow-lg hover:bg-blue-700 hover:scale-105 transition-all">
              Start Free Trial
            </button>
          </div>
        </section>
      </main>
      <FeatureModal feature={selectedFeature} onClose={() => setSelectedFeature(null)} />
      <Footer />
    </>
  );
}