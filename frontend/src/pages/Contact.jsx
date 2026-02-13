import React, { useState } from 'react';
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
          <a href="/contact" className="text-slate-700 hover:text-blue-600 transition-colors">Contact</a>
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
              <li><a href="/contact" className="hover:text-blue-600">Contact</a></li>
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

const InfoRow = ({ icon, label, value }) => (
  <div className="flex items-start gap-4">
    <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0">
      <Icon name={icon} className="w-5 h-5 text-blue-600" />
    </div>
    <div>
      <div className="font-semibold text-slate-800">{label}</div>
      <div className="text-slate-600">{value}</div>
    </div>
  </div>
);

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    // TODO: connect API endpoint /api/contact
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
    setForm({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <>
      <Header />
      <main>
        <section className="py-12 md:py-24 lg:py-32 bg-gradient-to-br from-blue-50 to-indigo-50">
          <div className="container mx-auto px-4 md:px-6">
            <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-12">
              <div>
                <h1 className="text-4xl md:text-6xl font-extrabold text-slate-900 mb-6">Get in Touch</h1>
                <p className="text-slate-700 mb-8 max-w-prose">
                  Have a question or want to learn more? We'd love to hear from you. Send us a message and we'll get back to you within 24 hours.
                </p>
                <div className="space-y-6">
                  <InfoRow icon="MapPin" label="Address" value="123 Innovation Drive, Suite 400, San Francisco, CA 94105" />
                  <InfoRow icon="Phone" label="Phone" value="+1 (555) 123-4567" />
                  <InfoRow icon="Mail" label="Email" value="hello@glassify.io" />
                  <InfoRow icon="Clock" label="Business Hours" value="Mon - Fri, 9:00 AM - 6:00 PM PST" />
                </div>
              </div>
              <div className="bg-white/60 backdrop-blur-lg rounded-2xl p-8 border border-blue-100/60 shadow-md">
                <form onSubmit={handleSubmit} className="space-y-6">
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
                  <div>
                    <label className="block text-slate-700 font-medium mb-2">Subject</label>
                    <input
                      type="text"
                      required
                      value={form.subject}
                      onChange={(e) => setForm({ ...form, subject: e.target.value })}
                      className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  <div>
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
                    <div className="text-green-600 font-medium">Thank you! Your message has been sent.</div>
                  )}
                </form>
              </div>
            </div>
          </div>
        </section>

        <section className="py-12 md:py-24 lg:py-32 bg-white">
          <div className="container mx-auto px-4 md:px-6">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-4">Find Us</h2>
              <p className="text-slate-600 max-w-prose mx-auto">We’re based in the heart of San Francisco. Come say hello!</p>
            </div>
            <div className="rounded-2xl overflow-hidden shadow-xl">
              <img
                src="https://images.unsplash.com/photo-1472851294608-062f824d29cc?w=1600&h=600&fit=crop&auto=format"
                alt="Map location"
                className="w-full h-full object-cover"
                onError={(e) => { e.target.onerror = null; e.target.src = 'https://placehold.co/1600x600/1a1a2e/eaeaea?text=Map'; }}
              />
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}