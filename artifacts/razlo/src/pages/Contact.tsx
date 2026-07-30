import { useState } from 'react';
import { Send, MessageCircle } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Button from '../components/ui/razlo-button';
import { useDocumentMeta } from '../lib/useDocumentMeta';

const SERVICES = ['Web Development', 'AI SEO', 'Video Production', 'Brand Identity', 'AI Media', 'Other'];

const Contact = () => {
  useDocumentMeta(
    'Contact — Razlo Digital Studio',
    'Get in touch with Razlo Digital Studio. Tell us about your project and we\'ll get back to you within 24 hours.'
  );

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    service: '',
    budget: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Compose WhatsApp message as fallback since there's no backend
    const msg = `Hi! I'm ${formData.name} (${formData.email}). I'm interested in ${formData.service || 'your services'}. Budget: ${formData.budget || 'TBD'}. ${formData.message}`;
    window.open(`https://wa.me/244926183068?text=${encodeURIComponent(msg)}`, '_blank');
    setSubmitted(true);
  };

  const inputClass =
    'w-full px-4 py-3 rounded-xl bg-[#0E0E0E]/5 dark:bg-white/5 border border-[#0E0E0E]/10 dark:border-white/10 text-[#0E0E0E] dark:text-white placeholder-[#0E0E0E]/30 dark:placeholder-white/30 text-sm focus:outline-none focus:border-[#B15D2E] dark:focus:border-[#FFB692] transition-colors';

  return (
    <>
      <Navbar />
      <main className="min-h-screen pt-28 pb-20 px-5 md:px-12 lg:px-20 max-w-[1400px] mx-auto">
        {/* Header */}
        <div className="max-w-2xl mb-16">
          <p className="text-[#B15D2E] dark:text-[#FFB692] text-xs font-medium tracking-[0.2em] uppercase mb-4">
            Get in touch
          </p>
          <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl text-[#0E0E0E] dark:text-white leading-tight mb-6">
            Let's build something great.
          </h1>
          <p className="text-[#0E0E0E]/55 dark:text-white/55 text-base leading-relaxed">
            Tell us about your project. Discovery calls are always free, and we respond within 24 hours.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-12">
          {/* Form */}
          {!submitted ? (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-medium text-[#0E0E0E]/50 dark:text-white/50 mb-2">
                    Your name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    required
                    placeholder="João Silva"
                    value={formData.name}
                    onChange={handleChange}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#0E0E0E]/50 dark:text-white/50 mb-2">
                    Email *
                  </label>
                  <input
                    type="email"
                    name="email"
                    required
                    placeholder="joao@empresa.ao"
                    value={formData.email}
                    onChange={handleChange}
                    className={inputClass}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-medium text-[#0E0E0E]/50 dark:text-white/50 mb-2">
                    Service needed
                  </label>
                  <select
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    className={inputClass}
                  >
                    <option value="">Select a service...</option>
                    {SERVICES.map((s) => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#0E0E0E]/50 dark:text-white/50 mb-2">
                    Budget range
                  </label>
                  <select
                    name="budget"
                    value={formData.budget}
                    onChange={handleChange}
                    className={inputClass}
                  >
                    <option value="">Select a range...</option>
                    <option>Under $1,000</option>
                    <option>$1,000 – $5,000</option>
                    <option>$5,000 – $15,000</option>
                    <option>$15,000+</option>
                    <option>Let's discuss</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-[#0E0E0E]/50 dark:text-white/50 mb-2">
                  Tell us about your project *
                </label>
                <textarea
                  name="message"
                  required
                  rows={6}
                  placeholder="Describe your project, goals, timeline..."
                  value={formData.message}
                  onChange={handleChange}
                  className={`${inputClass} resize-none`}
                />
              </div>

              <Button type="submit" variant="copper" size="lg" className="w-full sm:w-auto">
                Send Message <Send size={15} />
              </Button>
            </form>
          ) : (
            <div className="flex flex-col items-start justify-center py-16">
              <div className="w-14 h-14 rounded-full bg-[#B15D2E]/10 flex items-center justify-center mb-5">
                <MessageCircle className="text-[#B15D2E] dark:text-[#FFB692]" size={24} />
              </div>
              <h2 className="font-serif text-3xl text-[#0E0E0E] dark:text-white mb-3">
                Message sent via WhatsApp!
              </h2>
              <p className="text-[#0E0E0E]/55 dark:text-white/55 text-sm leading-relaxed max-w-md">
                We've opened a WhatsApp conversation with your details. We'll get back to you within 24 hours.
              </p>
            </div>
          )}

          {/* Sidebar info */}
          <aside className="space-y-8">
            <div className="p-6 rounded-2xl bg-[#0E0E0E]/5 dark:bg-white/5 border border-[#0E0E0E]/8 dark:border-white/8">
              <h3 className="font-serif text-lg text-[#0E0E0E] dark:text-white mb-4">Quick connect</h3>
              <a
                href="https://wa.me/244926183068"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-sm text-[#0E0E0E]/70 dark:text-white/70 hover:text-[#B15D2E] dark:hover:text-[#FFB692] transition-colors"
              >
                <MessageCircle size={16} />
                +244 926 183 068
              </a>
            </div>
            <div className="p-6 rounded-2xl bg-[#0E0E0E]/5 dark:bg-white/5 border border-[#0E0E0E]/8 dark:border-white/8">
              <h3 className="font-serif text-lg text-[#0E0E0E] dark:text-white mb-2">Response time</h3>
              <p className="text-sm text-[#0E0E0E]/55 dark:text-white/55">Within 24 hours on business days.</p>
            </div>
            <div className="p-6 rounded-2xl bg-[#0E0E0E]/5 dark:bg-white/5 border border-[#0E0E0E]/8 dark:border-white/8">
              <h3 className="font-serif text-lg text-[#0E0E0E] dark:text-white mb-2">Based in</h3>
              <p className="text-sm text-[#0E0E0E]/55 dark:text-white/55">Luanda, Angola 🇦🇴</p>
              <p className="text-sm text-[#0E0E0E]/40 dark:text-white/40 mt-1">Working globally.</p>
            </div>
          </aside>
        </div>
      </main>
      <Footer />
    </>
  );
};

export default Contact;
