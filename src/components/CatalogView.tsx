import React, { useState, useMemo, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ChevronUp, ChevronDown, Columns2, Columns3, LayoutList, SlidersHorizontal, X } from 'lucide-react';
import { PageRoute, Product } from '../types/store';
import {
  PRODUCTS,
  THERAPY_PRODUCTS,
  RECOVERY_PRODUCTS,
  ACCESSORIES_PRODUCTS,
  VIRAT_KIT_PRODUCTS,
  ASSETS,
  formatINR,
} from '../data/catalog';
import { HypericeMark, ProductVisual } from './ProductVisual';

interface CatalogViewProps {
  route: Extract<PageRoute, 'shop' | 'therapy' | 'recovery' | 'accessories' | 'virat-kohli'>;
  initialFilter?: string;
  onNavigate: (route: PageRoute, productId?: string) => void;
  onAddToCart: (product: Product) => void;
}

type ViewMode = '2col' | '3col' | 'list';
type SortMode = 'featured' | 'price-asc' | 'price-desc' | 'discount';

const ROUTE_BANNER: Record<
  CatalogViewProps['route'],
  { title: string; subtitle: string; sidebarTitle: string }
> = {
  therapy: {
    title: 'THERAPY',
    subtitle: 'HERE TO HEAL',
    sidebarTitle: 'Therapy',
  },
  recovery: {
    title: 'RECOVERY',
    subtitle: 'STRONGER EVERY DAY',
    sidebarTitle: 'Recovery',
  },
  shop: {
    title: 'SHOP ALL',
    subtitle: 'ENGINEERED FOR MOVEMENT',
    sidebarTitle: 'Shop',
  },
  accessories: {
    title: 'ACCESSORIES',
    subtitle: 'BUILT TO MOVE',
    sidebarTitle: 'Accessories',
  },
  'virat-kohli': {
    title: 'VIRAT KOHLI',
    subtitle: 'TRAIN LIKE THE KING',
    sidebarTitle: "Virat's Kit",
  },
};

