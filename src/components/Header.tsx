import React, { useState, useRef, useEffect } from 'react';
import { Search, User, ShoppingCart, Menu, X } from 'lucide-react';
import { PageRoute, Product } from '../types/store';
import { PRODUCTS, formatINR } from '../data/catalog';
import { HypericeMark, ProductVisual } from './ProductVisual';

interface HeaderProps {
  currentRoute: PageRoute;
  onNavigate: (route: PageRoute, productId?: string) => void;
  cartCount: number;
  onOpenCart: () => void;
  onOpenAccount: () => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
}

const NAV_ITEMS: { label: string; route: PageRoute }[] = [
  { label: 'Shop', route: 'shop' },
  { label: 'Therapy', route: 'therapy' },
  { label: 'Recovery', route: 'recovery' },
  { label: 'Accessories', route: 'accessories' },
  { label: 'Virat Kohli', route: 'virat-kohli' },
  { label: 'Learn More', route: 'learn-more' },
];

export const Header: React.FC<HeaderProps> = ({
  currentRoute,
  onNavigate,
  cartCount,
  onOpenCart,
  onOpenAccount,
  searchQuery,
  onSearchChange,
}) => {
  const [searchFocused, setSearchFocused] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const searchWrapRef = useRef<HTMLDivElement>(null);

  const matchingProducts: Product[] = searchQuery.trim()
    ? PRODUCTS.filter(
        (p) =>
          p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.brandLine.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.therapy.toLowerCase().includes(searchQuery.toLowerCase())
      ).slice(0, 6)
    : [];

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (searchWrapRef.current && !searchWrapRef.current.contains(e.target as Node)) {
        setSearchFocused(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const handleNavClick = (route: PageRoute) => {
    setMobileMenuOpen(false);
    onNavigate(route);
  };

  return (
    <header className="sticky top-0 z-40 bg-black text-white w-full border-b border-white/10">
      {/* Top Row: Brand, Search, Account & Cart */}
      <div className="max-w-[1440px] mx-auto px-4 md:px-6 h-14 md:h-[60px] flex items-center justify-between gap-4 md:gap-8">
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            className="md:hidden p-1.5 -ml-1 text-white hover:text-zinc-300 transition-colors"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="flex items-center gap-2 text-white hover:opacity-90 transition-opacity whitespace-nowrap shrink-0 cursor-pointer"
          >
            <HypericeMark className="w-8 h-5 text-white" />
            <span className="font-display font-bold text-lg md:text-[21px] tracking-tight">Hyperice</span>
          </button>
        </div>

        {/* Center Search Input */}
        <div ref={searchWrapRef} className="relative flex-1 max-w-[540px] hidden sm:block">
          <div className="relative flex items-center">
            <Search className="w-4 h-4 text-zinc-500 absolute left-3 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onFocus={() => setSearchFocused(true)}
              onChange={(e) => {
                onSearchChange(e.target.value);
                setSearchFocused(true);
              }}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && matchingProducts.length > 0) {
                  setSearchFocused(false);
                  onNavigate('product', matchingProducts[0].id);
                }
              }}
              placeholder="Please enter a keyword"
              aria-label="Search products"
              className="w-full h-9 pl-9 pr-8 bg-white text-[#141414] placeholder:text-zinc-500 text-xs md:text-[13px] rounded-[2px] focus:outline-none focus:ring-2 focus:ring-white/40"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                className="absolute right-2.5 text-zinc-400 hover:text-zinc-800"
                aria-label="Clear search"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {searchFocused && searchQuery.trim().length > 0 && (
            <div className="absolute left-0 right-0 top-10 bg-white text-[#141414] shadow-xl border border-zinc-200 z-50 max-h-80 overflow-y-auto">
              {matchingProducts.length === 0 ? (
                <div className="px-4 py-4 text-xs text-zinc-500">
                  No products found for "{searchQuery}". Try Hypervolt, Normatec, Venom, or Vyper.
                </div>
              ) : (
                <ul className="divide-y divide-zinc-100">
                  {matchingProducts.map((item) => (
                    <li key={item.id}>
                      <button
                        type="button"
                        onClick={() => {
                          setSearchFocused(false);
                          onNavigate('product', item.id);
                        }}
                        className="w-full flex items-center gap-3 px-3 py-2.5 text-left hover:bg-zinc-50 transition-colors cursor-pointer"
                      >
                        <div className="w-10 h-10 shrink-0 rounded-[2px] overflow-hidden bg-[#f4f4f4]">
                          <ProductVisual visualType={item.visualType} alt={item.name} />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-xs font-semibold text-[#141414] truncate">{item.name}</p>
                          <p className="text-[11px] text-zinc-500">{item.therapy}</p>
                        </div>
                        <span className="text-xs font-semibold text-[#c23b16] tabular-nums shrink-0">
                          {formatINR(item.price)}
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}
        </div>

        {/* Right Actions: Account & Cart */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenAccount}
            aria-label="Account and Orders"
            className="w-9 h-9 border border-white/30 flex items-center justify-center hover:bg-white/10 transition-colors cursor-pointer"
          >
            <User className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={onOpenCart}
            aria-label={`Shopping cart with ${cartCount} items`}
            className="relative w-9 h-9 border border-white/30 flex items-center justify-center hover:bg-white/10 transition-colors cursor-pointer"
          >
            <ShoppingCart className="w-4 h-4" />
            {cartCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 min-w-[18px] h-[18px] px-1 bg-[#a80f3c] text-white text-[10px] font-bold rounded-full flex items-center justify-center tabular-nums">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Second Row: Category Nav Links (Desktop) */}
      <nav
        aria-label="Primary categories"
        className="hidden md:block border-t border-white/10 bg-black"
      >
        <div className="max-w-[1440px] mx-auto px-6 h-10 flex items-center gap-7">
          {NAV_ITEMS.map((item) => {
            const isActive = currentRoute === item.route;
            return (
              <button
                key={item.route}
                type="button"
                onClick={() => handleNavClick(item.route)}
                className={`relative h-full flex items-center text-[13px] font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  isActive ? 'text-white' : 'text-zinc-300 hover:text-white'
                }`}
              >
                {item.label}
                {isActive && (
                  <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-white" />
                )}
              </button>
            );
          })}
        </div>
      </nav>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#0c0c0c] border-t border-white/10 px-4 py-4 space-y-3">
          <div className="relative flex items-center sm:hidden">
            <Search className="w-4 h-4 text-zinc-500 absolute left-3 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Please enter a keyword"
              className="w-full h-9 pl-9 pr-3 bg-white text-[#141414] placeholder:text-zinc-500 text-xs rounded-[2px]"
            />
          </div>
          {searchQuery.trim() && matchingProducts.length > 0 && (
            <div className="sm:hidden bg-white text-[#141414] divide-y divide-zinc-100 rounded-[2px]">
              {matchingProducts.slice(0, 4).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onNavigate('product', item.id);
                  }}
                  className="w-full flex items-center justify-between px-3 py-2 text-left text-xs"
                >
                  <span className="font-medium truncate pr-2">{item.name}</span>
                  <span className="text-[#c23b16] font-semibold tabular-nums">{formatINR(item.price)}</span>
                </button>
              ))}
            </div>
          )}
          <div className="grid grid-cols-2 gap-2 pt-1">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.route}
                type="button"
                onClick={() => handleNavClick(item.route)}
                className={`text-left px-3 py-2.5 text-sm font-medium rounded-[2px] transition-colors ${
                  currentRoute === item.route
                    ? 'bg-white text-black'
                    : 'bg-zinc-900 text-zinc-200 hover:bg-zinc-800'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </header>
  );
};
