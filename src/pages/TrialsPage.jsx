import React, { useState } from 'react';
import {
  CheckCircle2,
  Info,
  Plus,
  RotateCcw,
  Trash2,
} from 'lucide-react';
import { PRODUCT_MAP, PRODUCTS } from '../data/products';

const SUITABILITY_OPTIONS = [
  { id: 'suited', label: 'Suited me' },
  { id: 'testing', label: 'Still testing' },
  { id: 'did-not-suit', label: 'Did not suit' },
];

function RatingSelector({ label, value, onChange }) {
  return (
    <div>
      <div className="flex items-center justify-between text-xs">
        <span className="font-medium text-[#242424]">{label}</span>
        <span className="text-[#77736D]">{value ? `${value} / 5` : 'Not rated'}</span>
      </div>
      <div className="mt-1.5 grid grid-cols-5 gap-1.5">
        {[1, 2, 3, 4, 5].map((num) => (
          <button
            key={num}
            type="button"
            onClick={() => onChange(num)}
            className={`border py-1.5 text-xs font-medium transition-colors ${
              value === num
                ? 'border-[#242424] bg-[#242424] text-[#FAF9F6]'
                : 'border-[#E7E5E0] bg-[#FAF9F6] text-[#242424] hover:border-[#77736D]'
            }`}
          >
            {num}
          </button>
        ))}
      </div>
    </div>
  );
}

