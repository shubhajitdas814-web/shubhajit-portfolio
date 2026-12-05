import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  CheckCircle2,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  Send,
} from 'lucide-react';
import { ContactData, SocialLinks } from '../types/portfolio';

interface ContactProps {
  contact: ContactData;
  social: SocialLinks;
}

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export const Contact: React.FC<ContactProps> = ({ contact, social }) => {
  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitState, setSubmitState] = useState<
    'idle' | 'submitting' | 'sent' | 'not-configured' | 'error'
  >('idle');
  const [statusMessage, setStatusMessage] = useState('');

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      nextErrors.name = 'Please enter your name (at least 2 characters).';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!form.email.trim() || !emailPattern.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!form.subject.trim() || form.subject.trim().length < 3) {
      nextErrors.subject = 'Please enter a subject (at least 3 characters).';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      nextErrors.message = 'Please enter a message (at least 10 characters).';
    }
    return nextErrors;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
    if (submitState !== 'idle') {
      setSubmitState('idle');
      setStatusMessage('');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    if (!contact.formServiceConfigured || !contact.formEndpoint) {
      setSubmitState('not-configured');
      setStatusMessage(contact.setupNote);
      return;
    }

    setSubmitState('submitting');
    try {
      const response = await fetch(contact.formEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(form),
      });

      if (!response.ok) {
        throw new Error('Failed to send message');
      }

      setSubmitState('sent');
      setStatusMessage('Thank you! Your message has been sent.');
      setForm({ name: '', email: '', subject: '', message: '' });
    } catch {
      setSubmitState('error');
      setStatusMessage(
        'Could not deliver your message through the form endpoint. Please use Email Me directly.'
      );
    }
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(
      form.subject.trim() || 'Portfolio Inquiry'
    );
    const body = encodeURIComponent(
      `Hi Shubhajit,\n\n${form.message.trim()}\n\nBest regards,\n${form.name.trim() || ''}${
        form.email.trim() ? ` (${form.email.trim()})` : ''
      }`
    );
    return `mailto:${social.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="scroll-mt-16 py-20 sm:py-24 border-t border-white/5">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
        >
          <div className="flex items-center gap-2.5 text-purple-300 text-sm font-medium mb-2">
            <Mail className="w-4 h-4" aria-hidden="true" />
            <span>Contact</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-bold heading-gradient">
            {contact.heading}
          </h2>
          <p className="mt-3 text-zinc-400 text-base max-w-2xl leading-relaxed">
            {contact.intro}
          </p>
        </motion.div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left column: Direct contact channels */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.05 }}
            className="lg:col-span-5 min-w-0 space-y-4"
          >
            {/* Email card */}
            <motion.div
              whileHover={{ y: -2 }}
              className="group card-surface card-interactive p-5"
            >
              <div className="flex items-center gap-3.5">
                <div className="p-2.5 rounded-xl bg-purple-500/10 border border-purple-500/20 transition-transform duration-200 group-hover:scale-110 group-hover:rotate-6">
                  <Mail className="w-5 h-5 text-purple-300" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs uppercase tracking-wider text-zinc-400">
                    Email
                  </p>
                  <p className="text-sm sm:text-base font-medium text-white truncate">
                    {social.email}
                  </p>
                </div>
              </div>
              <motion.a
                href={`mailto:${social.email}`}
                whileHover={{ y: -1, scale: 1.01 }}
                whileTap={{ scale: 0.98 }}
                className="btn-gradient mt-4 w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold text-white transition-shadow hover:shadow-md hover:shadow-purple-900/40 focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-400"
              >
                <Mail className="w-4 h-4" aria-hidden="true" />
                <span>Email Me</span>
              </motion.a>
            </motion.div>

            {/* GitHub card */}
            <motion.div
              whileHover={{ y: -2 }}
              className="group card-surface card-interactive p-5"
            >
              <div className="flex items-center gap-3.5">
                <div className="p-2.5 rounded-xl bg-purple-500/10 border border-purple-500/20 transition-transform duration-200 group-hover:scale-110 group-hover:rotate-6">
                  <Github className="w-5 h-5 text-purple-300" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs uppercase tracking-wider text-zinc-400">
                    GitHub
                  </p>
                  <p className="text-sm font-mono text-zinc-300 truncate">
                    github.com/shubhajitdas814-web
                  </p>
                </div>
              </div>
              <motion.a
                href={social.github}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -1, scale: 1.01 }}
                whileTap={{ scale: 0.98 }}
                className="mt-4 w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium text-white bg-[#171720] border border-white/15 hover:border-purple-400/50 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-400"
              >
                <Github className="w-4 h-4 text-purple-300" aria-hidden="true" />
                <span>GitHub Profile</span>
                <ExternalLink className="w-3.5 h-3.5 opacity-75" aria-hidden="true" />
              </motion.a>
            </motion.div>

            {/* LinkedIn card */}
            <motion.div
              whileHover={{ y: -2 }}
              className="group card-surface card-interactive p-5"
            >
              <div className="flex items-center gap-3.5">
                <div className="p-2.5 rounded-xl bg-purple-500/10 border border-purple-500/20 transition-transform duration-200 group-hover:scale-110 group-hover:rotate-6">
                  <Linkedin className="w-5 h-5 text-purple-300" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs uppercase tracking-wider text-zinc-400">
                    LinkedIn
                  </p>
                  <p className="text-sm font-mono text-zinc-300 truncate">
                    in/shubhajit-das-133b9a391
                  </p>
                </div>
              </div>
              <motion.a
                href={social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -1, scale: 1.01 }}
                whileTap={{ scale: 0.98 }}
                className="mt-4 w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium text-white bg-[#171720] border border-white/15 hover:border-purple-400/50 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-400"
              >
                <Linkedin className="w-4 h-4 text-purple-300" aria-hidden="true" />
                <span>LinkedIn Profile</span>
                <ExternalLink className="w-3.5 h-3.5 opacity-75" aria-hidden="true" />
              </motion.a>
            </motion.div>
          </motion.div>

          {/* Right column: Validated contact form */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.12 }}
            className="lg:col-span-7 min-w-0 card-surface card-interactive p-6 sm:p-8"
          >
            <h3 className="font-display text-xl font-semibold text-white">
              Send a Message
            </h3>
            <p className="mt-1 text-sm text-zinc-400">
              Fill out the form below to draft a message or validate your inquiry.
            </p>

            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-sm font-medium text-zinc-300 mb-1.5"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    aria-invalid={Boolean(errors.name)}
                    className={`w-full px-4 py-2.5 rounded-xl bg-[#0C0C10] border text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:ring-2 focus:ring-purple-500/60 transition-colors ${
                      errors.name ? 'border-rose-500/70' : 'border-white/10 focus:border-purple-500/50'
                    }`}
                  />
                  {errors.name && (
                    <p className="mt-1.5 text-xs text-rose-400">{errors.name}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-sm font-medium text-zinc-300 mb-1.5"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    aria-invalid={Boolean(errors.email)}
                    className={`w-full px-4 py-2.5 rounded-xl bg-[#0C0C10] border text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:ring-2 focus:ring-purple-500/60 transition-colors ${
                      errors.email ? 'border-rose-500/70' : 'border-white/10 focus:border-purple-500/50'
                    }`}
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs text-rose-400">{errors.email}</p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-sm font-medium text-zinc-300 mb-1.5"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  value={form.subject}
                  onChange={handleChange}
                  placeholder="Collaboration, project idea, or question"
                  aria-invalid={Boolean(errors.subject)}
                  className={`w-full px-4 py-2.5 rounded-xl bg-[#0C0C10] border text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:ring-2 focus:ring-purple-500/60 transition-colors ${
                    errors.subject ? 'border-rose-500/70' : 'border-white/10 focus:border-purple-500/50'
                  }`}
                />
                {errors.subject && (
                  <p className="mt-1.5 text-xs text-rose-400">{errors.subject}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-sm font-medium text-zinc-300 mb-1.5"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Write your message here..."
                  aria-invalid={Boolean(errors.message)}
                  className={`w-full px-4 py-2.5 rounded-xl bg-[#0C0C10] border text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:ring-2 focus:ring-purple-500/60 transition-colors resize-y ${
                    errors.message ? 'border-rose-500/70' : 'border-white/10 focus:border-purple-500/50'
                  }`}
                />
                {errors.message && (
                  <p className="mt-1.5 text-xs text-rose-400">{errors.message}</p>
                )}
              </div>

              <motion.button
                type="submit"
                disabled={submitState === 'submitting'}
                whileHover={submitState === 'submitting' ? undefined : { y: -2, scale: 1.02 }}
                whileTap={submitState === 'submitting' ? undefined : { scale: 0.98 }}
                className="btn-gradient inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold text-white shadow-lg shadow-purple-950/30 hover:shadow-purple-700/40 transition-shadow duration-200 disabled:opacity-60 disabled:cursor-not-allowed focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-400"
              >
                <Send className="w-4 h-4" aria-hidden="true" />
                <span>
                  {submitState === 'submitting' ? 'Sending...' : 'Send Message'}
                </span>
              </motion.button>

              {submitState === 'not-configured' && (
                <div
                  role="status"
                  className="mt-4 p-4 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-100 text-xs sm:text-sm space-y-2.5"
                >
                  <div className="flex items-start gap-2.5">
                    <AlertCircle className="w-4 h-4 text-amber-300 shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <p className="font-semibold text-amber-200">
                        Form Backend Not Connected Yet
                      </p>
                      <p className="mt-1 text-amber-100/90 leading-relaxed">
                        {statusMessage}
                      </p>
                    </div>
                  </div>
                  <a
                    href={buildMailtoHref()}
                    className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-amber-500/20 hover:bg-amber-500/30 border border-amber-400/30 text-amber-100 font-medium text-xs transition-colors"
                  >
                    <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Open Draft in Email App</span>
                  </a>
                </div>
              )}

              {submitState === 'sent' && (
                <div
                  role="status"
                  className="mt-4 p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-200 text-sm flex items-center gap-2.5"
                >
                  <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{statusMessage}</span>
                </div>
              )}

              {submitState === 'error' && (
                <div
                  role="alert"
                  className="mt-4 p-4 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-200 text-sm flex items-center gap-2.5"
                >
                  <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{statusMessage}</span>
                </div>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
