import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Sparkles, X } from 'lucide-react';
import { useStore } from '../../store/useStore';
import { US_STATES } from '../../data/catalog';
import { useCatalogCategories } from '../../store/useTenant';
import { scrollToTarget } from '../../hooks/useLenis';
import { MagneticButton } from '../ui/MagneticButton';
import { cn } from '../../utils/format';

const AGE_RANGES = ['18–29', '30–39', '40–49', '50–59', '60+'];

export const QuizModal: React.FC = () => {
  const quizOpen = useStore((s) => s.quizOpen);
  const setQuizOpen = useStore((s) => s.setQuizOpen);
  const setActiveCategory = useStore((s) => s.setActiveCategory);
  const pushToast = useStore((s) => s.pushToast);
  const categories = useCatalogCategories();
  const GOALS = categories.map((c) => ({ id: c.id, label: c.title, desc: c.description }));

  const location = useLocation();
  const navigate = useNavigate();

  const [step, setStep] = useState(0);
  const [goal, setGoal] = useState<string | null>(null);
  const [age, setAge] = useState<string | null>(null);
  const [stateName, setStateName] = useState('California');

  const resetAndClose = () => {
    setQuizOpen(false);
    window.setTimeout(() => setStep(0), 250);
  };

  const handleFinish = () => {
    const selectedGoal = goal || GOALS[0]?.id || 'all';
    setActiveCategory(selectedGoal);
    resetAndClose();
    pushToast(
      'Matched programs ready',
      `Showing ${GOALS.find((g) => g.id === selectedGoal)?.label} options available in ${stateName}.`,
      'success'
    );
    if (location.pathname !== '/') {
      navigate('/');
      window.setTimeout(() => scrollToTarget('#programs'), 320);
    } else {
      window.setTimeout(() => scrollToTarget('#programs'), 220);
    }
  };

  return (
    <>
      {/* Floating Mini Widget (Bottom Right) */}
      <motion.button
        type="button"
        onClick={() => setQuizOpen(true)}
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.97 }}
        className="fixed bottom-6 right-6 z-40 hidden sm:flex rounded-full bg-[var(--brand-ink)] text-[var(--brand-surface)] border border-[var(--brand-accent)]/45 pl-4 pr-5 py-3 shadow-[0_14px_38px_rgba(15,15,18,0.28)] items-center gap-2.5 cursor-pointer hover:border-[var(--brand-accent-soft)] transition-colors"
      >
        <span className="h-7 w-7 rounded-full bg-gold-gradient text-[var(--brand-ink)] flex items-center justify-center">
          <Sparkles className="w-3.5 h-3.5" />
        </span>
        <span className="text-xs font-semibold tracking-[0.04em] whitespace-nowrap">
          Take the Quiz
        </span>
      </motion.button>

      {/* Modal */}
      <AnimatePresence>
        {quizOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={resetAndClose}
            className="fixed inset-0 z-[90] bg-[var(--brand-primary)]/65 backdrop-blur-sm flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-label="Wellness eligibility quiz"
          >
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.97 }}
              transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-[580px] rounded-[28px] bg-[var(--brand-surface)] border border-[var(--brand-border)] p-7 sm:p-10 shadow-2xl relative"
            >
              <button
                type="button"
                onClick={resetAndClose}
                aria-label="Close quiz"
                className="absolute top-5 right-5 h-10 w-10 rounded-full border border-[var(--brand-border)] flex items-center justify-center text-[var(--brand-ink)] hover:border-[var(--brand-accent)] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              {/* Progress */}
              <div className="mb-8 pr-12">
                <p className="eyebrow">2-Minute Assessment · Step {step + 1} of 3</p>
                <div className="h-1 w-full bg-[var(--brand-border)] rounded-full mt-3 overflow-hidden">
                  <div
                    className="h-full bg-gold-gradient transition-all duration-400"
                    style={{ width: `${((step + 1) / 3) * 100}%` }}
                  />
                </div>
              </div>

              <AnimatePresence mode="wait">
                {step === 0 && (
                  <motion.div
                    key="q1"
                    initial={{ opacity: 0, x: 18 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -18 }}
                    transition={{ duration: 0.25 }}
                    className="space-y-5"
                  >
                    <h2 className="font-display text-3xl text-[var(--brand-ink)] leading-snug">
                      What would you most like to focus on first?
                    </h2>
                    <div className="grid sm:grid-cols-2 gap-3">
                      {GOALS.map((g) => (
                        <button
                          key={g.id}
                          type="button"
                          onClick={() => setGoal(g.id)}
                          className={cn(
                            'text-left rounded-2xl border p-4 transition-all cursor-pointer',
                            goal === g.id
                              ? 'border-[var(--brand-accent)] bg-white shadow-[0_8px_22px_rgba(212,162,76,0.16)]'
                              : 'border-[var(--brand-border)] bg-white/60 hover:border-[var(--brand-accent)]/60'
                          )}
                        >
                          <p className="font-display text-lg text-[var(--brand-ink)]">{g.label}</p>
                          <p className="text-xs text-[var(--brand-muted)] mt-0.5">{g.desc}</p>
                        </button>
                      ))}
                    </div>
                  </motion.div>
                )}

                {step === 1 && (
                  <motion.div
                    key="q2"
                    initial={{ opacity: 0, x: 18 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -18 }}
                    transition={{ duration: 0.25 }}
                    className="space-y-5"
                  >
                    <h2 className="font-display text-3xl text-[var(--brand-ink)] leading-snug">
                      Which age range best describes you?
                    </h2>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                      {AGE_RANGES.map((range) => (
                        <button
                          key={range}
                          type="button"
                          onClick={() => setAge(range)}
                          className={cn(
                            'rounded-2xl border py-4 px-5 text-center font-display text-xl transition-all cursor-pointer tabular-nums',
                            age === range
                              ? 'border-[var(--brand-accent)] bg-white text-[var(--brand-ink)] shadow-[0_8px_22px_rgba(212,162,76,0.16)]'
                              : 'border-[var(--brand-border)] bg-white/60 text-[var(--brand-ink)] hover:border-[var(--brand-accent)]/60'
                          )}
                        >
                          {range}
                        </button>
                      ))}
                    </div>
                  </motion.div>
                )}

                {step === 2 && (
                  <motion.div
                    key="q3"
                    initial={{ opacity: 0, x: 18 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -18 }}
                    transition={{ duration: 0.25 }}
                    className="space-y-5"
                  >
                    <h2 className="font-display text-3xl text-[var(--brand-ink)] leading-snug">
                      Where should we match licensed providers?
                    </h2>
                    <div className="space-y-2">
                      <label htmlFor="quiz-state" className="text-xs font-medium text-[var(--brand-muted)]">
                        State of residence
                      </label>
                      <select
                        id="quiz-state"
                        value={stateName}
                        onChange={(e) => setStateName(e.target.value)}
                        className="w-full h-12 rounded-[14px] bg-white border border-[var(--brand-border)] px-4 text-sm text-[var(--brand-ink)] focus:border-[var(--brand-accent)] focus:outline-none"
                      >
                        {US_STATES.map((s) => (
                          <option key={s} value={s}>
                            {s}
                          </option>
                        ))}
                      </select>
                      <p className="text-xs text-[var(--brand-muted)] pt-2 leading-relaxed">
                        Great news — licensed providers are available in <strong>{stateName}</strong>. Completing this teaser guides you straight to matching programs.
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Footer Controls */}
              <div className="mt-8 pt-5 border-t border-[var(--brand-border)] flex items-center justify-between gap-4">
                {step > 0 ? (
                  <button
                    type="button"
                    onClick={() => setStep((s) => s - 1)}
                    className="inline-flex items-center gap-1.5 text-sm text-[var(--brand-muted)] hover:text-[var(--brand-ink)] cursor-pointer"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    Back
                  </button>
                ) : (
                  <span className="text-xs text-[var(--brand-muted)]">Private &amp; takes ~30 sec</span>
                )}

                {step < 2 ? (
                  <MagneticButton
                    variant="gold"
                    size="md"
                    disabled={step === 0 ? !goal : !age}
                    onClick={() => setStep((s) => s + 1)}
                  >
                    Continue
                    <ArrowRight className="w-4 h-4" />
                  </MagneticButton>
                ) : (
                  <MagneticButton variant="gold" size="md" onClick={handleFinish}>
                    See My Matches
                    <ArrowRight className="w-4 h-4" />
                  </MagneticButton>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
