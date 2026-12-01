import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, Check, ShieldCheck } from 'lucide-react';
import { QUIZ_OPTIONS } from '../utils/recommendationEngine';

export default function QuizPage({ initialAnswers, onComplete }) {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState(
    initialAnswers || {
      category: 'face',
      skinType: 'combination',
      concerns: ['acne'],
      budget: '299-499',
      packType: 'sample',
    }
  );

  const totalSteps = 5;
  const progressPct = ((step + 1) / totalSteps) * 100;

  const handleCategorySelect = (categoryId) => {
    // Reset concerns to sensible defaults matching the newly selected category
    const validForCat =
      categoryId === 'multiple'
        ? [
            ...QUIZ_OPTIONS.concernsByCategory.face,
            ...QUIZ_OPTIONS.concernsByCategory.body,
            ...QUIZ_OPTIONS.concernsByCategory.hair,
          ].map((c) => c.id)
        : QUIZ_OPTIONS.concernsByCategory[categoryId].map((c) => c.id);

    const filtered = answers.concerns.filter((c) => validForCat.includes(c));
    const defaultConcern =
      categoryId === 'multiple'
        ? ['acne', 'dryness']
        : [QUIZ_OPTIONS.concernsByCategory[categoryId][0].id];

    setAnswers((prev) => ({
      ...prev,
      category: categoryId,
      concerns: filtered.length > 0 ? filtered : defaultConcern,
    }));
  };

  const toggleConcern = (concernId) => {
    setAnswers((prev) => {
      if (prev.category !== 'multiple') {
        // Allow up to 2 primary concerns for single category, minimum 1
        const exists = prev.concerns.includes(concernId);
        if (exists && prev.concerns.length === 1) return prev;
        if (exists) {
          return { ...prev, concerns: prev.concerns.filter((c) => c !== concernId) };
        }
        const next = prev.concerns.length >= 2 ? [prev.concerns[1], concernId] : [...prev.concerns, concernId];
        return { ...prev, concerns: next };
      }

      // Multiple categories: allow up to 3 concerns across categories
      const exists = prev.concerns.includes(concernId);
      if (exists && prev.concerns.length === 1) return prev;
      if (exists) {
        return { ...prev, concerns: prev.concerns.filter((c) => c !== concernId) };
      }
      const next = prev.concerns.length >= 3 ? [...prev.concerns.slice(1), concernId] : [...prev.concerns, concernId];
      return { ...prev, concerns: next };
    });
  };

  const canProceed = () => {
    if (step === 0) return Boolean(answers.category);
    if (step === 1) return Boolean(answers.skinType);
    if (step === 2) return answers.concerns.length > 0;
    if (step === 3) return Boolean(answers.budget);
    if (step === 4) return Boolean(answers.packType);
    return false;
  };

  const handleNext = () => {
    if (!canProceed()) return;
    if (step < totalSteps - 1) {
      setStep((s) => s + 1);
    } else {
      onComplete(answers);
    }
  };

  const handleBack = () => {
    if (step > 0) setStep((s) => s - 1);
  };

  const renderConcernGroup = (catKey, title) => (
    <div key={catKey} className="space-y-3">
      {answers.category === 'multiple' && (
        <p className="text-xs font-medium uppercase tracking-wider text-[#78816A]">{title}</p>
      )}
      <div className="grid gap-3 sm:grid-cols-2">
        {QUIZ_OPTIONS.concernsByCategory[catKey].map((opt) => {
          const selected = answers.concerns.includes(opt.id);
          return (
            <button
              key={opt.id}
              type="button"
              onClick={() => toggleConcern(opt.id)}
              className={`flex items-center justify-between border px-4 py-3.5 text-left transition-colors ${
                selected
                  ? 'border-[#242424] bg-[#E9E3D9]'
                  : 'border-[#E7E5E0] bg-white hover:border-[#77736D]'
              }`}
            >
              <span className="text-sm font-medium text-[#242424]">{opt.label}</span>
              <span
                className={`flex h-5 w-5 items-center justify-center border ${
                  selected
                    ? 'border-[#242424] bg-[#242424] text-[#FAF9F6]'
                    : 'border-[#E7E5E0] bg-white'
                }`}
              >
                {selected && <Check className="h-3.5 w-3.5" strokeWidth={2} />}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:py-16">
      <div className="border border-[#E7E5E0] bg-white p-6 sm:p-10">
        {/* Progress Header */}
        <div>
          <div className="flex items-center justify-between text-xs text-[#77736D]">
            <span className="font-medium uppercase tracking-[0.14em] text-[#78816A]">
              Personalisation Questionnaire
            </span>
            <span>
              Step {step + 1} of {totalSteps}
            </span>
          </div>
          <div className="mt-3 h-1 w-full bg-[#E9E3D9]">
            <div
              className="h-1 bg-[#78816A] transition-all duration-200"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>

        {/* Question Body */}
        <div className="mt-8 min-h-[300px]">
          {step === 0 && (
            <div>
              <h1 className="text-2xl font-medium text-[#242424]">
                What are you shopping for?
              </h1>
              <p className="mt-2 text-sm text-[#77736D]">
                Choose one area to start with, or combine categories into a single trial kit.
              </p>
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {QUIZ_OPTIONS.categories.map((opt) => {
                  const active = answers.category === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => handleCategorySelect(opt.id)}
                      className={`border p-4 text-left transition-colors ${
                        active
                          ? 'border-[#242424] bg-[#E9E3D9]'
                          : 'border-[#E7E5E0] bg-[#FAF9F6] hover:border-[#77736D]'
                      }`}
                    >
                      <span className="block text-sm font-medium text-[#242424]">
                        {opt.label}
                      </span>
                      <span className="mt-1 block text-xs text-[#77736D]">{opt.note}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {step === 1 && (
            <div>
              <h1 className="text-2xl font-medium text-[#242424]">
                What best describes your skin?
              </h1>
              <p className="mt-2 text-sm text-[#77736D]">
                This helps us avoid recommending overly drying or heavy formulations.
              </p>
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {QUIZ_OPTIONS.skinTypes.map((opt) => {
                  const active = answers.skinType === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setAnswers((p) => ({ ...p, skinType: opt.id }))}
                      className={`border p-4 text-left transition-colors ${
                        active
                          ? 'border-[#242424] bg-[#E9E3D9]'
                          : 'border-[#E7E5E0] bg-[#FAF9F6] hover:border-[#77736D]'
                      }`}
                    >
                      <span className="block text-sm font-medium text-[#242424]">
                        {opt.label}
                      </span>
                      <span className="mt-1 block text-xs text-[#77736D]">{opt.note}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {step === 2 && (
            <div>
              <h1 className="text-2xl font-medium text-[#242424]">
                What is your main concern?
              </h1>
              <p className="mt-2 text-sm text-[#77736D]">
                {answers.category === 'multiple'
                  ? 'Select up to 3 concerns across Face Care, Body Care, and Hair Care.'
                  : 'Select 1 or 2 concerns so we can match relevant formulations without overloading your routine.'}
              </p>
              <div className="mt-6 space-y-6">
                {(answers.category === 'face' || answers.category === 'multiple') &&
                  renderConcernGroup('face', 'Face Care Concerns')}
                {(answers.category === 'body' || answers.category === 'multiple') &&
                  renderConcernGroup('body', 'Body Care Concerns')}
                {(answers.category === 'hair' || answers.category === 'multiple') &&
                  renderConcernGroup('hair', 'Hair Care Concerns')}
              </div>
            </div>
          )}

          {step === 3 && (
            <div>
              <h1 className="text-2xl font-medium text-[#242424]">
                What is your budget?
              </h1>
              <p className="mt-2 text-sm text-[#77736D]">
                Prototype budget ranges help keep your starter trial affordable and focused.
              </p>
              <div className="mt-6 space-y-3">
                {QUIZ_OPTIONS.budgets.map((opt) => {
                  const active = answers.budget === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setAnswers((p) => ({ ...p, budget: opt.id }))}
                      className={`flex w-full items-center justify-between border p-4 text-left transition-colors ${
                        active
                          ? 'border-[#242424] bg-[#E9E3D9]'
                          : 'border-[#E7E5E0] bg-[#FAF9F6] hover:border-[#77736D]'
                      }`}
                    >
                      <div>
                        <span className="block text-sm font-medium text-[#242424]">
                          {opt.label}
                        </span>
                        <span className="mt-1 block text-xs text-[#77736D]">{opt.note}</span>
                      </div>
                      <span className="text-xs text-[#77736D]">Illustrative</span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {step === 4 && (
            <div>
              <h1 className="text-2xl font-medium text-[#242424]">
                What kind of pack are you looking for?
              </h1>
              <p className="mt-2 text-sm text-[#77736D]">
                Choose smaller trial samples, travel-friendly minis, or let us balance sizes to fit your budget.
              </p>
              <div className="mt-6 space-y-3">
                {QUIZ_OPTIONS.packTypes.map((opt) => {
                  const active = answers.packType === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setAnswers((p) => ({ ...p, packType: opt.id }))}
                      className={`block w-full border p-4 text-left transition-colors ${
                        active
                          ? 'border-[#242424] bg-[#E9E3D9]'
                          : 'border-[#E7E5E0] bg-[#FAF9F6] hover:border-[#77736D]'
                      }`}
                    >
                      <span className="block text-sm font-medium text-[#242424]">
                        {opt.label}
                      </span>
                      <span className="mt-1 block text-xs text-[#77736D]">{opt.note}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Navigation Footer */}
        <div className="mt-10 flex items-center justify-between border-t border-[#E7E5E0] pt-6">
          <button
            type="button"
            onClick={handleBack}
            disabled={step === 0}
            className="inline-flex items-center gap-2 border border-[#E7E5E0] bg-white px-4 py-2.5 text-xs font-medium uppercase tracking-wider text-[#242424] disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.5} />
            <span>Back</span>
          </button>

          <button
            type="button"
            onClick={handleNext}
            disabled={!canProceed()}
            className="btn-primary inline-flex items-center gap-2 px-6 py-2.5 text-xs font-medium uppercase tracking-wider disabled:opacity-40"
          >
            <span>{step === totalSteps - 1 ? 'See My Routine' : 'Next'}</span>
            <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
          </button>
        </div>
      </div>

      {/* Privacy reassurance */}
      <div className="mt-4 flex items-center justify-center gap-2 text-xs text-[#77736D]">
        <ShieldCheck className="h-4 w-4 text-[#78816A]" strokeWidth={1.5} />
        <span>
          No name, phone number, email, or personal contact details are collected.
        </span>
      </div>
    </div>
  );
}
