import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Loader2, Mail, MapPin } from 'lucide-react';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { SEO } from '../components/SEO';
import { USIntakeCTA } from '../components/us/USIntakeCTA';
import {
  BUSINESS_EMAIL,
  FOUNDER_EMAIL,
  CONTACT_SERVICE_OPTIONS,
  BUDGET_OPTIONS,
  TIMELINE_OPTIONS,
} from '../data/blueprintData';

export function Contact() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const [form, setForm] = useState({
    fullName: '',
    email: '',
    company: '',
    website: '',
    role: '',
    serviceNeed: CONTACT_SERVICE_OPTIONS[1],
    budget: BUDGET_OPTIONS[1],
    timeline: TIMELINE_OPTIONS[1],
    requirements: '',
  });

  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.fullName.trim() || !form.email.trim() || !form.company.trim() || !form.requirements.trim()) {
      setError('Please complete your full name, business email, company name, and project requirements.');
      return;
    }

    setError('');
    setSubmitting(true);

    try {
      try {
        await addDoc(collection(db, 'leads'), {
          name: form.fullName.trim().substring(0, 120),
          email: form.email.trim().toLowerCase(),
          company: form.company.trim().substring(0, 120),
          source: 'Contact Inquiry Form',
          createdAt: serverTimestamp(),
          inquiry: {
            website: form.website.trim(),
            role: form.role.trim(),
            serviceNeed: form.serviceNeed,
            budget: form.budget,
            timeline: form.timeline,
            requirements: form.requirements.trim(),
          },
        });
      } catch (fsErr) {
        console.warn('[Contact] Non-blocking Firestore save notice:', fsErr);
      }

      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: form.fullName.trim(),
          email: form.email.trim(),
          company: form.company.trim(),
          website: form.website.trim(),
          role: form.role.trim(),
          serviceNeed: form.serviceNeed,
          budget: form.budget,
          timeline: form.timeline,
          requirements: form.requirements.trim(),
        }),
      });

      if (!res.ok) {
        const errBody = await res.json().catch(() => ({}));
        throw new Error(errBody.error || 'Unable to submit your inquiry right now. Please try again.');
      }

      setSubmitted(true);
    } catch (err: any) {
      console.error('[Contact Submit Error]:', err);
      setError(err?.message || 'Unable to submit your inquiry right now.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0D0F12] text-[#F2F4F3] font-sans selection:bg-[#6EC1A5] selection:text-[#0B0E0D]">
      <SEO
        title="Contact AIML Partner | Start Your AI & Technology Project"
        description="Tell AIML Partner about your business challenge, AI automation needs, website project or product idea."
        url="https://aimlpartner.com/contact"
      />

      {/* Hero */}
      <section className="pt-28 pb-12 lg:pt-36 lg:pb-14 px-6 sm:px-10 lg:px-16 bg-[#0D0F12]">
        <div className="max-w-[820px] mx-auto text-center">
          <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#6EC1A5] mb-5">
            Contact
          </p>
          <h1 className="text-[2.4rem] sm:text-[3.5rem] lg:text-[4.25rem] font-medium tracking-[-0.03em] leading-[1.06] text-[#F2F4F3] text-balance mb-6">
            Tell us what you want to improve, automate or build.
          </h1>
          <p className="text-base sm:text-lg lg:text-[1.175rem] text-[#9BA3A0] max-w-[620px] mx-auto leading-[1.6] text-balance">
            You don’t need a complete technical specification to start a conversation. Tell us about your business, the problem you are trying to solve and what success would look like. We’ll help identify the right next step.
          </p>
        </div>
      </section>

      {/* Project Inquiry Form + Direct Details */}
      <section className="pb-24 lg:pb-28 px-6 sm:px-10 lg:px-16 bg-[#0D0F12]">
        <div className="max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Form (8 cols) */}
          <div className="lg:col-span-8 rounded-2xl bg-[#13161B] border border-white/[0.08] p-7 sm:p-10">
            {submitted ? (
              <div className="py-10 text-center flex flex-col items-center space-y-5">
                <div className="w-14 h-14 rounded-full bg-[#6EC1A5]/15 border border-[#6EC1A5]/30 text-[#6EC1A5] flex items-center justify-center">
                  <CheckCircle2 size={28} />
                </div>
                <h2 className="text-2xl sm:text-3xl font-medium text-[#F2F4F3]">
                  Inquiry received.
                </h2>
                <p className="text-sm sm:text-base text-[#9BA3A0] max-w-md leading-relaxed">
                  Thank you, <span className="text-[#F2F4F3]">{form.fullName}</span>. We sent a confirmation to{' '}
                  <span className="text-[#F2F4F3]">{form.email}</span> and will reply within one business day with practical next steps.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setForm({
                      fullName: '',
                      email: '',
                      company: '',
                      website: '',
                      role: '',
                      serviceNeed: CONTACT_SERVICE_OPTIONS[1],
                      budget: BUDGET_OPTIONS[1],
                      timeline: TIMELINE_OPTIONS[1],
                      requirements: '',
                    });
                  }}
                  className="text-sm text-[#6EC1A5] hover:underline cursor-pointer"
                >
                  Submit another inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                {error && (
                  <p className="text-rose-300 text-xs sm:text-sm bg-rose-950/40 border border-rose-500/30 rounded-xl px-4 py-3">
                    {error}
                  </p>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-[#9BA3A0] mb-1.5">
                      Full name *
                    </label>
                    <input
                      type="text"
                      required
                      value={form.fullName}
                      onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                      placeholder="Jane Smith"
                      className="w-full px-4 py-3 rounded-xl bg-[#181C22] border border-white/[0.08] text-[#F2F4F3] placeholder-[#6C7572] text-sm focus:outline-none focus:border-[#6EC1A5] transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#9BA3A0] mb-1.5">
                      Business email *
                    </label>
                    <input
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="jane@company.com"
                      className="w-full px-4 py-3 rounded-xl bg-[#181C22] border border-white/[0.08] text-[#F2F4F3] placeholder-[#6C7572] text-sm focus:outline-none focus:border-[#6EC1A5] transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-[#9BA3A0] mb-1.5">
                      Company name *
                    </label>
                    <input
                      type="text"
                      required
                      value={form.company}
                      onChange={(e) => setForm({ ...form, company: e.target.value })}
                      placeholder="Company Inc."
                      className="w-full px-4 py-3 rounded-xl bg-[#181C22] border border-white/[0.08] text-[#F2F4F3] placeholder-[#6C7572] text-sm focus:outline-none focus:border-[#6EC1A5] transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#9BA3A0] mb-1.5">
                      Website (optional)
                    </label>
                    <input
                      type="text"
                      value={form.website}
                      onChange={(e) => setForm({ ...form, website: e.target.value })}
                      placeholder="https://company.com"
                      className="w-full px-4 py-3 rounded-xl bg-[#181C22] border border-white/[0.08] text-[#F2F4F3] placeholder-[#6C7572] text-sm focus:outline-none focus:border-[#6EC1A5] transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#9BA3A0] mb-1.5">
                      Your role
                    </label>
                    <input
                      type="text"
                      value={form.role}
                      onChange={(e) => setForm({ ...form, role: e.target.value })}
                      placeholder="Founder, Operations, etc."
                      className="w-full px-4 py-3 rounded-xl bg-[#181C22] border border-white/[0.08] text-[#F2F4F3] placeholder-[#6C7572] text-sm focus:outline-none focus:border-[#6EC1A5] transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#9BA3A0] mb-2">
                    What do you need help with? *
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {CONTACT_SERVICE_OPTIONS.map((need) => (
                      <button
                        type="button"
                        key={need}
                        onClick={() => setForm({ ...form, serviceNeed: need })}
                        className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm text-left transition-colors border cursor-pointer ${
                          form.serviceNeed === need
                            ? 'bg-[#6EC1A5] border-[#6EC1A5] text-[#0B0E0D] font-medium'
                            : 'bg-[#181C22] border-white/[0.07] text-[#9BA3A0] hover:text-[#F2F4F3] hover:border-white/20'
                        }`}
                      >
                        {need}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-[#9BA3A0] mb-1.5">
                      Approximate project budget
                    </label>
                    <select
                      value={form.budget}
                      onChange={(e) => setForm({ ...form, budget: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-[#181C22] border border-white/[0.08] text-[#F2F4F3] text-sm focus:outline-none focus:border-[#6EC1A5] transition-colors"
                    >
                      {BUDGET_OPTIONS.map((b) => (
                        <option key={b} value={b}>
                          {b}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#9BA3A0] mb-1.5">
                      Preferred timeline
                    </label>
                    <select
                      value={form.timeline}
                      onChange={(e) => setForm({ ...form, timeline: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-[#181C22] border border-white/[0.08] text-[#F2F4F3] text-sm focus:outline-none focus:border-[#6EC1A5] transition-colors"
                    >
                      {TIMELINE_OPTIONS.map((t) => (
                        <option key={t} value={t}>
                          {t}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#9BA3A0] mb-1.5">
                    Tell us about your requirements *
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={form.requirements}
                    onChange={(e) => setForm({ ...form, requirements: e.target.value })}
                    placeholder="What takes too much time today, what tools you currently use, or what you want to build..."
                    className="w-full px-4 py-3 rounded-xl bg-[#181C22] border border-white/[0.08] text-[#F2F4F3] placeholder-[#6C7572] text-sm focus:outline-none focus:border-[#6EC1A5] transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full sm:w-auto px-7 py-3.5 rounded-full bg-[#6EC1A5] hover:bg-[#82D0B6] text-[#0B0E0D] font-medium text-sm transition-colors inline-flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                >
                  {submitting ? (
                    <>
                      <Loader2 size={16} className="animate-spin text-[#0B0E0D]" />
                      <span>Submitting inquiry...</span>
                    </>
                  ) : (
                    <>
                      <span>Submit Your Project Inquiry</span>
                      <ArrowRight size={15} />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>

          {/* Side Info (4 cols) */}
          <div className="lg:col-span-4 space-y-6">
            <div className="rounded-2xl bg-[#13161B] border border-white/[0.07] p-7 space-y-5">
              <div className="w-10 h-10 rounded-xl bg-[#6EC1A5]/10 text-[#6EC1A5] flex items-center justify-center">
                <Mail size={18} />
              </div>
              <div className="divide-y divide-white/[0.06]">
                <div className="pb-4">
                  <div className="text-xs font-medium uppercase tracking-[0.12em] text-[#6C7572] mb-1">
                    General inquiries
                  </div>
                  <a
                    href={`mailto:${BUSINESS_EMAIL}`}
                    className="text-base font-medium text-[#6EC1A5] hover:text-[#82D0B6] transition-colors"
                  >
                    {BUSINESS_EMAIL}
                  </a>
                </div>
                <div className="pt-4">
                  <div className="text-xs font-medium uppercase tracking-[0.12em] text-[#6C7572] mb-1">
                    Direct founder line
                  </div>
                  <a
                    href={`mailto:${FOUNDER_EMAIL}`}
                    className="text-base font-medium text-[#6EC1A5] hover:text-[#82D0B6] transition-colors"
                  >
                    {FOUNDER_EMAIL}
                  </a>
                  <p className="text-xs text-[#8A9490] mt-1.5 leading-relaxed">
                    Direct access to Deepak for project &amp; partnership questions.
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-2xl bg-[#13161B] border border-white/[0.07] p-7 space-y-4">
              <div className="w-10 h-10 rounded-xl bg-[#6EC1A5]/10 text-[#6EC1A5] flex items-center justify-center">
                <MapPin size={18} />
              </div>
              <div className="space-y-1.5">
                <div className="text-base font-medium text-[#F2F4F3]">
                  Serving clients across the United States.
                </div>
                <p className="text-sm text-[#9BA3A0]">
                  Initial focus: New York City and New Jersey.
                </p>
              </div>
            </div>

            <div className="rounded-2xl bg-[#1A2822] border border-[#6EC1A5]/25 p-7 space-y-3">
              <div className="text-xs font-medium uppercase tracking-[0.12em] text-[#6EC1A5]">
                Not sure where to start?
              </div>
              <h3 className="text-lg font-medium text-[#F2F4F3]">
                Start with a $500 AI Opportunity Audit.
              </h3>
              <p className="text-sm text-[#D7DDD9] leading-relaxed">
                Get five prioritized opportunities and a 30–90 day roadmap in 3–5 business days—credited toward an eligible build within 30 days.
              </p>
              <Link
                to="/ai-opportunity-audit"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#6EC1A5] hover:text-[#82D0B6] transition-colors pt-1"
              >
                <span>Learn about the Audit</span>
                <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <USIntakeCTA
        source="Contact Page"
        eyebrow="Prefer to pick a time?"
        heading="Schedule a 30-minute conversation."
      />
    </div>
  );
}

export default Contact;
