import React from 'react';

export default function Footer({ onNavigate, onOpenStoreCategory }) {
  return (
    <footer className="mt-20 border-t border-[#E7E5E0] bg-white">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="text-sm font-semibold tracking-[0.14em] text-[#242424]">
              BODYWISE <span className="font-normal text-[#78816A]">TRY FIRST</span>
            </p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#77736D]">
              A proposed product-discovery experience for Be Bodywise built around one principle:
              try formulations in sample or travel sizes before committing to full-sized bottles.
            </p>
            <p className="mt-4 text-xs leading-relaxed text-[#77736D]">
              Prototype Notice: Product sizes and prices shown are illustrative concept figures
              for consumer-experience evaluation, not existing retail listings.
            </p>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#242424]">
              Discovery
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-[#77736D]">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('quiz')}
                  className="hover:text-[#242424]"
                >
                  Find My Routine Quiz
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenStoreCategory('all')}
                  className="hover:text-[#242424]"
                >
                  Explore Mini Sizes
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('kit')}
                  className="hover:text-[#242424]"
                >
                  Build Your Own Kit
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('trials')}
                  className="hover:text-[#242424]"
                >
                  My Trials Tracker
                </button>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#242424]">
              Responsible Formulation Use
            </h3>
            <ul className="mt-3 space-y-2 text-xs leading-relaxed text-[#77736D]">
              <li>• Always patch test new formulations for 24 hours before full application.</li>
              <li>• Introduce one active product at a time to observe skin or scalp comfort.</li>
              <li>• Cosmetic care only—no medical claims or guaranteed skincare/hair results.</li>
              <li>• Trial data is stored locally in your browser with no account required.</li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-[#E7E5E0] pt-6 text-xs text-[#77736D] sm:flex-row sm:items-center">
          <span>Bodywise Try First · Consumer Innovation Concept</span>
          <span>Sample &amp; Travel Discovery Platform</span>
        </div>
      </div>
    </footer>
  );
}
