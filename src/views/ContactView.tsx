import { useState } from 'react';
import {
  MessageSquare,
  Send,
  CheckCircle2,
  ShieldCheck,
  Mail,
  Copy,
  Check,
  AlertCircle,
  ExternalLink,
} from 'lucide-react';

interface FieldErrors {
  name?: string;
  email?: string;
  message?: string;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

async function copyText(text: string): Promise<boolean> {
  try {
    if (
      typeof navigator !== 'undefined' &&
      navigator.clipboard &&
      typeof navigator.clipboard.writeText === 'function'
    ) {
      await navigator.clipboard.writeText(text);
      return true;
    }
    if (typeof document !== 'undefined') {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      const ok = document.execCommand('copy');
      document.body.removeChild(textarea);
      return ok;
    }
  } catch {
    return false;
  }
  return false;
}

export function ContactView() {
  const [draftReady, setDraftReady] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedMessage, setCopiedMessage] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('General Inquiry');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FieldErrors>({});

  const contactEmail = 'azizme12345@gmail.com';

  const trimmedName = name.trim();
  const trimmedEmail = email.trim();
  const trimmedMessage = message.trim();

  const mailtoSubject = `[Fontora Contact] ${subject}${trimmedName ? ` - from ${trimmedName}` : ''}`;
  const fullMessageBody = `Name: ${trimmedName}\nEmail: ${trimmedEmail}\nSubject: ${subject}\n\nMessage:\n${trimmedMessage}`;
  const mailtoLink = `mailto:${contactEmail}?subject=${encodeURIComponent(mailtoSubject)}&body=${encodeURIComponent(fullMessageBody)}`;
  const gmailComposeLink = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(contactEmail)}&su=${encodeURIComponent(mailtoSubject)}&body=${encodeURIComponent(fullMessageBody)}`;

  const handleCopyEmail = async () => {
    if (await copyText(contactEmail)) {
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    }
  };

  const handleCopyDraft = async () => {
    if (await copyText(`To: ${contactEmail}\nSubject: ${mailtoSubject}\n\n${fullMessageBody}`)) {
      setCopiedMessage(true);
      setTimeout(() => setCopiedMessage(false), 2200);
    }
  };

  const validate = (): FieldErrors => {
    const next: FieldErrors = {};
    if (trimmedName.length < 2) {
      next.name = 'Please enter your name (at least 2 characters).';
    }
    if (!EMAIL_RE.test(trimmedEmail)) {
      next.email = 'Please enter a valid email address (for example, name@example.com).';
    }
    if (trimmedMessage.length < 10) {
      next.message = 'Please write at least 10 characters describing your inquiry.';
    }
    return next;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      setDraftReady(false);
      return;
    }

    setDraftReady(true);
    window.location.href = mailtoLink;
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      {/* Header */}
      <div className="text-center space-y-3 border-b border-slate-200 dark:border-[#27272A] pb-8">
        <span className="text-xs font-semibold uppercase tracking-wider text-[#4F46E5] dark:text-[#818CF8]">
          Get in Touch
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-[#18181B] dark:text-white tracking-tight">
          Contact Us &amp; Support
        </h1>
        <p className="text-slate-600 dark:text-zinc-300 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
          Have feedback, a font submission, a privacy question, or a licensing inquiry? Reach out directly via email or prepare a pre-filled message below.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Info Column */}
        <div className="space-y-6 md:col-span-1">
          <div className="fontora-card p-6 space-y-4">
            <div className="w-10 h-10 rounded-lg bg-[#FAFAFA] dark:bg-[#18181B] text-[#4F46E5] dark:text-[#818CF8] border border-slate-200 dark:border-[#27272A] flex items-center justify-center">
              <MessageSquare className="w-5 h-5" />
            </div>
            <h2 className="font-bold text-[#18181B] dark:text-white text-lg">Inquiry Types</h2>
            <p className="text-xs text-slate-600 dark:text-zinc-400 leading-relaxed">
              We welcome inquiries from typography designers, creators, and publishers for:
            </p>
            <ul className="text-xs space-y-2.5 text-slate-600 dark:text-zinc-300">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#4F46E5] dark:text-[#818CF8] shrink-0" />
                <span>Font Submissions &amp; Updates</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#4F46E5] dark:text-[#818CF8] shrink-0" />
                <span>Designer Attribution Queries</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#4F46E5] dark:text-[#818CF8] shrink-0" />
                <span>DMCA &amp; Copyright Notices</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#4F46E5] dark:text-[#818CF8] shrink-0" />
                <span>Privacy &amp; Technical Feedback</span>
              </li>
            </ul>
          </div>

          <div className="fontora-card p-6 space-y-3">
            <div className="flex items-center gap-2 text-[#18181B] dark:text-white font-bold text-sm">
              <Mail className="w-4 h-4 text-[#4F46E5] dark:text-[#818CF8]" />
              <span>Direct Support Email</span>
            </div>
            <a
              href={`mailto:${contactEmail}`}
              className="text-xs font-mono text-[#4F46E5] dark:text-[#818CF8] hover:underline break-all block"
            >
              {contactEmail}
            </a>
            <button
              type="button"
              onClick={handleCopyEmail}
              className="w-full py-2 px-3 bg-[#FAFAFA] hover:bg-slate-100 dark:bg-[#18181B] dark:hover:bg-zinc-800 text-[#18181B] dark:text-zinc-200 border border-slate-200 dark:border-[#27272A] rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
            >
              {copiedEmail ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copiedEmail ? 'Email Copied' : 'Copy Email'}</span>
            </button>
          </div>

          <div className="fontora-card p-6 space-y-3">
            <div className="flex items-center gap-2 text-[#18181B] dark:text-white font-bold text-sm">
              <ShieldCheck className="w-4 h-4 text-[#4F46E5] dark:text-[#818CF8]" />
              <span>Response Commitment</span>
            </div>
            <p className="text-xs text-slate-600 dark:text-zinc-400 leading-relaxed">
              We prioritize copyright, licensing, and privacy inquiries and aim to respond within 2 business days.
            </p>
          </div>
        </div>

        {/* Contact Form Column */}
        <div className="fontora-card p-8 md:col-span-2 space-y-6">
          <div className="space-y-1.5 border-b border-slate-100 dark:border-[#27272A] pb-4">
            <div className="flex items-center gap-2 text-[#18181B] dark:text-white font-bold text-lg">
              <Send className="w-5 h-5 text-[#4F46E5] dark:text-[#818CF8]" />
              <h2>Prepare an Email Message</h2>
            </div>
            <p className="text-xs text-slate-500 dark:text-zinc-400">
              Fontora runs as a static web app without a server mail endpoint. Submitting below prepares a pre-filled draft for your email app, Gmail webmail, or one-click clipboard copy — nothing is sent automatically until you press Send.
            </p>
          </div>

          {draftReady && (
            <div
              role="status"
              className="p-5 bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-200 dark:border-indigo-800/70 rounded-lg text-indigo-950 dark:text-indigo-100 space-y-3"
            >
              <div className="flex items-start gap-2.5">
                <Mail className="w-5 h-5 text-[#4F46E5] dark:text-[#818CF8] shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <h3 className="font-bold text-sm">Draft Ready — Not Sent Yet</h3>
                  <p className="text-xs text-indigo-900/80 dark:text-indigo-200/85 leading-relaxed">
                    Please press Send inside your email app to deliver this message. If no email app opened, copy the formatted message below and email{' '}
                    <strong className="font-mono">{contactEmail}</strong> directly.
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                <a
                  href={mailtoLink}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#4F46E5] hover:bg-[#4338CA] text-white text-xs font-semibold transition-colors"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>Open Email App</span>
                </a>
                <a
                  href={gmailComposeLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white dark:bg-[#18181B] border border-indigo-200 dark:border-indigo-800 text-xs font-semibold text-indigo-900 dark:text-indigo-200 hover:bg-indigo-100/60 dark:hover:bg-zinc-800 transition-colors"
                >
                  <Mail className="w-3.5 h-3.5" />
                  <span>Compose in Gmail</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyDraft}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white dark:bg-[#18181B] border border-indigo-200 dark:border-indigo-800 text-xs font-semibold text-indigo-900 dark:text-indigo-200 hover:bg-indigo-100/60 dark:hover:bg-zinc-800 transition-colors cursor-pointer"
                >
                  {copiedMessage ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedMessage ? 'Message Copied' : 'Copy Full Message'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setDraftReady(false)}
                  className="text-xs font-semibold text-indigo-700 dark:text-indigo-300 underline hover:opacity-80 cursor-pointer ml-auto"
                >
                  Edit Message
                </button>
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="contact-name" className="text-xs font-semibold text-[#18181B] dark:text-zinc-200 block mb-1.5">
                  Your Name *
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={name}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'contact-name-error' : undefined}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                  }}
                  placeholder="e.g. Ali Khan"
                  className={`w-full bg-[#FAFAFA] dark:bg-[#09090B] border rounded-lg px-4 py-2.5 text-sm text-[#18181B] dark:text-zinc-100 placeholder:text-slate-400 dark:placeholder:text-zinc-500 focus:outline-hidden focus:ring-2 ${
                    errors.name
                      ? 'border-rose-500 focus:ring-rose-500'
                      : 'border-slate-200 dark:border-[#27272A] focus:ring-[#4F46E5]'
                  }`}
                />
                {errors.name && (
                  <p id="contact-name-error" role="alert" className="mt-1.5 text-xs text-rose-600 dark:text-rose-400 flex items-center gap-1">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                    <span>{errors.name}</span>
                  </p>
                )}
              </div>
              <div>
                <label htmlFor="contact-email" className="text-xs font-semibold text-[#18181B] dark:text-zinc-200 block mb-1.5">
                  Your Email Address *
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={email}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'contact-email-error' : undefined}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                  }}
                  placeholder="name@example.com"
                  className={`w-full bg-[#FAFAFA] dark:bg-[#09090B] border rounded-lg px-4 py-2.5 text-sm text-[#18181B] dark:text-zinc-100 placeholder:text-slate-400 dark:placeholder:text-zinc-500 focus:outline-hidden focus:ring-2 ${
                    errors.email
                      ? 'border-rose-500 focus:ring-rose-500'
                      : 'border-slate-200 dark:border-[#27272A] focus:ring-[#4F46E5]'
                  }`}
                />
                {errors.email && (
                  <p id="contact-email-error" role="alert" className="mt-1.5 text-xs text-rose-600 dark:text-rose-400 flex items-center gap-1">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                    <span>{errors.email}</span>
                  </p>
                )}
              </div>
            </div>

            <div>
              <label htmlFor="contact-subject" className="text-xs font-semibold text-[#18181B] dark:text-zinc-200 block mb-1.5">
                Subject / Topic *
              </label>
              <select
                id="contact-subject"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="w-full bg-[#FAFAFA] dark:bg-[#09090B] border border-slate-200 dark:border-[#27272A] rounded-lg px-4 py-2.5 text-sm text-[#18181B] dark:text-zinc-100 focus:outline-hidden focus:ring-2 focus:ring-[#4F46E5]"
              >
                <option value="General Inquiry">General Typography Inquiry</option>
                <option value="Font Submission">New Font Submission</option>
                <option value="Designer Attribution">Designer Attribution Update</option>
                <option value="Copyright/DMCA">Copyright or DMCA Request</option>
                <option value="Privacy Inquiry">Privacy &amp; Data Inquiry</option>
                <option value="Bug Report">Technical Bug Report</option>
              </select>
            </div>

            <div>
              <label htmlFor="contact-message" className="text-xs font-semibold text-[#18181B] dark:text-zinc-200 block mb-1.5">
                Message Details *
              </label>
              <textarea
                id="contact-message"
                required
                rows={4}
                value={message}
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? 'contact-message-error' : undefined}
                onChange={(e) => {
                  setMessage(e.target.value);
                  if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                }}
                placeholder="Describe your inquiry, requested font name, or question in detail..."
                className={`w-full bg-[#FAFAFA] dark:bg-[#09090B] border rounded-lg p-4 text-sm text-[#18181B] dark:text-zinc-100 placeholder:text-slate-400 dark:placeholder:text-zinc-500 focus:outline-hidden focus:ring-2 resize-none ${
                  errors.message
                    ? 'border-rose-500 focus:ring-rose-500'
                    : 'border-slate-200 dark:border-[#27272A] focus:ring-[#4F46E5]'
                }`}
              />
              {errors.message && (
                <p id="contact-message-error" role="alert" className="mt-1.5 text-xs text-rose-600 dark:text-rose-400 flex items-center gap-1">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                  <span>{errors.message}</span>
                </p>
              )}
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-[#4F46E5] hover:bg-[#4338CA] text-white rounded-lg text-sm font-semibold shadow-xs transition-colors flex items-center justify-center gap-2 cursor-pointer"
            >
              <Send className="w-4 h-4" />
              <span>Open Draft in Email App</span>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
