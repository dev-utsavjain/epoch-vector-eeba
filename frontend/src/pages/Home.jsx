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
          <a href="#features" className="text-slate-700 hover:text-blue-600 transition-colors">Features</a>
          <a href="#about" className="text-slate-700 hover:text-blue-600 transition-colors">About</a>
          <a href="#testimonials" className="text-slate-700 hover:text-blue-600 transition-colors">Testimonials</a>
          <a href="#contact" className="text-slate-700 hover:text-blue-600 transition-colors">Contact</a>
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
              <li><a href="#features" className="hover:text-blue-600">Features</a></li>
              <li><a href="#pricing" className="hover:text-blue-600">Pricing</a></li>
              <li><a href="#integrations" className="hover:text-blue-600">Integrations</a></li>
            </ul>
          </div>
          <div>
            <div className="font-semibold text-slate-800 mb-2">Company</div>
            <ul className="space-y-2 text-slate-600 text-sm">
              <li><a href="#about" className="hover:text-blue-600">About</a></li>
              <li><a href="#careers" className="hover:text-blue-600">Careers</a></li>
              <li><a href="#blog" className="hover:text-blue-600">Blog</a></li>
            </ul>
          </div>
          <div>
            <div className="font-semibold text-slate-800 mb-2">Support</div>
            <ul className="space-y-2 text-slate-600 text-sm">
              <li><a href="#contact" className="hover:text-blue-600">Contact</a></li>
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

const FeatureCard = ({ icon, title, description }) => (
  <div className="bg-white/60 backdrop-blur-lg rounded-2xl p-6 border border-blue-100/60 shadow-md hover:shadow-xl transition-all">
    <div className="mb-4 w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center">
      <Icon name={icon} className="w-6 h-6 text-blue-600" />
    </div>
    <h3 className="text-lg font-semibold text-slate-800 mb-2">{title}</h3>
    <p className="text-slate-600">{description}</p>
  </div>
);

const TestimonialCard = ({ quote, author, role, company }) => (
  <div className="bg-white/60 backdrop-blur-lg rounded-2xl p-6 border border-blue-100/60 shadow-md">
    <p className="text-slate-700 italic mb-4">“{quote}”</p>
    <div className="flex items-center gap-3">
      <img
        src={`https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=64&h=64&fit=crop&auto=format`}
        alt={author}
        className="w-12 h-12 rounded-full object-cover"
        onError={(e) => { e.target.onerror = null; e.target.src = 'https://placehold.co/64x64/1a1a2e/eaeaea?text=User'; }}
      />
      <div>
        <div className="font-semibold text-slate-800">{author}</div>
        <div className="text-slate-500 text-sm">{role}, {company}</div>
      </div>
    </div>
  </div>
);

