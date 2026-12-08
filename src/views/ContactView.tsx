import { useState } from 'react';
import { MessageSquare, Send, CheckCircle2, ShieldCheck, Mail, Copy, Check } from 'lucide-react';

export function ContactView() {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('General Inquiry');
  const [message, setMessage] = useState('');

  const contactEmail = 'azizme12345@gmail.com';

  const handleCopyEmail = async () => {
    try {
      if (
        typeof navigator !== 'undefined' &&
        navigator.clipboard &&
        typeof navigator.clipboard.writeText === 'function'
      ) {
        await navigator.clipboard.writeText(contactEmail);
      } else if (typeof document !== 'undefined') {
        const textarea = document.createElement('textarea');
        textarea.value = contactEmail;
        textarea.setAttribute('readonly', '');
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
      }
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Ignore clipboard failures on restricted contexts
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
    const mailtoLink = `mailto:${contactEmail}?subject=${encodeURIComponent(
      `[Fontora Contact] ${subject} - from ${name}`
    )}&body=${encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
    )}`;
    window.location.href = mailtoLink;
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      {/* Header */}
      <div className="text-center space-y-3 border-b border-slate-200 dark:border-[#1B3552] pb-8">
        <span className="text-xs font-semibold uppercase tracking-wider text-[#0070F3] dark:text-[#60A5FA]">
          Get in Touch
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0A2540] dark:text-white tracking-tight">
          Contact Us &amp; Support
        </h1>
        <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
          Have feedback, a font submission, a privacy question, or a licensing inquiry? Reach out to the Fontora team directly.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Info Column */}
        <div className="space-y-6 md:col-span-1">
          <div className="fontora-card p-6 space-y-4">
            <div className="w-10 h-10 rounded-lg bg-[#F7F9FC] dark:bg-[#08192B] text-[#0070F3] dark:text-[#60A5FA] border border-slate-200 dark:border-[#1B3552] flex items-center justify-center">
              <MessageSquare className="w-5 h-5" />
            </div>
            <h2 className="font-bold text-[#0A2540] dark:text-white text-lg">Inquiry Types</h2>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              We welcome inquiries from typography designers, creators, and publishers for:
            </p>
            <ul className="text-xs space-y-2.5 text-slate-600 dark:text-slate-300">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#0070F3] dark:text-[#60A5FA] shrink-0" />
                <span>Font Submissions &amp; Updates</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#0070F3] dark:text-[#60A5FA] shrink-0" />
                <span>Designer Attribution Queries</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#0070F3] dark:text-[#60A5FA] shrink-0" />
                <span>DMCA &amp; Copyright Notices</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#0070F3] dark:text-[#60A5FA] shrink-0" />
                <span>Privacy &amp; Technical Feedback</span>
              </li>
            </ul>
          </div>

          <div className="fontora-card p-6 space-y-3">
            <div className="flex items-center gap-2 text-[#0A2540] dark:text-white font-bold text-sm">
              <Mail className="w-4 h-4 text-[#0070F3] dark:text-[#60A5FA]" />
              <span>Direct Support Email</span>
            </div>
            <p className="text-xs font-mono text-slate-700 dark:text-slate-200 break-all">
              {contactEmail}
            </p>
            <button
              type="button"
              onClick={handleCopyEmail}
              className="w-full py-2 px-3 bg-[#F7F9FC] hover:bg-slate-100 dark:bg-[#08192B] dark:hover:bg-[#102A45] text-[#0A2540] dark:text-slate-200 border border-slate-200 dark:border-[#1B3552] rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
            >
              {copiedEmail ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copiedEmail ? 'Email Copied' : 'Copy Email'}</span>
            </button>
          </div>

          <div className="fontora-card p-6 space-y-3">
            <div className="flex items-center gap-2 text-[#0A2540] dark:text-white font-bold text-sm">
              <ShieldCheck className="w-4 h-4 text-[#0070F3] dark:text-[#60A5FA]" />
              <span>Response Commitment</span>
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              We prioritize copyright, licensing, and privacy verification inquiries and aim to respond to all legitimate requests within 2 business days.
            </p>
          </div>
        </div>

        {/* Contact Form Column */}
        <div className="fontora-card p-8 md:col-span-2 space-y-6">
          <div className="flex items-center gap-2 text-[#0A2540] dark:text-white font-bold text-lg border-b border-slate-100 dark:border-[#1B3552] pb-4">
            <Send className="w-5 h-5 text-[#0070F3] dark:text-[#60A5FA]" />
            <h2>Send a Direct Message</h2>
          </div>

          {formSubmitted ? (
            <div className="p-6 bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 rounded-lg text-emerald-800 dark:text-emerald-200 space-y-3 text-center">
              <CheckCircle2 className="w-8 h-8 text-emerald-600 dark:text-emerald-400 mx-auto" />
              <h3 className="font-bold text-base">Inquiry Prepared!</h3>
              <p className="text-xs text-emerald-700 dark:text-emerald-300 leading-relaxed">
                Your email client has been prepared. If your mail client did not open automatically, please send your email directly to <strong className="font-mono">{contactEmail}</strong>.
              </p>
              <button
                type="button"
                onClick={() => setFormSubmitted(false)}
                className="mt-2 text-xs font-semibold text-emerald-800 dark:text-emerald-300 underline hover:text-emerald-900 dark:hover:text-emerald-100 cursor-pointer"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="contact-name" className="text-xs font-semibold text-[#0A2540] dark:text-slate-200 block mb-1.5">
                    Your Name *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Ali Khan"
                    className="w-full bg-[#F7F9FC] dark:bg-[#061322] border border-slate-200 dark:border-[#1B3552] rounded-lg px-4 py-2.5 text-sm text-[#0A2540] dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-hidden focus:ring-2 focus:ring-[#0070F3]"
                  />
                </div>
                <div>
                  <label htmlFor="contact-email" className="text-xs font-semibold text-[#0A2540] dark:text-slate-200 block mb-1.5">
                    Your Email Address *
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@example.com"
                    className="w-full bg-[#F7F9FC] dark:bg-[#061322] border border-slate-200 dark:border-[#1B3552] rounded-lg px-4 py-2.5 text-sm text-[#0A2540] dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-hidden focus:ring-2 focus:ring-[#0070F3]"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="contact-subject" className="text-xs font-semibold text-[#0A2540] dark:text-slate-200 block mb-1.5">
                  Subject / Topic *
                </label>
                <select
                  id="contact-subject"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="w-full bg-[#F7F9FC] dark:bg-[#061322] border border-slate-200 dark:border-[#1B3552] rounded-lg px-4 py-2.5 text-sm text-[#0A2540] dark:text-slate-100 focus:outline-hidden focus:ring-2 focus:ring-[#0070F3]"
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
                <label htmlFor="contact-message" className="text-xs font-semibold text-[#0A2540] dark:text-slate-200 block mb-1.5">
                  Message Details *
                </label>
                <textarea
                  id="contact-message"
                  required
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Describe your inquiry, requested font name, or question in detail..."
                  className="w-full bg-[#F7F9FC] dark:bg-[#061322] border border-slate-200 dark:border-[#1B3552] rounded-lg p-4 text-sm text-[#0A2540] dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-hidden focus:ring-2 focus:ring-[#0070F3] resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-[#0070F3] hover:bg-[#005CC8] text-white rounded-lg text-sm font-semibold shadow-xs transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span>Submit Inquiry</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
