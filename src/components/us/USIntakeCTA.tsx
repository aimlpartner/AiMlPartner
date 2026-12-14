import React, { useState, useMemo, useEffect } from 'react';
import { Calendar as CalendarIcon, User, Mail, Building, CheckCircle2, Loader2, ArrowRight, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { BUSINESS_EMAIL } from '../../data/blueprintData';

interface USIntakeCTAProps {
  source?: string;
  defaultScope?: string;
  eyebrow?: string;
  heading?: string;
  subheading?: string;
  onSuccess?: (details: { name: string; email: string; company: string; date: string; time: string; scope: string }) => void;
}

const SCOPES = [
  'AI Opportunity Audit ($500)',
  'Build & Modernize',
  'AI & Business Automation',
  'Brand & Distribution',
  'Product Launch & Media',
  'Founder-to-Content System',
  "Not sure yet — let's talk",
];

const TIME_SLOTS = [
  '09:00 AM', '09:30 AM', '10:00 AM', '10:30 AM',
  '11:00 AM', '11:30 AM', '12:00 PM', '12:30 PM',
  '01:00 PM', '01:30 PM', '02:00 PM', '02:30 PM',
  '03:00 PM', '03:30 PM', '04:00 PM', '04:30 PM',
];

export function USIntakeCTA({
  source = 'Website',
  defaultScope = 'AI Opportunity Audit ($500)',
  eyebrow = 'Start a conversation',
  heading = 'Let’s find a better way to run, build and grow your business.',
  subheading = "Tell us what is taking too much time, what isn’t working, or what you want to build. We’ll help you identify the next practical step.",
  onSuccess,
}: USIntakeCTAProps) {
  const [step, setStep] = useState<1 | 2 | 3 | 'success'>(1);
  const [selectedDate, setSelectedDate] = useState<string>('');
  const [selectedTime, setSelectedTime] = useState<string>('');
  const [selectedScope, setSelectedScope] = useState<string>(defaultScope);
  const [formData, setFormData] = useState({ name: '', email: '', company: '', details: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    setSelectedScope(defaultScope);
  }, [defaultScope]);

  const [currentMonth, setCurrentMonth] = useState(new Date());

  const bookingDates = useMemo(() => {
    const year = currentMonth.getFullYear();
    const month = currentMonth.getMonth();
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const dates = [];
    for (let i = 1; i <= daysInMonth; i++) {
      const d = new Date(year, month, i);
      if (d.getDay() !== 0 && d > today) {
        dates.push(d);
      }
    }
    return dates;
  }, [currentMonth]);

  const monthHeader = currentMonth.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });

  const handleNextMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 1));
  };

  const handlePrevMonth = () => {
    const newMonth = new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1, 1);
    const today = new Date();
    if (
      newMonth.getFullYear() < today.getFullYear() ||
      (newMonth.getFullYear() === today.getFullYear() && newMonth.getMonth() < today.getMonth())
    ) {
      return;
    }
    setCurrentMonth(newMonth);
  };

  const isPrevMonthDisabled = useMemo(() => {
    const today = new Date();
    return currentMonth.getFullYear() === today.getFullYear() && currentMonth.getMonth() === today.getMonth();
  }, [currentMonth]);

  const formatDateValue = (date: Date) => {
    return date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' });
  };

  const handleNextToTime = () => {
    if (!selectedDate) {
      setError('Please pick a date first.');
      return;
    }
    setError('');
    setStep(2);
  };

  const handleNextToDetails = () => {
    if (!selectedTime) {
      setError('Please pick a time slot first.');
      return;
    }
    setError('');
    setStep(3);
  };

  const handleBackToDates = () => {
    setError('');
    setStep(1);
  };

  const handleBackToTime = () => {
    setError('');
    setStep(2);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.company.trim()) {
      setError('Please fill in your name, email, and business name.');
      return;
    }
    setError('');
    setIsSubmitting(true);

    try {
      const response = await fetch('/api/book-call', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: formData.name.trim(),
          email: formData.email.trim(),
          company: formData.company.trim(),
          scope: selectedScope,
          details: formData.details.trim(),
          selectedDate,
          selectedTime,
          source,
        }),
      });

      if (!response.ok) {
        throw new Error(`Could not save your booking right now. Please try again or email ${BUSINESS_EMAIL}.`);
      }

      setStep('success');
      if (onSuccess) {
        onSuccess({
          name: formData.name.trim(),
          email: formData.email.trim(),
          company: formData.company.trim(),
          date: selectedDate,
          time: selectedTime,
          scope: selectedScope,
        });
      }
    } catch (err: any) {
      console.error('[Booking Submit Error]:', err);
      setError(err?.message || 'Could not submit booking. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="intake"
      className="py-24 lg:py-32 px-6 sm:px-10 lg:px-16 bg-[#0D0F12] text-[#F2F4F3] border-t border-white/[0.06] relative overflow-hidden"
    >
      <div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[780px] h-[420px] rounded-full blur-[180px] pointer-events-none"
        style={{ background: 'rgba(45, 95, 73, 0.14)' }}
      />

      <div className="max-w-[1280px] mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-4">
              <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#6EC1A5]">
                {eyebrow}
              </p>
              <h2 className="text-3xl sm:text-4xl lg:text-[2.65rem] font-medium tracking-[-0.025em] leading-[1.08] text-[#F2F4F3]">
                {heading}
              </h2>
              <p className="text-base sm:text-lg text-[#9BA3A0] leading-[1.6]">
                {subheading}
              </p>
            </div>

            <div className="space-y-4 pt-6 border-t border-white/[0.06]">
              {[
                {
                  title: 'Business-first conversation',
                  desc: 'We focus on your business problem before recommending any tool or software.',
                },
                {
                  title: 'Fixed-scope projects & transparent pricing',
                  desc: 'Know what is included, when it launches, and what it costs before work starts.',
                },
                {
                  title: 'Serving NYC, New Jersey & the US',
                  desc: 'Practical implementation with clear deliverables and human oversight.',
                },
              ].map((item) => (
                <div key={item.title} className="flex items-start gap-3">
                  <span className="w-5 h-5 rounded-full bg-[#6EC1A5]/15 text-[#6EC1A5] flex items-center justify-center shrink-0 mt-0.5">
                    <Check size={12} />
                  </span>
                  <div>
                    <div className="text-sm font-medium text-[#F2F4F3]">{item.title}</div>
                    <div className="text-sm text-[#9BA3A0] leading-relaxed">{item.desc}</div>
                  </div>
                </div>
              ))}
            </div>

            <div className="p-5 rounded-2xl bg-[#13161B] border border-white/[0.06] flex flex-wrap items-center justify-between gap-3 text-sm">
              <span className="text-[#6C7572]">Email directly</span>
              <a
                href={`mailto:${BUSINESS_EMAIL}`}
                className="text-[#6EC1A5] hover:text-[#82D0B6] font-medium transition-colors"
              >
                {BUSINESS_EMAIL}
              </a>
            </div>
          </div>

          {/* Right Column: 3-Step Interactive Booking Card */}
          <div className="lg:col-span-7 p-6 sm:p-10 rounded-2xl bg-[#161A20] border border-white/[0.08] relative overflow-hidden">
            {step !== 'success' && (
              <div className="h-1 w-full bg-white/[0.05] absolute top-0 left-0">
                <motion.div
                  className="h-full bg-[#6EC1A5]"
                  initial={{ width: '33.3%' }}
                  animate={{
                    width: step === 1 ? '33.3%' : step === 2 ? '66.6%' : '100%',
                  }}
                  transition={{ duration: 0.25 }}
                />
              </div>
            )}

            {error && (
              <p className="text-rose-300 text-xs sm:text-sm bg-rose-950/40 border border-rose-500/30 rounded-xl px-4 py-2.5 mb-6">
                {error}
              </p>
            )}

            <AnimatePresence mode="wait">
              {step === 1 && (
                <motion.div
                  key="step1"
                  initial={{ opacity: 0, x: 12 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -12 }}
                  transition={{ duration: 0.22 }}
                  className="space-y-6"
                >
                  <div>
                    <span className="text-xs font-medium uppercase tracking-[0.12em] text-[#6EC1A5] block mb-1.5">
                      Step 1 of 3 · Pick a day
                    </span>
                    <h3 className="text-2xl font-medium text-[#F2F4F3] tracking-tight">
                      Book a 30-minute call
                    </h3>
                    <p className="text-sm text-[#9BA3A0] mt-1">
                      Choose any available weekday or Saturday.
                    </p>
                  </div>

                  <div className="flex items-center justify-between bg-[#13161B] border border-white/[0.06] rounded-xl px-4 py-2.5">
                    <div className="flex items-center gap-2">
                      <CalendarIcon size={16} className="text-[#6EC1A5]" />
                      <span className="text-sm font-medium text-[#F2F4F3]">{monthHeader}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={handlePrevMonth}
                        disabled={isPrevMonthDisabled}
                        aria-label="Previous month"
                        className={`p-2 rounded-lg transition-colors ${
                          isPrevMonthDisabled
                            ? 'text-[#3A414A] cursor-not-allowed'
                            : 'text-[#9BA3A0] hover:text-[#F2F4F3] hover:bg-white/[0.05] cursor-pointer'
                        }`}
                      >
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <polyline points="15 18 9 12 15 6" />
                        </svg>
                      </button>
                      <button
                        type="button"
                        onClick={handleNextMonth}
                        aria-label="Next month"
                        className="p-2 rounded-lg text-[#9BA3A0] hover:text-[#F2F4F3] hover:bg-white/[0.05] transition-colors cursor-pointer"
                      >
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <polyline points="9 18 15 12 9 6" />
                        </svg>
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-4 sm:grid-cols-7 gap-2">
                    {bookingDates.map((date) => {
                      const dateStr = formatDateValue(date);
                      const isSelected = selectedDate === dateStr;
                      return (
                        <button
                          key={date.toISOString()}
                          type="button"
                          onClick={() => {
                            setSelectedDate(dateStr);
                            setError('');
                          }}
                          className={`flex flex-col items-center justify-center py-2.5 px-1 rounded-xl border transition-all cursor-pointer ${
                            isSelected
                              ? 'bg-[#6EC1A5] border-[#6EC1A5] text-[#0B0E0D] font-medium'
                              : 'bg-[#13161B] border-white/[0.06] text-[#9BA3A0] hover:border-white/20 hover:text-[#F2F4F3]'
                          }`}
                        >
                          <span className={`text-[10px] uppercase ${isSelected ? 'text-[#0B0E0D]/80' : 'text-[#6C7572]'}`}>
                            {date.toLocaleDateString('en-US', { weekday: 'short' })}
                          </span>
                          <span className="text-base font-medium my-0.5">{date.getDate()}</span>
                          <span className={`text-[10px] uppercase ${isSelected ? 'text-[#0B0E0D]/80' : 'text-[#6C7572]'}`}>
                            {date.toLocaleDateString('en-US', { month: 'short' })}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  <button
                    type="button"
                    onClick={handleNextToTime}
                    className="w-full py-3.5 rounded-full bg-[#6EC1A5] hover:bg-[#82D0B6] text-[#0B0E0D] font-medium text-sm transition-colors flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <span>Next: Pick a time</span>
                    <ArrowRight size={15} />
                  </button>
                </motion.div>
              )}

              {step === 2 && (
                <motion.div
                  key="step2"
                  initial={{ opacity: 0, x: 12 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -12 }}
                  transition={{ duration: 0.22 }}
                  className="space-y-6"
                >
                  <div>
                    <button
                      type="button"
                      onClick={handleBackToDates}
                      className="text-xs text-[#6C7572] hover:text-[#6EC1A5] transition-colors mb-3 cursor-pointer"
                    >
                      ← Back to dates
                    </button>
                    <span className="text-xs font-medium uppercase tracking-[0.12em] text-[#6EC1A5] block mb-1.5">
                      Step 2 of 3 · Pick a time
                    </span>
                    <h3 className="text-2xl font-medium text-[#F2F4F3] tracking-tight">
                      Choose a 30-minute slot
                    </h3>
                    <p className="text-sm text-[#9BA3A0] mt-1">
                      Selected date: <span className="text-[#F2F4F3] font-medium">{selectedDate}</span>
                    </p>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                    {TIME_SLOTS.map((time) => {
                      const isSelected = selectedTime === time;
                      return (
                        <button
                          key={time}
                          type="button"
                          onClick={() => {
                            setSelectedTime(time);
                            setError('');
                          }}
                          className={`py-3 px-2 rounded-xl border text-center text-xs sm:text-sm transition-all cursor-pointer ${
                            isSelected
                              ? 'bg-[#6EC1A5] border-[#6EC1A5] text-[#0B0E0D] font-medium'
                              : 'bg-[#13161B] border-white/[0.06] text-[#9BA3A0] hover:border-white/20 hover:text-[#F2F4F3]'
                          }`}
                        >
                          {time}
                        </button>
                      );
                    })}
                  </div>

                  <p className="text-xs text-[#6C7572] text-center">
                    Times are shown in your local timezone.
                  </p>

                  <button
                    type="button"
                    onClick={handleNextToDetails}
                    className="w-full py-3.5 rounded-full bg-[#6EC1A5] hover:bg-[#82D0B6] text-[#0B0E0D] font-medium text-sm transition-colors flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <span>Next: Your details</span>
                    <ArrowRight size={15} />
                  </button>
                </motion.div>
              )}

              {step === 3 && (
                <motion.div
                  key="step3"
                  initial={{ opacity: 0, x: 12 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -12 }}
                  transition={{ duration: 0.22 }}
                  className="space-y-6"
                >
                  <div>
                    <button
                      type="button"
                      onClick={handleBackToTime}
                      className="text-xs text-[#6C7572] hover:text-[#6EC1A5] transition-colors mb-3 cursor-pointer"
                    >
                      ← Back to time slots
                    </button>
                    <span className="text-xs font-medium uppercase tracking-[0.12em] text-[#6EC1A5] block mb-1.5">
                      Step 3 of 3 · Confirm details
                    </span>
                    <h3 className="text-2xl font-medium text-[#F2F4F3] tracking-tight">
                      Tell us about your project
                    </h3>
                    <p className="text-sm text-[#9BA3A0] mt-1">
                      <span className="text-[#F2F4F3] font-medium">{selectedDate}</span> at{' '}
                      <span className="text-[#6EC1A5] font-medium">{selectedTime}</span>
                    </p>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-[#9BA3A0] mb-2">
                      What would you like help with?
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {SCOPES.map((svc) => (
                        <button
                          type="button"
                          key={svc}
                          onClick={() => setSelectedScope(svc)}
                          className={`px-3.5 py-2.5 rounded-xl text-xs text-left transition-all cursor-pointer border ${
                            selectedScope === svc
                              ? 'bg-[#6EC1A5] border-[#6EC1A5] text-[#0B0E0D] font-medium'
                              : 'bg-[#13161B] border-white/[0.06] text-[#9BA3A0] hover:text-[#F2F4F3] hover:border-white/20'
                          }`}
                        >
                          {svc}
                        </button>
                      ))}
                    </div>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-3.5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      <div className="relative">
                        <User className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#6C7572]" size={15} />
                        <input
                          type="text"
                          required
                          placeholder="Full name *"
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          className="w-full pl-10 pr-4 py-3 rounded-xl bg-[#13161B] border border-white/[0.08] text-[#F2F4F3] placeholder-[#6C7572] text-sm focus:outline-none focus:border-[#6EC1A5] transition-colors"
                        />
                      </div>
                      <div className="relative">
                        <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#6C7572]" size={15} />
                        <input
                          type="email"
                          required
                          placeholder="Business email *"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          className="w-full pl-10 pr-4 py-3 rounded-xl bg-[#13161B] border border-white/[0.08] text-[#F2F4F3] placeholder-[#6C7572] text-sm focus:outline-none focus:border-[#6EC1A5] transition-colors"
                        />
                      </div>
                    </div>

                    <div className="relative">
                      <Building className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#6C7572]" size={15} />
                      <input
                        type="text"
                        required
                        placeholder="Company name *"
                        value={formData.company}
                        onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                        className="w-full pl-10 pr-4 py-3 rounded-xl bg-[#13161B] border border-white/[0.08] text-[#F2F4F3] placeholder-[#6C7572] text-sm focus:outline-none focus:border-[#6EC1A5] transition-colors"
                      />
                    </div>

                    <div>
                      <textarea
                        rows={2}
                        placeholder="Tell us what is taking too much time or what you want to build (optional)..."
                        value={formData.details}
                        onChange={(e) => setFormData({ ...formData, details: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-[#13161B] border border-white/[0.08] text-[#F2F4F3] placeholder-[#6C7572] text-sm focus:outline-none focus:border-[#6EC1A5] transition-colors resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full py-3.5 rounded-full bg-[#6EC1A5] hover:bg-[#82D0B6] text-[#0B0E0D] font-medium text-sm transition-colors flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 size={16} className="animate-spin text-[#0B0E0D]" />
                          <span>Booking your call...</span>
                        </>
                      ) : (
                        <>
                          <span>Confirm call booking</span>
                          <ArrowRight size={15} />
                        </>
                      )}
                    </button>
                  </form>
                </motion.div>
              )}

              {step === 'success' && (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.25 }}
                  className="py-8 text-center flex flex-col items-center space-y-5"
                >
                  <div className="w-14 h-14 rounded-full bg-[#6EC1A5]/15 border border-[#6EC1A5]/30 text-[#6EC1A5] flex items-center justify-center">
                    <CheckCircle2 size={28} />
                  </div>

                  <div>
                    <h3 className="text-2xl font-medium text-[#F2F4F3] mb-2">
                      You&apos;re booked.
                    </h3>
                    <p className="text-[#9BA3A0] text-sm max-w-sm mx-auto leading-relaxed">
                      We&apos;ve sent a calendar invitation with your Google Meet link to{' '}
                      <span className="text-[#F2F4F3]">{formData.email}</span>.
                    </p>
                  </div>

                  <div className="bg-[#13161B] border border-white/[0.06] rounded-2xl p-5 text-left w-full max-w-sm mx-auto space-y-2 text-xs sm:text-sm">
                    <div className="text-[11px] uppercase tracking-[0.12em] text-[#6EC1A5] font-medium mb-1">
                      Appointment summary
                    </div>
                    <p className="text-[#9BA3A0]">
                      Date: <span className="text-[#F2F4F3] font-medium">{selectedDate}</span>
                    </p>
                    <p className="text-[#9BA3A0]">
                      Time: <span className="text-[#F2F4F3] font-medium">{selectedTime}</span>
                    </p>
                    <p className="text-[#9BA3A0]">
                      Topic: <span className="text-[#6EC1A5] font-medium">{selectedScope}</span>
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setStep(1);
                      setSelectedDate('');
                      setSelectedTime('');
                    }}
                    className="text-xs text-[#6EC1A5] hover:underline cursor-pointer"
                  >
                    Book another call
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
