import React, { useMemo, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  Check,
  ClipboardCheck,
  Info,
  Plus,
  ShieldAlert,
  Trash2,
} from 'lucide-react';
import { SUGGESTED_BUNDLES } from '../data/bundles';
import { CATEGORIES, PRODUCT_MAP, PRODUCTS } from '../data/products';

export default function KitBuilderPage({
  kitItems,
  activeBundleName,
  onLoadBundle,
  onAddToKit,
  onUpdateKitSize,
  onRemoveFromKit,
  onClearKit,
  onSaveKitToTrials,
  onInspectProduct,
  onOpenTrials,
}) {
  const [filterCat, setFilterCat] = useState('all');
  const [pendingSizes, setPendingSizes] = useState({});
  const [kitConfirmed, setKitConfirmed] = useState(false);

  const visibleProducts = useMemo(() => {
    if (filterCat === 'all') return PRODUCTS;
    return PRODUCTS.filter((p) => p.category === filterCat);
  }, [filterCat]);

  const enrichedKit = useMemo(() => {
    return kitItems
      .map((item) => {
        const product = PRODUCT_MAP[item.productId];
        if (!product) return null;
        return {
          ...item,
          product,
          unitPrice: product.sizes[item.size].price,
          sizeLabel: product.sizes[item.size].label,
          duration: product.sizes[item.size].duration,
        };
      })
      .filter(Boolean)
      .sort((a, b) => a.product.orderRank - b.product.orderRank);
  }, [kitItems]);

  const totalPrice = enrichedKit.reduce((sum, entry) => sum + entry.unitPrice, 0);

  // Detect active ingredient combinations inside the user's custom kit
  const activeNotices = useMemo(() => {
    const groups = enrichedKit.map((e) => e.product.activeGroup).filter(Boolean);
    const notes = [];
    if (groups.includes('exfoliant-face') && groups.includes('niacinamide')) {
      notes.push(
        'Your kit pairs Salicylic Acid Face Wash with Niacinamide Serum. Introduce them 3–4 days apart—use Salicylic Acid in the evening and Niacinamide in the morning.'
      );
    }
    if (
      groups.includes('exfoliant-face') &&
      !enrichedKit.some((e) => e.product.id === 'sunscreen')
    ) {
      notes.push(
        'You selected an exfoliating face wash without Sunscreen. Consider adding Sunscreen (10 ml sample) for daytime UV protection.'
      );
    }
    if (groups.includes('exfoliant-body') && groups.includes('urea')) {
      notes.push(
        'Use Salicylic Acid Body Wash only 3–4 times weekly in the shower and follow with Urea Body Lotion on dry patches.'
      );
    }
    if (groups.includes('scalp-active') && groups.includes('scalp-serum')) {
      notes.push(
        'Apply Hair Growth Serum on clean dry scalp on non-wash nights or after rinsing Anti-Dandruff Shampoo completely.'
      );
    }
    return notes;
  }, [enrichedKit]);

  const getCardSize = (productId) => pendingSizes[productId] || 'sample';

  const handleConfirmPrototypeKit = () => {
    onSaveKitToTrials();
    setKitConfirmed(true);
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="border-b border-[#E7E5E0] pb-8">
        <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#78816A]">
          Build Your Own Kit
        </p>
        <h1 className="mt-2 text-3xl font-medium tracking-tight text-[#242424]">
          Curate your personal discovery kit
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#77736D]">
          Start from a suggested bundle below or select individual sample and travel minis. Each
          product can appear once in your kit so your trial stays simple and affordable.
        </p>
      </div>

      {/* Three Customisable Starter Bundles */}
      <section className="mt-8">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-[#242424]">
            Suggested Starter Bundles (Click to Load &amp; Customise)
          </h2>
          <span className="text-xs text-[#77736D]">
            All bundles are fully editable below
          </span>
        </div>

        <div className="mt-4 grid gap-4 md:grid-cols-3">
          {SUGGESTED_BUNDLES.map((bundle) => {
            const bundleTotal = bundle.items.reduce(
              (sum, item) => sum + PRODUCT_MAP[item.productId].sizes[item.size].price,
              0
            );
            const isActive = activeBundleName === bundle.name;
            return (
              <div
                key={bundle.id}
                className={`flex flex-col justify-between border p-5 transition-colors ${
                  isActive
                    ? 'border-[#242424] bg-[#E9E3D9]/65'
                    : 'border-[#E7E5E0] bg-white'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="font-medium uppercase tracking-wider text-[#78816A]">
                      {bundle.badge}
                    </span>
                    <span className="text-[#77736D]">{bundle.items.length} items</span>
                  </div>
                  <h3 className="mt-2 text-sm font-semibold tracking-wide text-[#242424]">
                    {bundle.name}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#77736D]">
                    {bundle.tagline}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-[#E7E5E0] pt-3">
                  <span className="text-sm font-medium text-[#242424]">
                    ₹{bundleTotal}{' '}
                    <span className="text-[11px] font-normal text-[#77736D]">illustrative</span>
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setKitConfirmed(false);
                      onLoadBundle(bundle);
                    }}
                    className="border border-[#242424] bg-white px-3 py-1.5 text-[11px] font-medium uppercase tracking-wider text-[#242424] hover:bg-[#242424] hover:text-[#FAF9F6]"
                  >
                    {isActive ? 'Reload Bundle' : 'Load & Customise'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Main Two-Column Builder */}
      <div className="mt-10 grid gap-8 lg:grid-cols-12">
        {/* Left: Product Picker */}
        <div className="lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E7E5E0] pb-4">
            <h2 className="text-lg font-medium text-[#242424]">Select Mini Products</h2>
            <div className="flex flex-wrap gap-1.5">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setFilterCat(cat.id)}
                  className={`border px-3 py-1.5 text-xs font-medium transition-colors ${
                    filterCat === cat.id
                      ? 'border-[#242424] bg-[#242424] text-[#FAF9F6]'
                      : 'border-[#E7E5E0] bg-white text-[#77736D] hover:text-[#242424]'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            {visibleProducts.map((product) => {
              const existing = kitItems.find((k) => k.productId === product.id);
              const sizeChoice = existing ? existing.size : getCardSize(product.id);
              const opt = product.sizes[sizeChoice];

              return (
                <div
                  key={product.id}
                  className={`flex flex-col justify-between border p-4 transition-colors ${
                    existing ? 'border-[#78816A] bg-white' : 'border-[#E7E5E0] bg-white'
                  }`}
                >
                  <div>
                    <div className="flex gap-3.5">
                      <button
                        type="button"
                        onClick={() => onInspectProduct(product)}
                        className="h-20 w-20 shrink-0 overflow-hidden border border-[#E7E5E0] bg-[#FAF9F6]"
                      >
                        <img
                          src={product.image}
                          alt={product.name}
                          className="h-full w-full object-cover"
                        />
                      </button>

                      <div className="min-w-0 flex-1">
                        <span className="text-[11px] uppercase tracking-wider text-[#77736D]">
                          {product.categoryLabel}
                        </span>
                        <h3 className="mt-0.5 text-sm font-medium text-[#242424]">
                          {product.name}
                        </h3>
                        <button
                          type="button"
                          onClick={() => onInspectProduct(product)}
                          className="mt-1 inline-flex items-center gap-1 text-[11px] text-[#78816A] hover:underline"
                        >
                          <Info className="h-3 w-3" strokeWidth={1.5} />
                          <span>Ingredients &amp; order</span>
                        </button>
                      </div>
                    </div>

                    {/* Size Toggle */}
                    <div className="mt-3.5 grid grid-cols-2 gap-2">
                      {(['sample', 'travel']).map((sz) => {
                        const szOpt = product.sizes[sz];
                        const active = sizeChoice === sz;
                        return (
                          <button
                            key={sz}
                            type="button"
                            onClick={() => {
                              setKitConfirmed(false);
                              if (existing) {
                                onUpdateKitSize(product.id, sz);
                              } else {
                                setPendingSizes((prev) => ({
                                  ...prev,
                                  [product.id]: sz,
                                }));
                              }
                            }}
                            className={`border px-2.5 py-1.5 text-left text-[11px] transition-colors ${
                              active
                                ? 'border-[#242424] bg-[#E9E3D9]'
                                : 'border-[#E7E5E0] bg-[#FAF9F6] hover:border-[#77736D]'
                            }`}
                          >
                            <span className="block font-medium capitalize text-[#242424]">
                              {sz} ({szOpt.label})
                            </span>
                            <span className="text-[#77736D]">₹{szOpt.price}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="mt-3.5 flex items-center justify-between border-t border-[#E7E5E0] pt-3">
                    <span className="text-xs text-[#77736D]">
                      ₹{opt.price} · {opt.duration}
                    </span>
                    {existing ? (
                      <div className="flex items-center gap-2">
                        <span className="inline-flex items-center gap-1 text-xs font-medium text-[#78816A]">
                          <Check className="h-3.5 w-3.5" strokeWidth={2} />
                          In Kit
                        </span>
                        <button
                          type="button"
                          onClick={() => {
                            setKitConfirmed(false);
                            onRemoveFromKit(product.id);
                          }}
                          className="text-xs text-[#77736D] underline hover:text-[#242424]"
                        >
                          Remove
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => {
                          setKitConfirmed(false);
                          onAddToKit(product.id, sizeChoice);
                        }}
                        className="btn-primary inline-flex items-center gap-1 px-3 py-1.5 text-[11px] font-medium uppercase tracking-wider"
                      >
                        <Plus className="h-3 w-3" strokeWidth={2} />
                        <span>Add</span>
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right: Sticky Kit Summary */}
        <aside className="lg:col-span-5">
          <div className="sticky top-24 border border-[#E7E5E0] bg-white p-6">
            <div className="flex items-center justify-between border-b border-[#E7E5E0] pb-4">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#78816A]">
                  Your Custom Kit Summary
                </p>
                <h2 className="mt-1 text-xl font-medium text-[#242424]">
                  {enrichedKit.length}{' '}
                  {enrichedKit.length === 1 ? 'Product' : 'Products'} Selected
                </h2>
              </div>

              {enrichedKit.length > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    setKitConfirmed(false);
                    onClearKit();
                  }}
                  className="text-xs text-[#77736D] underline hover:text-[#242424]"
                >
                  Clear all
                </button>
              )}
            </div>

            {activeBundleName && enrichedKit.length > 0 && (
              <div className="mt-4 bg-[#E9E3D9]/65 px-3 py-2 text-xs text-[#242424]">
                Customising base: <strong className="font-medium">{activeBundleName}</strong>
              </div>
            )}

            {enrichedKit.length === 0 ? (
              <div className="py-10 text-center">
                <p className="text-sm text-[#77736D]">Your discovery kit is empty.</p>
                <p className="mt-1.5 text-xs text-[#77736D]">
                  Select a suggested bundle above or add individual minis on the left.
                </p>
              </div>
            ) : (
              <>
                {/* Selected Items List */}
                <ul className="mt-4 divide-y divide-[#E7E5E0]">
                  {enrichedKit.map((entry, idx) => (
                    <li key={entry.productId} className="py-3.5">
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0 flex-1">
                          <span className="block text-[10px] uppercase tracking-wider text-[#78816A]">
                            Usage #{idx + 1} · {entry.product.applicationOrder}
                          </span>
                          <p className="mt-0.5 text-sm font-medium text-[#242424]">
                            {entry.product.name}
                          </p>
                          <div className="mt-2 flex items-center gap-2">
                            {(['sample', 'travel']).map((sz) => (
                              <button
                                key={sz}
                                type="button"
                                onClick={() => {
                                  setKitConfirmed(false);
                                  onUpdateKitSize(entry.productId, sz);
                                }}
                                className={`border px-2 py-0.5 text-[11px] capitalize ${
                                  entry.size === sz
                                    ? 'border-[#242424] bg-[#E9E3D9] font-medium text-[#242424]'
                                    : 'border-[#E7E5E0] bg-white text-[#77736D]'
                                }`}
                              >
                                {sz} ({entry.product.sizes[sz].label})
                              </button>
                            ))}
                          </div>
                        </div>

                        <div className="flex flex-col items-end gap-2">
                          <span className="text-sm font-medium text-[#242424]">
                            ₹{entry.unitPrice}
                          </span>
                          <button
                            type="button"
                            onClick={() => {
                              setKitConfirmed(false);
                              onRemoveFromKit(entry.productId);
                            }}
                            aria-label={`Remove ${entry.product.name} from kit`}
                            className="text-[#77736D] hover:text-[#242424]"
                          >
                            <Trash2 className="h-4 w-4" strokeWidth={1.5} />
                          </button>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>

                {/* Active Ingredient Guidance inside Kit */}
                {activeNotices.length > 0 && (
                  <div className="mt-4 space-y-2 border border-[#E7E5E0] bg-[#FAF9F6] p-3.5 text-xs leading-relaxed text-[#77736D]">
                    <div className="flex items-center gap-1.5 font-medium text-[#242424]">
                      <ShieldAlert className="h-4 w-4 text-[#78816A]" strokeWidth={1.5} />
                      <span>Routine Pairing Check</span>
                    </div>
                    {activeNotices.map((note, idx) => (
                      <p key={idx}>{note}</p>
                    ))}
                  </div>
                )}

                {/* Dynamic Price Summary */}
                <div className="mt-5 border-t border-[#E7E5E0] pt-4">
                  <div className="flex items-baseline justify-between">
                    <span className="text-xs uppercase tracking-wider text-[#77736D]">
                      Total Illustrative Price
                    </span>
                    <span className="text-2xl font-medium text-[#242424]">₹{totalPrice}</span>
                  </div>
                  <p className="mt-1 text-[11px] text-[#77736D]">
                    Prototype pricing shown for discovery planning—no duplicate products allowed in a single kit.
                  </p>

                  <div className="mt-5 space-y-2.5">
                    <button
                      type="button"
                      onClick={handleConfirmPrototypeKit}
                      className="btn-primary flex w-full items-center justify-center gap-2 px-4 py-3 text-xs font-medium uppercase tracking-wider"
                    >
                      <ClipboardCheck className="h-4 w-4" strokeWidth={1.5} />
                      <span>Save Kit &amp; Start My Trials</span>
                    </button>

                    <button
                      type="button"
                      onClick={onSaveKitToTrials}
                      className="btn-secondary flex w-full items-center justify-center gap-2 px-4 py-2.5 text-xs font-medium uppercase tracking-wider"
                    >
                      <span>Add Items to My Trials Only</span>
                    </button>
                  </div>

                  {kitConfirmed && (
                    <div className="mt-4 border border-[#78816A] bg-[#E9E3D9]/65 p-4 text-xs leading-relaxed text-[#242424]">
                      <div className="flex items-start gap-2">
                        <AlertCircle
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#78816A]"
                          strokeWidth={1.5}
                        />
                        <div>
                          <p className="font-medium">
                            Prototype kit saved to your My Trials tracker ({enrichedKit.length}{' '}
                            products, ₹{totalPrice} illustrative).
                          </p>
                          <p className="mt-1 text-[#77736D]">
                            No checkout or payment is collected in this concept prototype. Remember
                            to patch test each formulation before regular use.
                          </p>
                          <button
                            type="button"
                            onClick={onOpenTrials}
                            className="mt-2.5 inline-flex items-center gap-1 font-medium text-[#242424] underline"
                          >
                            <span>Open My Trials Tracker</span>
                            <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                          </button>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </>
            )}
          </div>
        </aside>
      </div>
    </div>
  );
}
