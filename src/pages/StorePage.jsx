import React, { useState } from 'react';
import { Check, Info } from 'lucide-react';
import { CATEGORIES, PRODUCTS } from '../data/products';

function MiniProductCard({ product, inKitItem, onAddToKit, onInspectProduct }) {
  const [selectedSize, setSelectedSize] = useState(inKitItem?.size || 'sample');
  const activeOption = product.sizes[selectedSize];

  return (
    <article className="flex flex-col justify-between border border-[#E7E5E0] bg-white">
      <div>
        <button
          type="button"
          onClick={() => onInspectProduct(product)}
          className="block w-full overflow-hidden border-b border-[#E7E5E0] bg-[#FAF9F6]"
        >
          <img
            src={product.image}
            alt={product.name}
            className="aspect-square w-full object-cover transition-transform duration-300 hover:scale-[1.02]"
          />
        </button>

        <div className="p-5">
          <div className="flex items-center justify-between text-[11px] uppercase tracking-wider text-[#77736D]">
            <span>{product.categoryLabel}</span>
            <span>{product.applicationOrder}</span>
          </div>

          <h3 className="mt-2 text-lg font-medium text-[#242424]">
            <button
              type="button"
              onClick={() => onInspectProduct(product)}
              className="text-left hover:text-[#78816A]"
            >
              {product.name}
            </button>
          </h3>

          <p className="mt-2 text-xs leading-relaxed text-[#77736D]">
            {product.shortDescription}
          </p>

          {/* Size Selector */}
          <div className="mt-4 grid grid-cols-2 gap-2">
            {(['sample', 'travel']).map((sizeKey) => {
              const opt = product.sizes[sizeKey];
              const isSelected = selectedSize === sizeKey;
              return (
                <button
                  key={sizeKey}
                  type="button"
                  onClick={() => setSelectedSize(sizeKey)}
                  className={`border px-2.5 py-2 text-left transition-colors ${
                    isSelected
                      ? 'border-[#242424] bg-[#E9E3D9]'
                      : 'border-[#E7E5E0] bg-[#FAF9F6] hover:border-[#77736D]'
                  }`}
                >
                  <span className="block text-[11px] font-medium uppercase tracking-wide text-[#242424]">
                    {sizeKey} · {opt.label}
                  </span>
                  <span className="mt-0.5 block text-[11px] text-[#77736D]">
                    ₹{opt.price} ({opt.duration})
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="border-t border-[#E7E5E0] px-5 py-4">
        <div className="flex items-baseline justify-between">
          <div>
            <span className="block text-[11px] text-[#77736D]">Illustrative price</span>
            <span className="text-lg font-medium text-[#242424]">₹{activeOption.price}</span>
            <span className="ml-1 text-xs text-[#77736D]">/ {activeOption.label}</span>
          </div>

          <button
            type="button"
            onClick={() => onInspectProduct(product)}
            className="inline-flex items-center gap-1 text-xs text-[#77736D] hover:text-[#242424]"
          >
            <Info className="h-3.5 w-3.5" strokeWidth={1.5} />
            <span>Usage &amp; Actives</span>
          </button>
        </div>

        <button
          type="button"
          onClick={() => onAddToKit(product.id, selectedSize)}
          className={`mt-3 flex w-full items-center justify-center gap-1.5 px-4 py-2.5 text-xs font-medium uppercase tracking-wider transition-colors ${
            inKitItem && inKitItem.size === selectedSize
              ? 'border border-[#78816A] bg-[#78816A] text-[#FAF9F6]'
              : 'btn-primary'
          }`}
        >
          {inKitItem ? (
            <>
              <Check className="h-3.5 w-3.5" strokeWidth={1.75} />
              <span>
                {inKitItem.size === selectedSize
                  ? 'Added to Kit'
                  : `Update Kit (${selectedSize})`}
              </span>
            </>
          ) : (
            <span>Add to Kit</span>
          )}
        </button>
      </div>
    </article>
  );
}

export default function StorePage({
  activeCategory,
  kitItems,
  onSelectCategory,
  onAddToKit,
  onInspectProduct,
  onOpenKitBuilder,
}) {
  const sectionsToRender =
    activeCategory === 'all'
      ? ['face', 'body', 'hair']
      : [activeCategory];

  const categoryTitles = {
    face: 'Face Care',
    body: 'Body Care',
    hair: 'Hair Care',
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      {/* Store Header */}
      <div className="flex flex-col justify-between gap-6 border-b border-[#E7E5E0] pb-8 lg:flex-row lg:items-end">
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#78816A]">
            Mini Product Catalogue
          </p>
          <h1 className="mt-2 text-3xl font-medium tracking-tight text-[#242424]">
            Explore Sample &amp; Travel Sizes
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#77736D]">
            Evaluate formulation texture, comfort, and daily routine compatibility before choosing
            full-sized bottles. Sizes and prices shown are proposed concept specifications.
          </p>
        </div>

        <button
          type="button"
          onClick={onOpenKitBuilder}
          className="btn-secondary shrink-0 px-5 py-2.5 text-xs font-medium uppercase tracking-wider"
        >
          Go to Kit Builder ({kitItems.length})
        </button>
      </div>

      {/* Size Distinction Banner */}
      <div className="mt-8 grid gap-4 md:grid-cols-2">
        <div className="border border-[#E7E5E0] bg-white p-5">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#242424]">
            Sample Size (5 ml – 15 ml)
          </p>
          <p className="mt-1.5 text-xs leading-relaxed text-[#77736D]">
            Small quantities intended to help you patch test and evaluate skin or scalp feel over
            5–10 days before committing to a full size.
          </p>
        </div>
        <div className="border border-[#E7E5E0] bg-white p-5">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#242424]">
            Travel Size (15 ml – 50 ml)
          </p>
          <p className="mt-1.5 text-xs leading-relaxed text-[#77736D]">
            Convenient smaller packaging built for carrying products while travelling or running a
            longer 2–3 week routine test.
          </p>
        </div>
      </div>

      {/* Category Filter Tabs */}
      <div className="mt-8 flex flex-wrap gap-2 border-b border-[#E7E5E0] pb-4">
        {CATEGORIES.map((cat) => {
          const active = activeCategory === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => onSelectCategory(cat.id)}
              className={`border px-4 py-2 text-xs font-medium uppercase tracking-wider transition-colors ${
                active
                  ? 'border-[#242424] bg-[#242424] text-[#FAF9F6]'
                  : 'border-[#E7E5E0] bg-white text-[#77736D] hover:border-[#242424] hover:text-[#242424]'
              }`}
            >
              {cat.label}
            </button>
          );
        })}
      </div>

      {/* Categorised Product Grid */}
      <div className="mt-10 space-y-14">
        {sectionsToRender.map((catId) => {
          const list = PRODUCTS.filter((p) => p.category === catId);
          return (
            <section key={catId}>
              <div className="mb-6 flex items-baseline justify-between border-b border-[#E7E5E0] pb-3">
                <h2 className="text-xl font-medium text-[#242424]">
                  {categoryTitles[catId]}
                </h2>
                <span className="text-xs text-[#77736D]">{list.length} products</span>
              </div>

              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {list.map((product) => (
                  <MiniProductCard
                    key={product.id}
                    product={product}
                    inKitItem={kitItems.find((k) => k.productId === product.id)}
                    onAddToKit={onAddToKit}
                    onInspectProduct={onInspectProduct}
                  />
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
