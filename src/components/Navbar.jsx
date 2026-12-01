import React, { useState } from 'react';
import { Menu, ShoppingBag, X } from 'lucide-react';

export default function Navbar({
  currentPage,
  storeCategory,
  kitCount,
  trialsCount,
  onNavigate,
  onOpenStoreCategory,
}) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    {
      label: 'Discover',
      active: currentPage === 'quiz' || currentPage === 'results',
      action: () => onNavigate('quiz'),
    },
    {
      label: 'Face Care',
      active: currentPage === 'store' && storeCategory === 'face',
      action: () => onOpenStoreCategory('face'),
    },
    {
      label: 'Body Care',
      active: currentPage === 'store' && storeCategory === 'body',
      action: () => onOpenStoreCategory('body'),
    },
    {
      label: 'Hair Care',
      active: currentPage === 'store' && storeCategory === 'hair',
      action: () => onOpenStoreCategory('hair'),
    },
    {
      label: 'My Trials',
      badge: trialsCount > 0 ? trialsCount : null,
      active: currentPage === 'trials',
      action: () => onNavigate('trials'),
    },
  ];

  const handleMobileAction = (fn) => {
    fn();
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#E7E5E0] bg-[#FAF9F6]/95 backdrop-blur-none">
      {/* Subtle prototype clarity bar */}
      <div className="border-b border-[#E7E5E0] bg-[#E9E3D9] px-4 py-1.5 text-center text-[11px] tracking-wide text-[#242424]">
        BODYWISE TRY FIRST — Concept Discovery Prototype · Illustrative mini sizes &amp; pricing · Try it before you commit
      </div>

      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="text-left focus:outline-none"
        >
          <span className="block text-sm font-semibold tracking-[0.14em] text-[#242424] sm:text-base">
            BODYWISE <span className="font-normal text-[#78816A]">TRY FIRST</span>
          </span>
        </button>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-7 md:flex" aria-label="Primary">
          {navItems.map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={item.action}
              className={`relative flex items-center gap-1.5 py-1 text-sm transition-colors ${
                item.active
                  ? 'font-medium text-[#242424]'
                  : 'text-[#77736D] hover:text-[#242424]'
              }`}
            >
              <span>{item.label}</span>
              {item.badge && (
                <span className="inline-flex h-4 min-w-[16px] items-center justify-center rounded-sm bg-[#E9E3D9] px-1 text-[11px] font-medium text-[#242424]">
                  {item.badge}
                </span>
              )}
              {item.active && (
                <span className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-[#78816A]" />
              )}
            </button>
          ))}
        </nav>

        {/* Right Utility: Build My Kit + Mobile Toggle */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => onNavigate('kit')}
            className={`inline-flex items-center gap-2 rounded-sm border px-3.5 py-2 text-xs font-medium tracking-wide transition-colors sm:text-sm ${
              currentPage === 'kit'
                ? 'border-[#242424] bg-[#242424] text-[#FAF9F6]'
                : 'border-[#E7E5E0] bg-white text-[#242424] hover:border-[#242424]'
            }`}
          >
            <ShoppingBag className="h-4 w-4" strokeWidth={1.5} />
            <span>My Kit</span>
            <span
              className={`inline-flex h-5 min-w-[20px] items-center justify-center rounded-sm px-1 text-xs ${
                currentPage === 'kit'
                  ? 'bg-[#78816A] text-[#FAF9F6]'
                  : 'bg-[#E9E3D9] text-[#242424]'
              }`}
            >
              {kitCount}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex items-center justify-center rounded-sm border border-[#E7E5E0] bg-white p-2 text-[#242424] md:hidden"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? (
              <X className="h-5 w-5" strokeWidth={1.5} />
            ) : (
              <Menu className="h-5 w-5" strokeWidth={1.5} />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#E7E5E0] bg-[#FAF9F6] px-4 py-4 md:hidden">
          <div className="flex flex-col gap-1">
            <button
              type="button"
              onClick={() => handleMobileAction(() => onNavigate('home'))}
              className={`rounded-sm px-3 py-2.5 text-left text-sm ${
                currentPage === 'home' ? 'bg-[#E9E3D9] font-medium text-[#242424]' : 'text-[#242424]'
              }`}
            >
              Home
            </button>
            {navItems.map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => handleMobileAction(item.action)}
                className={`flex items-center justify-between rounded-sm px-3 py-2.5 text-left text-sm ${
                  item.active ? 'bg-[#E9E3D9] font-medium text-[#242424]' : 'text-[#242424]'
                }`}
              >
                <span>{item.label}</span>
                {item.badge && (
                  <span className="rounded-sm bg-white px-1.5 py-0.5 text-xs text-[#242424]">
                    {item.badge}
                  </span>
                )}
              </button>
            ))}
            <button
              type="button"
              onClick={() => handleMobileAction(() => onOpenStoreCategory('all'))}
              className={`rounded-sm px-3 py-2.5 text-left text-sm ${
                currentPage === 'store' && storeCategory === 'all'
                  ? 'bg-[#E9E3D9] font-medium text-[#242424]'
                  : 'text-[#77736D]'
              }`}
            >
              Browse All Minis
            </button>
            <button
              type="button"
              onClick={() => handleMobileAction(() => onNavigate('kit'))}
              className={`rounded-sm px-3 py-2.5 text-left text-sm ${
                currentPage === 'kit' ? 'bg-[#E9E3D9] font-medium text-[#242424]' : 'text-[#77736D]'
              }`}
            >
              Build Your Own Kit ({kitCount})
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