export default function TrialsPage({
  trials,
  onAddTrial,
  onUpdateTrial,
  onRemoveTrial,
  onResetDemoTrials,
  onInspectProduct,
  onGoToStore,
}) {
  const [quickProductId, setQuickProductId] = useState(PRODUCTS[0].id);
  const [quickSize, setQuickSize] = useState('sample');

  const readyForFullSize = trials.filter((t) => t.readyForFullSize);

  const handleQuickAdd = (e) => {
    e.preventDefault();
    onAddTrial(quickProductId, quickSize);
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="flex flex-col justify-between gap-6 border-b border-[#E7E5E0] pb-8 lg:flex-row lg:items-end">
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#78816A]">
            My Trials · Personal Experience Tracker
          </p>
          <h1 className="mt-2 text-3xl font-medium tracking-tight text-[#242424]">
            Track how each product feels before buying full size
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#77736D]">
            Your trial log is saved locally in your browser—no account registration required.
            Record start dates, texture, comfort, and private notes as you test.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {trials.length > 0 && (
            <button
              type="button"
              onClick={onResetDemoTrials}
              className="inline-flex items-center gap-1.5 border border-[#E7E5E0] bg-white px-3.5 py-2 text-xs text-[#77736D] hover:border-[#242424] hover:text-[#242424]"
            >
              <RotateCcw className="h-3.5 w-3.5" strokeWidth={1.5} />
              <span>Clear All Trials</span>
            </button>
          )}
          <button
            type="button"
            onClick={onGoToStore}
            className="btn-secondary px-4 py-2 text-xs font-medium uppercase tracking-wider"
          >
            Browse Mini Store
          </button>
        </div>
      </div>

      {/* Quick Add Bar */}
      <form
        onSubmit={handleQuickAdd}
        className="mt-8 flex flex-col gap-3 border border-[#E7E5E0] bg-white p-5 sm:flex-row sm:items-end"
      >
        <div className="flex-1">
          <label
            htmlFor="quick-trial-product"
            className="block text-xs font-medium uppercase tracking-wider text-[#77736D]"
          >
            Add a Product to Your Trial Log
          </label>
          <select
            id="quick-trial-product"
            value={quickProductId}
            onChange={(e) => setQuickProductId(e.target.value)}
            className="mt-1.5 w-full border border-[#E7E5E0] bg-[#FAF9F6] px-3 py-2.5 text-sm text-[#242424] focus:border-[#242424] focus:outline-none"
          >
            {PRODUCTS.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name} ({p.categoryLabel})
              </option>
            ))}
          </select>
        </div>

        <div className="sm:w-44">
          <label
            htmlFor="quick-trial-size"
            className="block text-xs font-medium uppercase tracking-wider text-[#77736D]"
          >
            Pack Format
          </label>
          <select
            id="quick-trial-size"
            value={quickSize}
            onChange={(e) => setQuickSize(e.target.value)}
            className="mt-1.5 w-full border border-[#E7E5E0] bg-[#FAF9F6] px-3 py-2.5 text-sm text-[#242424] focus:border-[#242424] focus:outline-none"
          >
            <option value="sample">Sample Size</option>
            <option value="travel">Travel Size</option>
          </select>
        </div>

        <button
          type="submit"
          className="btn-primary inline-flex items-center justify-center gap-1.5 px-5 py-2.5 text-xs font-medium uppercase tracking-wider"
        >
          <Plus className="h-3.5 w-3.5" strokeWidth={1.75} />
          <span>Add to Trials</span>
        </button>
      </form>

      {/* Summary Strip */}
      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        <div className="border border-[#E7E5E0] bg-white p-4">
          <span className="text-[11px] uppercase tracking-wider text-[#77736D]">
            Products Tracked
          </span>
          <p className="mt-1 text-2xl font-medium text-[#242424]">{trials.length}</p>
        </div>
        <div className="border border-[#E7E5E0] bg-white p-4">
          <span className="text-[11px] uppercase tracking-wider text-[#77736D]">
            Confirmed Suitable
          </span>
          <p className="mt-1 text-2xl font-medium text-[#242424]">
            {trials.filter((t) => t.suitability === 'suited').length}
          </p>
        </div>
        <div className="border border-[#E7E5E0] bg-white p-4">
          <span className="text-[11px] uppercase tracking-wider text-[#77736D]">
            Ready for Full Size
          </span>
          <p className="mt-1 text-2xl font-medium text-[#78816A]">
            {readyForFullSize.length}
          </p>
        </div>
      </div>

      {/* Trials List */}
      {trials.length === 0 ? (
        <div className="mt-10 border border-[#E7E5E0] bg-white p-12 text-center">
          <p className="text-base font-medium text-[#242424]">
            No products in your trial tracker yet.
          </p>
          <p className="mx-auto mt-2 max-w-md text-xs leading-relaxed text-[#77736D]">
            Add products using the selector above, or save your personalised routine from the
            Kit Builder to begin tracking start dates and skin comfort.
          </p>
        </div>
      ) : (
        <div className="mt-8 space-y-6">
          {trials.map((trial) => {
            const product = PRODUCT_MAP[trial.productId];
            if (!product) return null;
            const sizeMeta = product.sizes[trial.size || 'sample'];

            return (
              <div
                key={trial.productId}
                className="grid gap-6 border border-[#E7E5E0] bg-white p-6 lg:grid-cols-12"
              >
                {/* Left: Product Info */}
                <div className="flex gap-4 lg:col-span-4">
                  <button
                    type="button"
                    onClick={() => onInspectProduct(product)}
                    className="h-24 w-24 shrink-0 overflow-hidden border border-[#E7E5E0] bg-[#FAF9F6]"
                  >
                    <img
                      src={product.image}
                      alt={product.name}
                      className="h-full w-full object-cover"
                    />
                  </button>
                  <div className="min-w-0 flex-1">
                    <span className="text-[11px] uppercase tracking-wider text-[#78816A]">
                      {product.categoryLabel} · {sizeMeta.label} {trial.size || 'sample'}
                    </span>
                    <h2 className="mt-1 text-lg font-medium text-[#242424]">
                      {product.name}
                    </h2>
                    <p className="mt-1 text-xs text-[#77736D]">{product.applicationOrder}</p>
                    <div className="mt-3 flex flex-wrap items-center gap-3 text-xs">
                      <button
                        type="button"
                        onClick={() => onInspectProduct(product)}
                        className="inline-flex items-center gap-1 text-[#242424] underline decoration-[#E7E5E0] underline-offset-4 hover:decoration-[#242424]"
                      >
                        <Info className="h-3.5 w-3.5 text-[#78816A]" strokeWidth={1.5} />
                        <span>Usage guide</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => onRemoveTrial(trial.productId)}
                        className="inline-flex items-center gap-1 text-[#77736D] hover:text-[#242424]"
                      >
                        <Trash2 className="h-3.5 w-3.5" strokeWidth={1.5} />
                        <span>Remove</span>
                      </button>
                    </div>
                  </div>
                </div>

                {/* Middle: Dates, Texture & Comfort, Suitability */}
                <div className="space-y-4 lg:col-span-4">
                  <div>
                    <label
                      htmlFor={`start-date-${trial.productId}`}
                      className="block text-xs font-medium text-[#242424]"
                    >
                      Started Using On
                    </label>
                    <input
                      id={`start-date-${trial.productId}`}
                      type="date"
                      value={trial.startDate || ''}
                      onChange={(e) =>
                        onUpdateTrial(trial.productId, { startDate: e.target.value })
                      }
                      className="mt-1.5 w-full border border-[#E7E5E0] bg-[#FAF9F6] px-3 py-2 text-xs text-[#242424] focus:border-[#242424] focus:outline-none"
                    />
                  </div>

                  <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
                    <RatingSelector
                      label="Texture Rating"
                      value={trial.textureRating}
                      onChange={(val) =>
                        onUpdateTrial(trial.productId, { textureRating: val })
                      }
                    />
                    <RatingSelector
                      label="Comfort Rating"
                      value={trial.comfortRating}
                      onChange={(val) =>
                        onUpdateTrial(trial.productId, { comfortRating: val })
                      }
                    />
                  </div>

                  <div>
                    <span className="block text-xs font-medium text-[#242424]">
                      Did it suit you?
                    </span>
                    <div className="mt-1.5 grid grid-cols-3 gap-1.5">
                      {SUITABILITY_OPTIONS.map((opt) => (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() =>
                            onUpdateTrial(trial.productId, { suitability: opt.id })
                          }
                          className={`border px-2 py-2 text-[11px] font-medium transition-colors ${
                            trial.suitability === opt.id
                              ? 'border-[#242424] bg-[#E9E3D9] text-[#242424]'
                              : 'border-[#E7E5E0] bg-[#FAF9F6] text-[#77736D] hover:text-[#242424]'
                          }`}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Right: Private Note + Full Size Readiness */}
                <div className="flex flex-col justify-between space-y-4 lg:col-span-4">
                  <div>
                    <label
                      htmlFor={`note-${trial.productId}`}
                      className="block text-xs font-medium text-[#242424]"
                    >
                      Private Note
                    </label>
                    <textarea
                      id={`note-${trial.productId}`}
                      rows={3}
                      value={trial.note || ''}
                      onChange={(e) =>
                        onUpdateTrial(trial.productId, { note: e.target.value })
                      }
                      placeholder="E.g., Absorbed well under sunscreen, no dryness after 5 days..."
                      className="mt-1.5 w-full border border-[#E7E5E0] bg-[#FAF9F6] p-2.5 text-xs text-[#242424] placeholder:text-[#77736D]/70 focus:border-[#242424] focus:outline-none"
                    />
                  </div>

                  <div className="border-t border-[#E7E5E0] pt-4">
                    <button
                      type="button"
                      onClick={() =>
                        onUpdateTrial(trial.productId, {
                          readyForFullSize: !trial.readyForFullSize,
                        })
                      }
                      className={`flex w-full items-center justify-between border px-3.5 py-2.5 text-xs font-medium transition-colors ${
                        trial.readyForFullSize
                          ? 'border-[#78816A] bg-[#78816A] text-[#FAF9F6]'
                          : 'border-[#E7E5E0] bg-[#FAF9F6] text-[#242424] hover:border-[#242424]'
                      }`}
                    >
                      <span>Would purchase in full size</span>
                      <CheckCircle2 className="h-4 w-4" strokeWidth={1.75} />
                    </button>

                    {trial.readyForFullSize && (
                      <div className="mt-2.5 border border-[#E7E5E0] bg-[#E9E3D9]/55 p-3 text-[11px] leading-relaxed text-[#242424]">
                        <p className="font-medium">Ready to explore full size:</p>
                        <p className="mt-0.5 text-[#77736D]">{product.fullSizeContext}</p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
