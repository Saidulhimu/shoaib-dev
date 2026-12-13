import { FormEvent, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import {
  EASE_OUT_EXPO,
  SectionHeading,
  SectionReveal,
  cardItemVariants,
  staggerContainerVariants,
} from './MotionPrimitives';

interface ContactProps {
  onCopyEmail: () => void;
  emailCopied: boolean;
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

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function Contact({ onCopyEmail, emailCopied }: ContactProps) {
  const { personal } = PORTFOLIO_DATA;
  const [formData, setFormData] = useState<FormState>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!formData.name.trim()) {
      nextErrors.name = 'Please enter your name.';
    }
    if (!formData.email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!EMAIL_REGEX.test(formData.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!formData.subject.trim()) {
      nextErrors.subject = 'Please add a short subject.';
    }
    if (formData.message.trim().length < 10) {
      nextErrors.message = 'Message should be at least 10 characters.';
    }
    return nextErrors;
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      setSubmitted(true);
    }
  };

  const handleReset = () => {
    setFormData({ name: '', email: '', subject: '', message: '' });
    setErrors({});
    setSubmitted(false);
  };

  const mailtoDirectHref = `mailto:${personal.email}?subject=${encodeURIComponent(
    formData.subject || 'Frontend Developer Inquiry'
  )}&body=${encodeURIComponent(
    `Hi Shoaib,\n\n${formData.message}\n\nBest,\n${formData.name} (${formData.email})`
  )}`;

  return (
    <section id="contact" className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Get in Touch"
          title="Let's build something reliable"
          description="Available for Frontend Developer roles, internships, and collaborative web engineering projects."
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left: Direct Contact Cards */}
          <motion.div
            variants={staggerContainerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            className="space-y-3.5 lg:col-span-5"
          >
            {/* Address Card */}
            <motion.div
              variants={cardItemVariants}
              className="flex items-start gap-3.5 rounded-2xl border border-slate-200/90 bg-white/95 p-4 shadow-card dark:border-slate-800 dark:bg-slate-900/80 dark:shadow-dark-card"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-sky-200 bg-sky-50 text-sky-600 dark:border-sky-500/30 dark:bg-sky-500/15 dark:text-sky-400">
                <MapPin className="h-5 w-5" />
              </div>
              <div>
                <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                  Address
                </p>
                <p className="mt-0.5 text-sm font-semibold text-slate-900 dark:text-slate-100">
                  {personal.location}
                </p>
              </div>
            </motion.div>

            {/* Email Card */}
            <motion.div
              variants={cardItemVariants}
              className="flex items-center justify-between gap-3 rounded-2xl border border-slate-200/90 bg-white/95 p-4 shadow-card dark:border-slate-800 dark:bg-slate-900/80 dark:shadow-dark-card"
            >
              <div className="flex min-w-0 items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-sky-200 bg-sky-50 text-sky-600 dark:border-sky-500/30 dark:bg-sky-500/15 dark:text-sky-400">
                  <Mail className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                    Email
                  </p>
                  <a
                    href={personal.emailHref}
                    className="mt-0.5 block truncate text-sm font-semibold text-slate-900 transition-colors hover:text-sky-600 dark:text-slate-100 dark:hover:text-sky-400"
                  >
                    {personal.email}
                  </a>
                </div>
              </div>

              <button
                type="button"
                onClick={onCopyEmail}
                aria-label="Copy email address"
                className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 font-mono text-xs font-semibold text-slate-700 transition-colors hover:border-sky-300 hover:text-sky-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:border-sky-500/40 dark:hover:text-sky-400"
              >
                {emailCopied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-500" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </motion.div>

            {/* Phone Card */}
            <motion.a
              variants={cardItemVariants}
              href={personal.phoneHref}
              className="flex items-start gap-3.5 rounded-2xl border border-slate-200/90 bg-white/95 p-4 shadow-card transition-all hover:border-sky-300/80 hover:shadow-card-hover dark:border-slate-800 dark:bg-slate-900/80 dark:shadow-dark-card dark:hover:border-sky-500/40"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-sky-200 bg-sky-50 text-sky-600 dark:border-sky-500/30 dark:bg-sky-500/15 dark:text-sky-400">
                <Phone className="h-5 w-5" />
              </div>
              <div>
                <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                  Phone
                </p>
                <p className="mt-0.5 text-sm font-semibold text-slate-900 dark:text-slate-100">
                  {personal.phone}
                </p>
              </div>
            </motion.a>

            {/* Social Cards: LinkedIn & GitHub */}
            <motion.div
              variants={cardItemVariants}
              className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2"
            >
              <a
                href={personal.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between rounded-2xl border border-slate-200/90 bg-white/95 p-4 shadow-card transition-all hover:border-sky-300/80 hover:shadow-card-hover dark:border-slate-800 dark:bg-slate-900/80 dark:shadow-dark-card dark:hover:border-sky-500/40"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-sky-200 bg-sky-50 text-sky-600 dark:border-sky-500/30 dark:bg-sky-500/15 dark:text-sky-400">
                    <Linkedin className="h-4.5 w-4.5" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-900 dark:text-slate-100">
                      LinkedIn
                    </p>
                    <p className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                      /in/shoaib-al-dev
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-slate-400 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-sky-500" />
              </a>

              <a
                href={personal.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between rounded-2xl border border-slate-200/90 bg-white/95 p-4 shadow-card transition-all hover:border-sky-300/80 hover:shadow-card-hover dark:border-slate-800 dark:bg-slate-900/80 dark:shadow-dark-card dark:hover:border-sky-500/40"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-sky-200 bg-sky-50 text-sky-600 dark:border-sky-500/30 dark:bg-sky-500/15 dark:text-sky-400">
                    <Github className="h-4.5 w-4.5" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-900 dark:text-slate-100">
                      GitHub
                    </p>
                    <p className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                      /Shoaib-al
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-slate-400 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-sky-500" />
              </a>
            </motion.div>
          </motion.div>

          {/* Right: Validated Contact Form */}
          <SectionReveal className="lg:col-span-7">
            <div className="relative overflow-hidden rounded-2xl border border-slate-200/90 bg-white/95 p-6 shadow-card dark:border-slate-800 dark:bg-slate-900/80 dark:shadow-dark-card sm:p-8">
              <div
                aria-hidden="true"
                className="absolute left-0 right-0 top-0 h-[3px] bg-gradient-to-r from-sky-500 via-cyan-400 to-indigo-500"
              />

              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.97 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.97 }}
                    transition={{ duration: 0.25, ease: EASE_OUT_EXPO }}
                    className="flex flex-col items-center py-8 text-center"
                  >
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-emerald-200 bg-emerald-50 text-emerald-600 dark:border-emerald-500/30 dark:bg-emerald-500/15 dark:text-emerald-400">
                      <CheckCircle2 className="h-7 w-7" />
                    </div>
                    <h3 className="mt-4 text-lg font-bold text-slate-900 dark:text-slate-50">
                      Message Ready & Confirmed
                    </h3>
                    <p className="mt-2 max-w-md text-sm text-slate-600 dark:text-slate-300">
                      Thank you,{' '}
                      <span className="font-semibold text-slate-900 dark:text-white">
                        {formData.name}
                      </span>
                      . Your message has been validated. You can open your email
                      client directly with this message prefilled, or write another
                      note.
                    </p>
                    <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                      <a
                        href={mailtoDirectHref}
                        className="inline-flex items-center gap-2 rounded-xl bg-sky-500 px-4 py-2.5 text-sm font-semibold text-white shadow-sky-btn transition-all hover:bg-sky-600"
                      >
                        <Mail className="h-4 w-4" />
                        <span>Send via Email App</span>
                      </a>
                      <button
                        type="button"
                        onClick={handleReset}
                        className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:border-sky-300 hover:text-sky-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                      >
                        Write Another Message
                      </button>
                    </div>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                    noValidate
                    className="space-y-4"
                  >
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="mb-1.5 block font-mono text-xs font-semibold text-slate-700 dark:text-slate-300"
                        >
                          Name
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          value={formData.name}
                          onChange={(e) => {
                            setFormData({ ...formData, name: e.target.value });
                            if (errors.name) setErrors({ ...errors, name: undefined });
                          }}
                          placeholder="Your name"
                          className={`w-full rounded-xl border bg-slate-50/80 px-3.5 py-2.5 text-sm text-slate-900 outline-none transition-colors placeholder:text-slate-400 focus:bg-white focus:ring-2 dark:bg-slate-950/70 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:bg-slate-950 ${
                            errors.name
                              ? 'border-red-400 focus:ring-red-400/30'
                              : 'border-slate-200 focus:border-sky-500 focus:ring-sky-500/20 dark:border-slate-800 dark:focus:border-sky-400'
                          }`}
                        />
                        {errors.name && (
                          <p className="mt-1.5 flex items-center gap-1 text-xs text-red-500">
                            <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                            <span>{errors.name}</span>
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="contact-email"
                          className="mb-1.5 block font-mono text-xs font-semibold text-slate-700 dark:text-slate-300"
                        >
                          Email
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          value={formData.email}
                          onChange={(e) => {
                            setFormData({ ...formData, email: e.target.value });
                            if (errors.email) setErrors({ ...errors, email: undefined });
                          }}
                          placeholder="you@example.com"
                          className={`w-full rounded-xl border bg-slate-50/80 px-3.5 py-2.5 text-sm text-slate-900 outline-none transition-colors placeholder:text-slate-400 focus:bg-white focus:ring-2 dark:bg-slate-950/70 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:bg-slate-950 ${
                            errors.email
                              ? 'border-red-400 focus:ring-red-400/30'
                              : 'border-slate-200 focus:border-sky-500 focus:ring-sky-500/20 dark:border-slate-800 dark:focus:border-sky-400'
                          }`}
                        />
                        {errors.email && (
                          <p className="mt-1.5 flex items-center gap-1 text-xs text-red-500">
                            <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                            <span>{errors.email}</span>
                          </p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-subject"
                        className="mb-1.5 block font-mono text-xs font-semibold text-slate-700 dark:text-slate-300"
                      >
                        Subject
                      </label>
                      <input
                        id="contact-subject"
                        type="text"
                        value={formData.subject}
                        onChange={(e) => {
                          setFormData({ ...formData, subject: e.target.value });
                          if (errors.subject) setErrors({ ...errors, subject: undefined });
                        }}
                        placeholder="Frontend role, internship, or project collaboration"
                        className={`w-full rounded-xl border bg-slate-50/80 px-3.5 py-2.5 text-sm text-slate-900 outline-none transition-colors placeholder:text-slate-400 focus:bg-white focus:ring-2 dark:bg-slate-950/70 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:bg-slate-950 ${
                          errors.subject
                            ? 'border-red-400 focus:ring-red-400/30'
                            : 'border-slate-200 focus:border-sky-500 focus:ring-sky-500/20 dark:border-slate-800 dark:focus:border-sky-400'
                        }`}
                      />
                      {errors.subject && (
                        <p className="mt-1.5 flex items-center gap-1 text-xs text-red-500">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                          <span>{errors.subject}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="mb-1.5 block font-mono text-xs font-semibold text-slate-700 dark:text-slate-300"
                      >
                        Message
                      </label>
                      <textarea
                        id="contact-message"
                        rows={4}
                        value={formData.message}
                        onChange={(e) => {
                          setFormData({ ...formData, message: e.target.value });
                          if (errors.message) setErrors({ ...errors, message: undefined });
                        }}
                        placeholder="Write your message..."
                        className={`w-full resize-y rounded-xl border bg-slate-50/80 px-3.5 py-2.5 text-sm text-slate-900 outline-none transition-colors placeholder:text-slate-400 focus:bg-white focus:ring-2 dark:bg-slate-950/70 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:bg-slate-950 ${
                          errors.message
                            ? 'border-red-400 focus:ring-red-400/30'
                            : 'border-slate-200 focus:border-sky-500 focus:ring-sky-500/20 dark:border-slate-800 dark:focus:border-sky-400'
                        }`}
                      />
                      {errors.message && (
                        <p className="mt-1.5 flex items-center gap-1 text-xs text-red-500">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                          <span>{errors.message}</span>
                        </p>
                      )}
                    </div>

                    <button
                      type="submit"
                      className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-sky-500 px-5 py-3 text-sm font-semibold text-white shadow-sky-btn transition-all hover:-translate-y-0.5 hover:bg-sky-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-slate-900 sm:w-auto"
                    >
                      <Send className="h-4 w-4" />
                      <span>Send Message</span>
                    </button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </SectionReveal>
        </div>
      </div>
    </section>
  );
}