export default function Home() {
  const [features, setFeatures] = useState([]);
  const [testimonials, setTestimonials] = useState([]);
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    // TODO: connect API endpoint /api/features
    setFeatures([
      { id: 1, icon: 'Cpu', title: 'Blazing Fast', description: 'Optimized performance with cutting-edge tech.' },
      { id: 2, icon: 'Shield', title: 'Secure by Default', description: 'Enterprise-grade security baked in.' },
      { id: 3, icon: 'Palette', title: 'Beautiful Design', description: 'Aesthetic interfaces that delight users.' },
      { id: 4, icon: 'Zap', title: 'Instant Setup', description: 'Get started in minutes, not hours.' },
      { id: 5, icon: 'BarChart', title: 'Real-time Analytics', description: 'Live data insights at your fingertips.' },
      { id: 6, icon: 'Users', title: 'Team Collaboration', description: 'Built for seamless team workflows.' }
    ]);

    // TODO: connect API endpoint /api/testimonials
    setTestimonials([
      { id: 1, quote: 'Glassify transformed how we manage projects. The clarity is unmatched.', author: 'Alice Johnson', role: 'CEO', company: 'BrightCore' },
      { id: 2, quote: 'The most intuitive platform we’ve used. Our team adopted it instantly.', author: 'Mark Lee', role: 'CTO', company: 'InnovaSoft' },
      { id: 3, quote: 'Support is stellar and the product keeps getting better. Highly recommend.', author: 'Sara Kim', role: 'Head of Design', company: 'PixelForge' }
    ]);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    // TODO: connect API endpoint /api/contact
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
    setForm({ name: '', email: '', message: '' });
  };

  return (
    <>
      <Header />
      <main>
        <section id="hero" className="relative py-12 md:py-24 lg:py-32 bg-gradient-to-br from-blue-50 to-indigo-50">
          <div className="absolute inset-0 overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=1600&h=900&fit=crop&auto=format"
              alt="Hero background"
              className="w-full h-full object-cover opacity-20"
              onError={(e) => { e.target.onerror = null; e.target.src = 'https://placehold.co/1600x900/1a1a2e/eaeaea?text=Hero'; }}
            />
          </div>
          <div className="container mx-auto px-4 md:px-6 relative">
            <div className="max-w-3xl mx-auto text-center">
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-slate-900 mb-6">
                Crystal Clear Solutions
              </h1>
              <p className="text-lg md:text-xl text-slate-700 mb-8">
                Empower your business with transparent, elegant tools designed for modern teams.
              </p>
              <button className="bg-blue-600 text-white px-6 py-3 rounded-lg shadow-lg hover:bg-blue-700 hover:scale-105 transition-all">
                Get Started
              </button>
            </div>
          </div>
        </section>

        <section id="features" className="py-12 md:py-24 lg:py-32 bg-white">
          <div className="container mx-auto px-4 md:px-6">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-4">Features</h2>
              <p className="text-slate-600 max-w-prose mx-auto">Everything you need to work smarter, not harder.</p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-12">
              {features.map((f) => (
                <FeatureCard key={f.id} icon={f.icon} title={f.title} description={f.description} />
              ))}
            </div>
          </div>
        </section>

        <section id="about" className="py-12 md:py-24 lg:py-32 bg-slate-50">
          <div className="container mx-auto px-4 md:px-6">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-6">Our Story</h2>
                <p className="text-slate-700 mb-4 max-w-prose">
                  Founded in 2021, Glassify was built on the belief that clarity drives productivity. We set out to create tools that remove friction and bring focus to what matters.
                </p>
                <p className="text-slate-700 max-w-prose">
                  Today, thousands of teams rely on Glassify to streamline workflows, collaborate seamlessly, and deliver outstanding results.
                </p>
              </div>
              <div className="rounded-2xl overflow-hidden shadow-xl">
                <img
                  src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=600&fit=crop&auto=format"
                  alt="Team collaboration"
                  className="w-full h-full object-cover"
                  onError={(e) => { e.target.onerror = null; e.target.src = 'https://placehold.co/800x600/1a1a2e/eaeaea?text=About'; }}
                />
              </div>
            </div>
          </div>
        </section>

        <section id="testimonials" className="py-12 md:py-24 lg:py-32 bg-white">
          <div className="container mx-auto px-4 md:px-6">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-4">What Our Users Say</h2>
              <p className="text-slate-600 max-w-prose mx-auto">Trusted by teams worldwide.</p>
            </div>
            <div className="grid md:grid-cols-3 gap-6 md:gap-12">
              {testimonials.map((t) => (
                <TestimonialCard key={t.id} quote={t.quote} author={t.author} role={t.role} company={t.company} />
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="py-12 md:py-24 lg:py-32 bg-slate-50">
          <div className="container mx-auto px-4 md:px-6">
            <div className="max-w-3xl mx-auto">
              <div className="text-center mb-12">
                <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-4">Get in Touch</h2>
                <p className="text-slate-600 max-w-prose mx-auto">We'd love to hear from you. Send us a message and we'll respond as soon as possible.</p>
              </div>
              <form onSubmit={handleSubmit} className="bg-white/60 backdrop-blur-lg rounded-2xl p-8 border border-blue-100/60 shadow-md">
                <div className="grid md:grid-cols-2 gap-6 mb-6">
                  <div>
                    <label className="block text-slate-700 font-medium mb-2">Name</label>
                    <input
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-700 font-medium mb-2">Email</label>
                    <input
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>
                <div className="mb-6">
                  <label className="block text-slate-700 font-medium mb-2">Message</label>
                  <textarea
                    required
                    rows={5}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-blue-600 text-white py-3 rounded-lg shadow-md hover:bg-blue-700 hover:scale-105 transition-all"
                >
                  Send Message
                </button>
                {submitted && (
                  <div className="mt-4 text-green-600 font-medium">Thank you! We'll be in touch soon.</div>
                )}
              </form>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}