export const CatalogView: React.FC<CatalogViewProps> = ({
  route,
  initialFilter,
  onNavigate,
  onAddToCart,
}) => {
  const [selectedCategories, setSelectedCategories] = useState<string[]>(
    initialFilter ? [initialFilter] : []
  );
  const [selectedBodyParts, setSelectedBodyParts] = useState<string[]>([]);
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [priceCeiling, setPriceCeiling] = useState<number>(150000);
  const [viewMode, setViewMode] = useState<ViewMode>('3col');
  const [sortMode, setSortMode] = useState<SortMode>('featured');
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const [openAccordions, setOpenAccordions] = useState<Record<string, boolean>>({
    categories: true,
    bodyPart: false,
    productType: false,
    therapy: false,
    brands: false,
    price: false,
  });

  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setSelectedCategories(initialFilter ? [initialFilter] : []);
    setSelectedBodyParts([]);
    setSelectedBrands([]);
    setPriceCeiling(150000);
  }, [route, initialFilter]);

  const baseProducts = useMemo(() => {
    switch (route) {
      case 'therapy':
        return THERAPY_PRODUCTS;
      case 'recovery':
        return RECOVERY_PRODUCTS;
      case 'accessories':
        return ACCESSORIES_PRODUCTS;
      case 'virat-kohli':
        return VIRAT_KIT_PRODUCTS;
      case 'shop':
      default:
        return PRODUCTS;
    }
  }, [route]);

  const categoryCounts = useMemo(() => {
    const map = new Map<string, number>();
    baseProducts.forEach((p) => {
      p.categories.forEach((c) => {
        map.set(c, (map.get(c) || 0) + 1);
      });
    });
    return Array.from(map.entries()).sort((a, b) => b[1] - a[1]);
  }, [baseProducts]);

  const bodyPartCounts = useMemo(() => {
    const map = new Map<string, number>();
    baseProducts.forEach((p) => {
      p.bodyParts.forEach((bp) => {
        map.set(bp, (map.get(bp) || 0) + 1);
      });
    });
    return Array.from(map.entries());
  }, [baseProducts]);

  const brandCounts = useMemo(() => {
    const map = new Map<string, number>();
    baseProducts.forEach((p) => {
      map.set(p.brandLine, (map.get(p.brandLine) || 0) + 1);
    });
    return Array.from(map.entries());
  }, [baseProducts]);

  const filteredProducts = useMemo(() => {
    let list = baseProducts.filter((p) => {
      if (
        selectedCategories.length > 0 &&
        !selectedCategories.some((c) => p.categories.includes(c) || p.brandLine === c)
      ) {
        return false;
      }
      if (
        selectedBodyParts.length > 0 &&
        !selectedBodyParts.some((bp) => p.bodyParts.includes(bp as any))
      ) {
        return false;
      }
      if (selectedBrands.length > 0 && !selectedBrands.includes(p.brandLine)) {
        return false;
      }
      if (p.price > priceCeiling) {
        return false;
      }
      return true;
    });

    if (sortMode === 'price-asc') {
      list = [...list].sort((a, b) => a.price - b.price);
    } else if (sortMode === 'price-desc') {
      list = [...list].sort((a, b) => b.price - a.price);
    } else if (sortMode === 'discount') {
      list = [...list].sort((a, b) => b.discountPercent - a.discountPercent);
    }
    return list;
  }, [baseProducts, selectedCategories, selectedBodyParts, selectedBrands, priceCeiling, sortMode]);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !gridRef.current) return;

    const ctx = gsap.context(() => {
      const cards = gridRef.current?.querySelectorAll('.catalog-card');
      if (cards && cards.length > 0) {
        gsap.fromTo(
          cards,
          { opacity: 0, y: 18 },
          { opacity: 1, y: 0, duration: 0.42, stagger: 0.04, ease: 'power2.out' }
        );
      }
    }, gridRef);

    return () => ctx.revert();
  }, [route, filteredProducts.length, viewMode, sortMode]);

  const toggleItem = (arr: string[], setter: React.Dispatch<React.SetStateAction<string[]>>, val: string) => {
    setter(arr.includes(val) ? arr.filter((i) => i !== val) : [...arr, val]);
  };

  const toggleAccordion = (key: string) => {
    setOpenAccordions((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const banner = ROUTE_BANNER[route];
  const hasActiveFilters =
    selectedCategories.length > 0 ||
    selectedBodyParts.length > 0 ||
    selectedBrands.length > 0 ||
    priceCeiling < 150000;

  const FilterPanel = (
    <div className="border border-zinc-200 bg-white divide-y divide-zinc-200">
      <div className="px-4 py-3.5 flex items-center justify-between">
        <h2 className="text-sm font-medium text-[#141414]">{banner.sidebarTitle}</h2>
        {hasActiveFilters && (
          <button
            type="button"
            onClick={() => {
              setSelectedCategories([]);
              setSelectedBodyParts([]);
              setSelectedBrands([]);
              setPriceCeiling(150000);
            }}
            className="text-[11px] font-medium text-[#a80f3c] hover:underline cursor-pointer"
          >
            Clear all
          </button>
        )}
      </div>

      {/* Categories */}
      <div className="px-4 py-3">
        <button
          type="button"
          onClick={() => toggleAccordion('categories')}
          className="w-full flex items-center justify-between text-xs font-medium text-[#141414] py-1 cursor-pointer"
        >
          <span>Categories</span>
          {openAccordions.categories ? (
            <ChevronUp className="w-3.5 h-3.5 text-zinc-500" />
          ) : (
            <ChevronDown className="w-3.5 h-3.5 text-zinc-500" />
          )}
        </button>
        {openAccordions.categories && (
          <ul className="mt-3 space-y-2.5">
            {categoryCounts.map(([cat, count]) => {
              const checked = selectedCategories.includes(cat);
              return (
                <li key={cat}>
                  <label className="flex items-center gap-2.5 text-xs text-zinc-700 cursor-pointer hover:text-black">
                    <span
                      className={`w-4 h-4 rounded-full border flex items-center justify-center shrink-0 transition-colors ${
                        checked
                          ? 'bg-[#141414] border-[#141414]'
                          : 'bg-[#f4f4f4] border-zinc-200'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => toggleItem(selectedCategories, setSelectedCategories, cat)}
                        className="sr-only"
                      />
                      {checked && <span className="w-1.5 h-1.5 rounded-full bg-white" />}
                    </span>
                    <span className="truncate">{cat}</span>
                    <span className="text-[10px] text-zinc-400 tabular-nums">({count})</span>
                  </label>
                </li>
              );
            })}
          </ul>
        )}
      </div>

      {/* Body Part */}
      <div className="px-4 py-3">
        <button
          type="button"
          onClick={() => toggleAccordion('bodyPart')}
          className="w-full flex items-center justify-between text-xs font-medium text-[#141414] py-1 cursor-pointer"
        >
          <span>Body Part</span>
          {openAccordions.bodyPart ? (
            <ChevronUp className="w-3.5 h-3.5 text-zinc-500" />
          ) : (
            <ChevronDown className="w-3.5 h-3.5 text-zinc-500" />
          )}
        </button>
        {openAccordions.bodyPart && (
          <ul className="mt-3 space-y-2">
            {bodyPartCounts.map(([bp, count]) => {
              const checked = selectedBodyParts.includes(bp);
              return (
                <li key={bp}>
                  <label className="flex items-center gap-2.5 text-xs text-zinc-700 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => toggleItem(selectedBodyParts, setSelectedBodyParts, bp)}
                      className="accent-[#141414]"
                    />
                    <span>{bp}</span>
                    <span className="text-[10px] text-zinc-400 tabular-nums">({count})</span>
                  </label>
                </li>
              );
            })}
          </ul>
        )}
      </div>

      {/* Product Type */}
      <div className="px-4 py-3">
        <button
          type="button"
          onClick={() => toggleAccordion('productType')}
          className="w-full flex items-center justify-between text-xs font-medium text-[#141414] py-1 cursor-pointer"
        >
          <span>Product Type</span>
          {openAccordions.productType ? (
            <ChevronUp className="w-3.5 h-3.5 text-zinc-500" />
          ) : (
            <ChevronDown className="w-3.5 h-3.5 text-zinc-500" />
          )}
        </button>
        {openAccordions.productType && (
          <div className="mt-2.5 space-y-1.5 text-xs text-zinc-600">
            {Array.from(new Set(baseProducts.map((p) => p.productType))).map((pt) => (
              <p key={pt} className="py-0.5">
                {pt}
              </p>
            ))}
          </div>
        )}
      </div>

      {/* Therapy */}
      <div className="px-4 py-3">
        <button
          type="button"
          onClick={() => toggleAccordion('therapy')}
          className="w-full flex items-center justify-between text-xs font-medium text-[#141414] py-1 cursor-pointer"
        >
          <span>Therapy</span>
          {openAccordions.therapy ? (
            <ChevronUp className="w-3.5 h-3.5 text-zinc-500" />
          ) : (
            <ChevronDown className="w-3.5 h-3.5 text-zinc-500" />
          )}
        </button>
        {openAccordions.therapy && (
          <div className="mt-2.5 space-y-2">
            {['Percussion', 'Air compression', 'Heat', 'Vibration'].map((t) => (
              <button
                key={t}
                type="button"
                onClick={() =>
                  onNavigate(t === 'Air compression' ? 'recovery' : 'therapy')
                }
                className="block text-xs text-zinc-600 hover:text-black cursor-pointer"
              >
                {t}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Brands */}
      <div className="px-4 py-3">
        <button
          type="button"
          onClick={() => toggleAccordion('brands')}
          className="w-full flex items-center justify-between text-xs font-medium text-[#141414] py-1 cursor-pointer"
        >
          <span>Brands</span>
          {openAccordions.brands ? (
            <ChevronUp className="w-3.5 h-3.5 text-zinc-500" />
          ) : (
            <ChevronDown className="w-3.5 h-3.5 text-zinc-500" />
          )}
        </button>
        {openAccordions.brands && (
          <ul className="mt-3 space-y-2">
            {brandCounts.map(([brand, count]) => {
              const checked = selectedBrands.includes(brand);
              return (
                <li key={brand}>
                  <label className="flex items-center gap-2.5 text-xs text-zinc-700 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => toggleItem(selectedBrands, setSelectedBrands, brand)}
                      className="accent-[#141414]"
                    />
                    <span>{brand}</span>
                    <span className="text-[10px] text-zinc-400 tabular-nums">({count})</span>
                  </label>
                </li>
              );
            })}
          </ul>
        )}
      </div>

      {/* Price */}
      <div className="px-4 py-3">
        <button
          type="button"
          onClick={() => toggleAccordion('price')}
          className="w-full flex items-center justify-between text-xs font-medium text-[#141414] py-1 cursor-pointer"
        >
          <span>Price</span>
          {openAccordions.price ? (
            <ChevronUp className="w-3.5 h-3.5 text-zinc-500" />
          ) : (
            <ChevronDown className="w-3.5 h-3.5 text-zinc-500" />
          )}
        </button>
        {openAccordions.price && (
          <div className="mt-3 space-y-2">
            <input
              type="range"
              min={5000}
              max={150000}
              step={5000}
              value={priceCeiling}
              onChange={(e) => setPriceCeiling(Number(e.target.value))}
              className="w-full accent-[#141414] cursor-pointer"
            />
            <div className="flex items-center justify-between text-[11px] text-zinc-500 tabular-nums">
              <span>₹2,790</span>
              <span className="font-semibold text-[#141414]">Up to {formatINR(priceCeiling)}</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );

  return (
    <div className="w-full bg-white">
      {/* DIAGONAL SPLIT HERO BANNER (Matching Therapy & Recovery Screenshots) */}
      <section className="relative w-full bg-[#f6f6f6] border-b border-zinc-200 overflow-hidden">
        <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 min-h-[200px] md:min-h-[245px]">
          {/* Left Typography Zone */}
          <div className="lg:col-span-4 px-6 md:px-10 py-8 flex flex-col justify-between bg-[#f6f6f6] z-10">
            <div className="flex flex-col items-start">
              <HypericeMark className="w-12 h-7 text-[#141414]" />
              <span className="text-[11px] font-medium text-zinc-700 tracking-wide">Hyperice</span>
            </div>
            <div className="mt-4 text-center lg:text-left">
              <h1 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-[44px] tracking-tight text-[#141414] leading-none">
                {banner.title}
              </h1>
              <p className="mt-1.5 text-xs sm:text-sm font-bold tracking-[0.14em] text-[#141414] uppercase">
                {banner.subtitle}
              </p>
            </div>
          </div>

          {/* Right Diagonal Sliced Photo Panels */}
          <div className="lg:col-span-8 relative min-h-[190px] md:min-h-[250px] overflow-hidden bg-[#141414]">
            <div className="absolute inset-0">
              {/* Slice 1 */}
              <div
                className="absolute inset-y-0 left-0 w-[44%] overflow-hidden"
                style={{ clipPath: 'polygon(14% 0, 100% 0, 82% 100%, 0 100%)' }}
              >
                <img
                  src={route === 'recovery' ? ASSETS.normatecBoots : ASSETS.vyperSphere}
                  alt="Hyperice training recovery"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
              {/* Slice 2 */}
              <div
                className="absolute inset-y-0 left-[31%] w-[44%] overflow-hidden"
                style={{ clipPath: 'polygon(16% 0, 100% 0, 84% 100%, 0 100%)' }}
              >
                <img
                  src={ASSETS.athleteLifestyle}
                  alt="Hyperice athlete therapy"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
              {/* Slice 3 */}
              <div
                className="absolute inset-y-0 right-0 w-[38%] overflow-hidden"
                style={{ clipPath: 'polygon(18% 0, 100% 0, 100% 100%, 0 100%)' }}
              >
                <img
                  src={route === 'recovery' ? ASSETS.heroLineup : ASSETS.venomWrap}
                  alt="Hyperice hardware performance"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MAIN CATALOG LAYOUT */}
      <div className="max-w-[1440px] mx-auto px-4 md:px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Desktop Left Sidebar */}
          <aside className="hidden lg:block lg:col-span-3">{FilterPanel}</aside>

          {/* Right Products Column */}
          <div className="lg:col-span-9 space-y-5">
            {/* Top Toolbar: VIEW AS + Sort By */}
            <div className="border border-zinc-200 bg-white px-4 py-3 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setMobileFiltersOpen(true)}
                  className="lg:hidden flex items-center gap-1.5 px-3 py-1.5 border border-zinc-300 text-xs font-medium"
                >
                  <SlidersHorizontal className="w-3.5 h-3.5" />
                  Filters
                </button>
                <span className="text-[11px] font-medium text-zinc-600 uppercase tracking-wider">
                  VIEW AS:
                </span>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setViewMode('2col')}
                    aria-label="2 column grid"
                    className={`p-1.5 rounded-[2px] cursor-pointer transition-colors ${
                      viewMode === '2col'
                        ? 'text-[#141414] bg-zinc-100'
                        : 'text-zinc-400 hover:text-zinc-700'
                    }`}
                  >
                    <Columns2 className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewMode('3col')}
                    aria-label="3 column grid"
                    className={`p-1.5 rounded-[2px] cursor-pointer transition-colors ${
                      viewMode === '3col'
                        ? 'text-[#141414] bg-zinc-100'
                        : 'text-zinc-400 hover:text-zinc-700'
                    }`}
                  >
                    <Columns3 className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewMode('list')}
                    aria-label="List view"
                    className={`p-1.5 rounded-[2px] cursor-pointer transition-colors ${
                      viewMode === 'list'
                        ? 'text-[#141414] bg-zinc-100'
                        : 'text-zinc-400 hover:text-zinc-700'
                    }`}
                  >
                    <LayoutList className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <label htmlFor="sort-select" className="text-xs text-zinc-600 whitespace-nowrap">
                  Sort By:
                </label>
                <select
                  id="sort-select"
                  value={sortMode}
                  onChange={(e) => setSortMode(e.target.value as SortMode)}
                  className="h-8 px-3 border border-zinc-200 bg-white text-xs text-[#141414] rounded-[2px] focus:outline-none focus:border-black cursor-pointer"
                >
                  <option value="featured">SORT BY</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="discount">Highest Discount</option>
                </select>
              </div>
            </div>

            {/* Product Grid or List */}
            {filteredProducts.length === 0 ? (
              <div className="border border-zinc-200 py-16 px-6 text-center space-y-3">
                <p className="text-sm font-semibold text-[#141414]">
                  No products match your selected filters.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedCategories([]);
                    setSelectedBodyParts([]);
                    setSelectedBrands([]);
                    setPriceCeiling(150000);
                  }}
                  className="px-5 py-2 bg-[#141414] text-white text-xs font-semibold cursor-pointer"
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              <div
                ref={gridRef}
                className={
                  viewMode === 'list'
                    ? 'space-y-4'
                    : viewMode === '2col'
                    ? 'grid grid-cols-1 sm:grid-cols-2 gap-5'
                    : 'grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5'
                }
              >
                {filteredProducts.map((product) =>
                  viewMode === 'list' ? (
                    <div
                      key={product.id}
                      className="catalog-card border border-zinc-200 bg-white p-4 flex flex-col sm:flex-row gap-5 items-center hover:shadow-sm transition-shadow"
                    >
                      <div
                        onClick={() => onNavigate('product', product.id)}
                        className="w-full sm:w-44 aspect-square bg-[#f4f4f4] shrink-0 overflow-hidden cursor-pointer"
                      >
                        <ProductVisual visualType={product.visualType} alt={product.name} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[11px] text-zinc-500">{product.brand}</span>
                          <span className="text-xs font-medium text-[#15803d]">
                            {product.discountPercent}% off
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() => onNavigate('product', product.id)}
                          className="mt-1 text-base font-bold text-[#141414] hover:text-[#a80f3c] text-left cursor-pointer"
                        >
                          {product.name}
                        </button>
                        <p className="mt-1.5 text-xs text-zinc-600 line-clamp-2">
                          {product.shortDesc}
                        </p>
                        <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                          <div className="flex items-baseline gap-2 tabular-nums">
                            <span className="text-sm font-bold text-[#c23b16]">
                              {formatINR(product.price)}
                            </span>
                            <span className="text-xs text-zinc-400 line-through">
                              {formatINR(product.mrp)}
                            </span>
                          </div>
                          <button
                            type="button"
                            onClick={() => onAddToCart(product)}
                            className="px-4 py-2 bg-[#a80f3c] hover:bg-[#8c0b31] text-white text-xs font-semibold cursor-pointer transition-colors"
                          >
                            Add to Cart
                          </button>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div
                      key={product.id}
                      onClick={() => onNavigate('product', product.id)}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => e.key === 'Enter' && onNavigate('product', product.id)}
                      className="catalog-card group border border-zinc-200 bg-white p-4 hover:shadow-md transition-all duration-200 hover:-translate-y-0.5 cursor-pointer flex flex-col"
                    >
                      <div className="flex justify-end mb-1">
                        <span className="text-[11px] font-medium text-[#15803d] tabular-nums">
                          {product.discountPercent}% off
                        </span>
                      </div>
                      <div className="w-4/5 mx-auto aspect-square bg-[#f4f4f4] overflow-hidden mb-4">
                        <ProductVisual
                          visualType={product.visualType}
                          alt={product.name}
                          className="group-hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                      <div className="text-center mt-auto pt-2 space-y-1">
                        <p className="text-[11px] text-zinc-500">{product.brand}</p>
                        <h3 className="text-sm font-bold text-[#141414] group-hover:text-[#a80f3c] transition-colors truncate px-1">
                          {product.name}
                        </h3>
                        <div className="flex items-center justify-center gap-2 text-xs pt-0.5 tabular-nums">
                          <span className="font-semibold text-[#c23b16]">
                            {formatINR(product.price)}
                          </span>
                          <span className="text-zinc-400 line-through">
                            {formatINR(product.mrp)}
                          </span>
                        </div>
                      </div>
                    </div>
                  )
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      {mobileFiltersOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-black/50"
            onClick={() => setMobileFiltersOpen(false)}
          />
          <div className="relative w-80 max-w-[85vw] bg-white h-full overflow-y-auto z-10 p-4">
            <div className="flex items-center justify-between pb-3 mb-3 border-b border-zinc-200">
              <span className="font-bold text-sm">Filter Products</span>
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                className="p-1 text-zinc-500"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            {FilterPanel}
          </div>
        </div>
      )}
    </div>
  );
};
