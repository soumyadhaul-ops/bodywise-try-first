import React, { useMemo, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  Check,
  ClipboardCheck,
  Info,
  RotateCcw,
  ShieldAlert,
} from 'lucide-react';
import { QUIZ_OPTIONS, generateRecommendations } from '../utils/recommendationEngine';

export default function ResultsPage({
  answers,
  kitItems,
  trials,
  onRetakeQuiz,
  onAddRoutineToKit,
  onAddToKit,
  onAddToTrials,
  onInspectProduct,
  onOpenKitBuilder,
}) {
  const recommendation = useMemo(() => generateRecommendations(answers), [answers]);

  // Allow user to toggle sample/travel size per recommended item right on the results view
  const [sizeOverrides, setSizeOverrides] = useState({});

  const resolvedItems = recommendation.items.map((item) => {
    const chosenSize = sizeOverrides[item.product.id] || item.recommendedSize;
    return {
      ...item,
      chosenSize,
      chosenPrice: item.product.sizes[chosenSize].price,
    };
  });

  const resolvedTotal = resolvedItems.reduce((sum, entry) => sum + entry.chosenPrice, 0);

  const skinLabel =
    QUIZ_OPTIONS.skinTypes.find((s) => s.id === answers.skinType)?.label || answers.skinType;
  const categoryLabel =
    QUIZ_OPTIONS.categories.find((c) => c.id === answers.category)?.label || answers.category;

  const handleAddAllToKit = () => {
    onAddRoutineToKit(
      resolvedItems.map((entry) => ({
        productId: entry.product.id,
        size: entry.chosenSize,
      }))
    );
    onOpenKitBuilder();
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      {/* Top Header */}
      <div className="flex flex-col justify-between gap-6 border-b border-[#E7E5E0] pb-8 lg:flex-row lg:items-end">
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#78816A]">
            Personalised Discovery Routine
          </p>
          <h1 className="mt-2 text-3xl font-medium tracking-tight text-[#242424]">
            Your recommended trial routine
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-[#77736D]">
            Built from your preferences: <strong className="font-medium text-[#242424]">{categoryLabel}</strong> ·{' '}
            <strong className="font-medium text-[#242424]">{skinLabel}</strong> skin · Target budget{' '}
            <strong className="font-medium text-[#242424]">{recommendation.budgetLabel}</strong>.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={onRetakeQuiz}
            className="btn-secondary inline-flex items-center gap-2 px-4 py-2.5 text-xs font-medium uppercase tracking-wider"
          >
            <RotateCcw className="h-3.5 w-3.5" strokeWidth={1.5} />
            <span>Retake Quiz</span>
          </button>
          <button
            type="button"
            onClick={handleAddAllToKit}
            className="btn-primary inline-flex items-center gap-2 px-5 py-2.5 text-xs font-medium uppercase tracking-wider"
          >
            <span>Add Routine to My Kit — ₹{resolvedTotal}</span>
            <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
          </button>
        </div>
      </div>

      {/* Active Pairing & Safety Guidance */}
      <div className="mt-8 grid gap-4 md:grid-cols-2">
        <div className="border border-[#E7E5E0] bg-white p-5">
          <div className="flex items-start gap-3">
            <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-[#78816A]" strokeWidth={1.5} />
            <div className="space-y-2 text-xs leading-relaxed text-[#77736D]">
              <p className="font-semibold uppercase tracking-wider text-[#242424]">
                Safe Usage &amp; Layering Notes
              </p>
              {recommendation.pairingNotes.length > 0 ? (
                recommendation.pairingNotes.map((note, idx) => <p key={idx}>{note}</p>)
              ) : (
                <p>
                  Introduce one new product every 3–4 days so you can observe clearly how your skin
                  or scalp responds before adding the next step.
                </p>
              )}
            </div>
          </div>
        </div>

        <div className="border border-[#E7E5E0] bg-[#E9E3D9]/55 p-5">
          <div className="flex items-start gap-3">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#78816A]" strokeWidth={1.5} />
            <div className="space-y-2 text-xs leading-relaxed text-[#242424]">
              <p className="font-semibold uppercase tracking-wider">
                Patch Testing &amp; Realistic Expectations
              </p>
              <p className="text-[#77736D]">
                Patch test each new product for 24 hours before full application. Sample and travel
                minis help evaluate texture, comfort, and tolerance—cosmetic formulations do not
                deliver guaranteed or overnight medical results.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Recommended Routine Cards in Usage Order */}
      <div className="mt-10 space-y-6">
        {resolvedItems.map((entry, index) => {
          const { product, chosenSize, chosenPrice, reason } = entry;
          const inKitItem = kitItems.find((k) => k.productId === product.id);
          const inTrials = trials.some((t) => t.productId === product.id);

          return (
            <div
              key={product.id}
              className="grid gap-6 border border-[#E7E5E0] bg-white p-6 md:grid-cols-12"
            >
              {/* Image */}
              <div className="md:col-span-3">
                <div className="aspect-square overflow-hidden border border-[#E7E5E0] bg-[#FAF9F6]">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>

              {/* Details */}
              <div className="flex flex-col justify-between md:col-span-6">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span className="bg-[#E9E3D9] px-2.5 py-0.5 font-medium text-[#242424]">
                      Routine #{index + 1} · {product.applicationOrder}
                    </span>
                    <span className="text-[#77736D]">{product.timeOfDay}</span>
                  </div>

                  <h2 className="mt-3 text-xl font-medium text-[#242424]">{product.name}</h2>
                  <p className="mt-1.5 text-sm text-[#78816A]">{reason}</p>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#77736D]">
                    <strong className="font-medium text-[#242424]">Purpose: </strong>
                    {product.purpose}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-[#77736D]">
                    <strong className="font-medium text-[#242424]">How to use: </strong>
                    {product.howToUse}
                  </p>
                </div>

                <div className="mt-4 flex flex-wrap items-center gap-4 border-t border-[#E7E5E0] pt-4 text-xs">
                  <button
                    type="button"
                    onClick={() => onInspectProduct(product)}
                    className="inline-flex items-center gap-1.5 font-medium text-[#242424] underline decoration-[#E7E5E0] underline-offset-4 hover:decoration-[#242424]"
                  >
                    <Info className="h-3.5 w-3.5 text-[#78816A]" strokeWidth={1.5} />
                    <span>View ingredients, warnings &amp; full-size info</span>
                  </button>
                </div>
              </div>

              {/* Size selector & Actions */}
              <div className="flex flex-col justify-between border-t border-[#E7E5E0] pt-4 md:col-span-3 md:border-l md:border-t-0 md:pl-6 md:pt-0">
                <div>
                  <span className="text-[11px] font-medium uppercase tracking-wider text-[#77736D]">
                    Available Mini Sizes
                  </span>
                  <div className="mt-2 grid grid-cols-2 gap-2">
                    {(['sample', 'travel']).map((sz) => {
                      const opt = product.sizes[sz];
                      const active = chosenSize === sz;
                      return (
                        <button
                          key={sz}
                          type="button"
                          onClick={() =>
                            setSizeOverrides((prev) => ({ ...prev, [product.id]: sz }))
                          }
                          className={`border px-2.5 py-2 text-left text-xs transition-colors ${
                            active
                              ? 'border-[#242424] bg-[#E9E3D9]'
                              : 'border-[#E7E5E0] bg-[#FAF9F6] hover:border-[#77736D]'
                          }`}
                        >
                          <span className="block font-medium capitalize text-[#242424]">
                            {sz}
                          </span>
                          <span className="block text-[11px] text-[#77736D]">
                            {opt.label} · ₹{opt.price}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  <div className="mt-4">
                    <span className="block text-[11px] text-[#77736D]">
                      Illustrative prototype price
                    </span>
                    <span className="text-xl font-medium text-[#242424]">₹{chosenPrice}</span>
                    <span className="ml-1.5 text-xs text-[#77736D]">
                      ({product.sizes[chosenSize].duration})
                    </span>
                  </div>
                </div>

                <div className="mt-5 space-y-2">
                  <button
                    type="button"
                    onClick={() => onAddToKit(product.id, chosenSize)}
                    className="btn-primary flex w-full items-center justify-center gap-1.5 px-3 py-2.5 text-xs font-medium uppercase tracking-wider"
                  >
                    {inKitItem ? (
                      <>
                        <Check className="h-3.5 w-3.5" strokeWidth={1.75} />
                        <span>
                          {inKitItem.size === chosenSize
                            ? 'In Kit'
                            : `Switch to ${chosenSize}`}
                        </span>
                      </>
                    ) : (
                      <span>Add to Kit</span>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => onAddToTrials(product.id, chosenSize)}
                    className="btn-secondary flex w-full items-center justify-center gap-1.5 px-3 py-2 text-xs font-medium uppercase tracking-wider"
                  >
                    <ClipboardCheck className="h-3.5 w-3.5" strokeWidth={1.5} />
                    <span>{inTrials ? 'In My Trials' : 'Save to Trials'}</span>
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Ready for full size note */}
      <div className="mt-10 flex flex-col items-start justify-between gap-4 border border-[#E7E5E0] bg-white p-6 sm:flex-row sm:items-center">
        <div>
          <h3 className="text-base font-medium text-[#242424]">
            Curious about full-sized products?
          </h3>
          <p className="mt-1 text-xs leading-relaxed text-[#77736D]">
            Use your sample or travel kit for 1–3 weeks, log comfort in My Trials, and explore
            full-size formats only once you know the formulation suits your routine.
          </p>
        </div>
        <button
          type="button"
          onClick={handleAddAllToKit}
          className="btn-olive shrink-0 px-5 py-2.5 text-xs font-medium uppercase tracking-wider"
        >
          Customise in Kit Builder
        </button>
      </div>
    </div>
  );
}
