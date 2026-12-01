import React from 'react';
import { ArrowRight, Check, Layers, Ruler, Sparkles } from 'lucide-react';
import { SUGGESTED_BUNDLES } from '../data/bundles';
import { PRODUCT_MAP } from '../data/products';

export default function HomePage({
  onStartQuiz,
  onExploreMinis,
  onLoadBundle,
  onInspectProduct,
}) {
  const pillars = [
    {
      number: '01',
      title: 'Find your match.',
      icon: Sparkles,
      body: 'Answer five quick questions about your category, skin profile, concerns, and budget—no account or personal contact details needed. Get a clear routine with usage order and ingredient notes.',
      cta: 'Take the 1-minute quiz',
      action: onStartQuiz,
    },
    {
      number: '02',
      title: 'Choose your size.',
      icon: Ruler,
      body: 'Pick Sample sizes (5–15 ml) to test texture, absorption, and skin comfort over 5–10 days, or Travel sizes (15–50 ml) for 2–3 weeks of daily evaluation or carrying on trips.',
      cta: 'Browse sample & travel sizes',
      action: () => onExploreMinis('all'),
    },
    {
      number: '03',
      title: "Upgrade when you're ready.",
      icon: Layers,
      body: 'Log start dates, texture, comfort, and suitability privately in My Trials. Move to full-sized bottles only after a formulation proves it fits your everyday routine.',
      cta: 'View discovery kits',
      action: () => {
        const el = document.getElementById('featured-kits');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      },
    },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="border-b border-[#E7E5E0] bg-[#FAF9F6]">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-12 sm:px-6 md:py-16 lg:grid-cols-12 lg:gap-14 lg:px-8 lg:py-20">
          <div className="lg:col-span-6">
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#78816A]">
              Try It Before You Commit
            </p>
            <h1 className="mt-4 text-3xl font-medium leading-[1.15] tracking-tight text-[#242424] sm:text-4xl lg:text-[44px]">
              Your next favourite product starts with a little trial.
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#77736D] sm:text-lg">
              Find what works for you before committing to the full size. Explore dermatologist-informed
              skincare, body-care, and haircare formulations in thoughtful sample and travel sizes.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <button
                type="button"
                onClick={onStartQuiz}
                className="btn-primary inline-flex items-center justify-center gap-2 px-6 py-3.5 text-xs font-medium uppercase tracking-[0.14em]"
              >
                <span>FIND MY ROUTINE</span>
                <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
              </button>
              <button
                type="button"
                onClick={() => onExploreMinis('all')}
                className="btn-secondary inline-flex items-center justify-center px-6 py-3.5 text-xs font-medium uppercase tracking-[0.14em]"
              >
                EXPLORE MINI SIZES
              </button>
            </div>

            <div className="mt-8 grid grid-cols-3 gap-4 border-t border-[#E7E5E0] pt-6 text-xs text-[#77736D]">
              <div>
                <span className="block font-medium text-[#242424]">Sample Sizes</span>
                <span className="mt-0.5 block">5 ml – 15 ml trial packs</span>
              </div>
              <div>
                <span className="block font-medium text-[#242424]">Travel Sizes</span>
                <span className="mt-0.5 block">15 ml – 50 ml compacts</span>
              </div>
              <div>
                <span className="block font-medium text-[#242424]">Clear Guidance</span>
                <span className="mt-0.5 block">Order &amp; active pairing</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="overflow-hidden border border-[#E7E5E0] bg-white">
              <img
                src="./images/hero-collection.jpg"
                alt="Minimalist sample and travel-sized skincare and personal-care bottles arranged on neutral stone"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
            <p className="mt-2.5 text-right text-[11px] text-[#77736D]">
              Proposed discovery formats · Sample &amp; travel minis on neutral stone
            </p>
          </div>
        </div>
      </section>

      {/* Three Core Pillars */}
      <section className="border-b border-[#E7E5E0] bg-white">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          <div className="max-w-2xl">
            <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#78816A]">
              How Try First Works
            </p>
            <h2 className="mt-2 text-2xl font-medium tracking-tight text-[#242424] sm:text-3xl">
              Designed to take the guesswork out of buying full sizes.
            </h2>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {pillars.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.number}
                  className="flex flex-col justify-between border border-[#E7E5E0] bg-[#FAF9F6] p-6"
                >
                  <div>
                    <div className="flex items-center justify-between border-b border-[#E7E5E0] pb-4">
                      <span className="text-xs font-medium tracking-widest text-[#77736D]">
                        {pillar.number}
                      </span>
                      <Icon className="h-4 w-4 text-[#78816A]" strokeWidth={1.5} />
                    </div>
                    <h3 className="mt-5 text-xl font-medium text-[#242424]">{pillar.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#77736D]">{pillar.body}</p>
                  </div>

                  <button
                    type="button"
                    onClick={pillar.action}
                    className="mt-6 inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-wider text-[#242424] hover:text-[#78816A]"
                  >
                    <span>{pillar.cta}</span>
                    <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Discovery Kits */}
      <section id="featured-kits" className="bg-[#FAF9F6]">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#78816A]">
                Featured Discovery Kits
              </p>
              <h2 className="mt-2 text-2xl font-medium tracking-tight text-[#242424] sm:text-3xl">
                Curated starting points you can customise freely.
              </h2>
            </div>
            <p className="text-xs text-[#77736D]">
              Prices shown are illustrative prototype totals.
            </p>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {SUGGESTED_BUNDLES.map((bundle) => {
              const bundleProducts = bundle.items.map((item) => ({
                ...item,
                product: PRODUCT_MAP[item.productId],
              }));
              const total = bundleProducts.reduce(
                (sum, entry) => sum + entry.product.sizes[entry.size].price,
                0
              );

              return (
                <div
                  key={bundle.id}
                  className="flex flex-col justify-between border border-[#E7E5E0] bg-white p-6"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="inline-block bg-[#E9E3D9] px-2.5 py-1 text-[11px] font-medium uppercase tracking-wider text-[#242424]">
                        {bundle.badge}
                      </span>
                      <span className="text-xs text-[#77736D]">
                        {bundleProducts.length} minis
                      </span>
                    </div>

                    <h3 className="mt-4 text-lg font-medium tracking-wide text-[#242424]">
                      {bundle.name}
                    </h3>
                    <p className="mt-1 text-xs font-medium text-[#78816A]">{bundle.tagline}</p>
                    <p className="mt-3 text-sm leading-relaxed text-[#77736D]">
                      {bundle.description}
                    </p>

                    <div className="mt-5 border-t border-[#E7E5E0] pt-4">
                      <p className="text-[11px] font-medium uppercase tracking-wider text-[#77736D]">
                        Included Formulations
                      </p>
                      <ul className="mt-2.5 space-y-2">
                        {bundleProducts.map(({ product, size }) => (
                          <li
                            key={product.id}
                            className="flex items-center justify-between text-xs"
                          >
                            <button
                              type="button"
                              onClick={() => onInspectProduct(product)}
                              className="flex items-center gap-2 text-left text-[#242424] hover:text-[#78816A]"
                            >
                              <Check className="h-3.5 w-3.5 text-[#78816A]" strokeWidth={1.75} />
                              <span>{product.name}</span>
                            </button>
                            <span className="text-[#77736D]">
                              {product.sizes[size].label} {size}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="mt-6 border-t border-[#E7E5E0] pt-5">
                    <div className="flex items-baseline justify-between">
                      <div>
                        <span className="block text-[11px] uppercase tracking-wider text-[#77736D]">
                          Illustrative Kit Total
                        </span>
                        <span className="text-xl font-medium text-[#242424]">₹{total}</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => onLoadBundle(bundle)}
                        className="btn-primary px-4 py-2.5 text-xs font-medium uppercase tracking-wider"
                      >
                        Customise Kit
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
