import React, { useEffect, useState } from 'react';
import { AlertCircle, Check, ClipboardCheck, ShieldAlert, X } from 'lucide-react';

export default function ProductDetailModal({
  product,
  inKitItem,
  inTrials,
  onClose,
  onAddToKit,
  onAddToTrials,
}) {
  const [selectedSize, setSelectedSize] = useState(inKitItem?.size || 'sample');

  useEffect(() => {
    if (product) {
      setSelectedSize(inKitItem?.size || 'sample');
    }
  }, [product, inKitItem]);

  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [onClose]);

  if (!product) return null;

  const sizeInfo = product.sizes[selectedSize];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#242424]/45 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
      onClick={onClose}
    >
      <div
        className="max-h-[90vh] w-full max-w-3xl overflow-y-auto border border-[#E7E5E0] bg-[#FAF9F6]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-[#E7E5E0] bg-[#FAF9F6] px-6 py-4">
          <span className="text-xs font-medium uppercase tracking-wider text-[#78816A]">
            {product.categoryLabel} · Formulation &amp; Usage Guide
          </span>
          <button
            type="button"
            onClick={onClose}
            className="rounded-sm border border-[#E7E5E0] bg-white p-1.5 text-[#242424] hover:border-[#242424]"
            aria-label="Close product details"
          >
            <X className="h-4 w-4" strokeWidth={1.5} />
          </button>
        </div>

        <div className="grid gap-8 p-6 md:grid-cols-12">
          {/* Left column: Image + Size & Actions */}
          <div className="md:col-span-5">
            <div className="aspect-square overflow-hidden border border-[#E7E5E0] bg-white">
              <img
                src={product.image}
                alt={product.name}
                className="h-full w-full object-cover"
              />
            </div>

            <div className="mt-5 border border-[#E7E5E0] bg-white p-4">
              <p className="text-xs font-medium uppercase tracking-wider text-[#77736D]">
                Select Mini Format
              </p>
              <div className="mt-2.5 grid grid-cols-2 gap-2">
                {(['sample', 'travel']).map((sizeKey) => {
                  const opt = product.sizes[sizeKey];
                  const active = selectedSize === sizeKey;
                  return (
                    <button
                      key={sizeKey}
                      type="button"
                      onClick={() => setSelectedSize(sizeKey)}
                      className={`border px-3 py-2.5 text-left transition-colors ${
                        active
                          ? 'border-[#242424] bg-[#E9E3D9]'
                          : 'border-[#E7E5E0] bg-white hover:border-[#77736D]'
                      }`}
                    >
                      <span className="block text-xs font-medium uppercase tracking-wide text-[#242424]">
                        {sizeKey === 'sample' ? 'Sample' : 'Travel'} · {opt.label}
                      </span>
                      <span className="mt-0.5 block text-xs text-[#77736D]">
                        ₹{opt.price} · {opt.duration}
                      </span>
                    </button>
                  );
                })}
              </div>

              <p className="mt-3 text-[11px] text-[#77736D]">
                Illustrative prototype price: ₹{sizeInfo.price} ({sizeInfo.label} {selectedSize})
              </p>

              <div className="mt-4 flex flex-col gap-2">
                <button
                  type="button"
                  onClick={() => onAddToKit(product.id, selectedSize)}
                  className="btn-primary flex w-full items-center justify-center gap-2 px-4 py-2.5 text-xs font-medium uppercase tracking-wider"
                >
                  {inKitItem ? (
                    <>
                      <Check className="h-4 w-4" strokeWidth={1.5} />
                      <span>
                        {inKitItem.size === selectedSize
                          ? 'In Your Kit'
                          : `Update Kit to ${selectedSize === 'sample' ? 'Sample' : 'Travel'}`}
                      </span>
                    </>
                  ) : (
                    <span>Add to Kit — ₹{sizeInfo.price}</span>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => onAddToTrials(product.id, selectedSize)}
                  className="btn-secondary flex w-full items-center justify-center gap-2 px-4 py-2.5 text-xs font-medium uppercase tracking-wider"
                >
                  <ClipboardCheck className="h-4 w-4" strokeWidth={1.5} />
                  <span>{inTrials ? 'Saved in My Trials' : 'Save to My Trials'}</span>
                </button>
              </div>
            </div>
          </div>

          {/* Right column: Detailed consumer-confidence information */}
          <div className="space-y-5 md:col-span-7">
            <div>
              <h2 id="product-modal-title" className="text-2xl font-medium text-[#242424]">
                {product.name}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#77736D]">{product.purpose}</p>
            </div>

            <div className="grid grid-cols-2 gap-3 border-y border-[#E7E5E0] py-4 text-xs">
              <div>
                <span className="block uppercase tracking-wider text-[#77736D]">
                  Application Order
                </span>
                <span className="mt-1 block font-medium text-[#242424]">
                  {product.applicationOrder}
                </span>
              </div>
              <div>
                <span className="block uppercase tracking-wider text-[#77736D]">
                  When to Use
                </span>
                <span className="mt-1 block font-medium text-[#242424]">{product.timeOfDay}</span>
              </div>
            </div>

            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[#242424]">
                Key Ingredients Explained Simply
              </h3>
              <div className="mt-2.5 space-y-2.5">
                {product.keyIngredients.map((ing) => (
                  <div key={ing.name} className="border border-[#E7E5E0] bg-white p-3">
                    <p className="text-xs font-medium text-[#242424]">{ing.name}</p>
                    <p className="mt-1 text-xs leading-relaxed text-[#77736D]">
                      {ing.explanation}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[#242424]">
                How to Use
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#77736D]">{product.howToUse}</p>
            </div>

            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[#242424]">
                Suitability &amp; Realistic Expectations
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#77736D]">
                <strong className="font-medium text-[#242424]">Best for: </strong>
                {product.suitability}
              </p>
              <p className="mt-2 text-xs leading-relaxed text-[#77736D]">
                <strong className="font-medium text-[#242424]">What to expect from a trial: </strong>
                {product.realisticExpectations}
              </p>
            </div>

            <div className="space-y-2.5 border border-[#E7E5E0] bg-[#E9E3D9]/55 p-4 text-xs leading-relaxed text-[#242424]">
              <div className="flex items-start gap-2">
                <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-[#78816A]" strokeWidth={1.5} />
                <p>
                  <strong>Caution &amp; Layering: </strong>
                  {product.warnings}
                </p>
              </div>
              <div className="flex items-start gap-2">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#78816A]" strokeWidth={1.5} />
                <p>
                  <strong>Patch-Test Reminder: </strong>
                  {product.patchTestNote}
                </p>
              </div>
            </div>

            <div className="border-t border-[#E7E5E0] pt-4 text-xs text-[#77736D]">
              <span className="font-medium text-[#242424]">When you&apos;re ready for full size: </span>
              {product.fullSizeContext}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
