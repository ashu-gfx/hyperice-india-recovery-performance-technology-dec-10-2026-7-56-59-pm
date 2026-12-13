import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import {
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  ShoppingCart,
  GitCompare,
  MessageSquareText,
  MapPin,
  PackageCheck,
  Truck,
  Check,
} from 'lucide-react';
import { Product, PageRoute } from '../types/store';
import { ASSETS, PRODUCTS, formatINR } from '../data/catalog';
import { ProductVisual } from './ProductVisual';

interface ProductDetailViewProps {
  product: Product;
  onNavigate: (route: PageRoute, productId?: string) => void;
  onAddToCart: (product: Product) => void;
  onOpenEmi: () => void;
}

export const ProductDetailView: React.FC<ProductDetailViewProps> = ({
  product,
  onNavigate,
  onAddToCart,
  onOpenEmi,
}) => {
  const [activeThumb, setActiveThumb] = useState(0);
  const [expandedKnowMore, setExpandedKnowMore] = useState<string | null>(null);
  const [showShippingDetails, setShowShippingDetails] = useState(false);
  const [showAllSpecs, setShowAllSpecs] = useState(false);
  const [showFullDesc, setShowFullDesc] = useState(false);
  const [addedFeedback, setAddedFeedback] = useState(false);
  const [similarOffset, setSimilarOffset] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setActiveThumb(0);
    setExpandedKnowMore(null);
    setShowShippingDetails(false);
    setShowAllSpecs(false);
    setShowFullDesc(false);
    setAddedFeedback(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [product.id]);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !containerRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.pdp-fade',
        { opacity: 0, y: 16 },
        { opacity: 1, y: 0, duration: 0.45, stagger: 0.06, ease: 'power2.out' }
      );
    }, containerRef);

    return () => ctx.revert();
  }, [product.id]);

  const handleAdd = () => {
    onAddToCart(product);
    setAddedFeedback(true);
    window.setTimeout(() => setAddedFeedback(false), 1800);
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const similarProducts = product.similarIds
    .map((id) => PRODUCTS.find((p) => p.id === id))
    .filter((p): p is Product => Boolean(p));

  const visibleSimilar =
    similarProducts.length > 0
      ? [
          ...similarProducts.slice(similarOffset),
          ...similarProducts.slice(0, similarOffset),
        ].slice(0, 2)
      : PRODUCTS.filter((p) => p.id !== product.id).slice(0, 2);

  const emiPerMonth = Math.round(product.price / 6);

  const knowMoreRows = [
    {
      key: 'why',
      title: 'Why should I buy this?',
      subtitle: "Discover this product's exceptional qualities before buying.",
      detail: `${product.name} delivers ${product.therapy.toLowerCase()} therapy engineered with Hyperice performance standards—helping reduce soreness, unlock mobility, and accelerate warm-up & recovery sessions.`,
      icon: ShoppingCart,
      color: 'text-[#e11d48]',
    },
    {
      key: 'compare',
      title: 'Compare with other product',
      subtitle: 'Comparing this product to any others that are comparable.',
      detail: `Compared to entry-level models, ${product.name} offers calibrated pressure/output consistency, travel-ready battery efficiency, and genuine 1-year Hyperice India warranty coverage.`,
      icon: GitCompare,
      color: 'text-[#2563eb]',
    },
    {
      key: 'reviews',
      title: 'Get most popular reviews',
      subtitle: 'Find product reviews for a better experience.',
      detail:
        '4.9 / 5.0 verified buyer rating across runners, cricketers, and physiotherapists in India. Praised for build quality, quiet operation, and fast post-training muscle relief.',
      icon: MessageSquareText,
      color: 'text-[#0d9488]',
    },
    {
      key: 'where',
      title: 'Where I can use this?',
      subtitle: 'Understand the usability of the product.',
      detail: `Ideal for ${product.bodyParts.join(', ')} at home, gym locker rooms, physiotherapy clinics, and TSA-compliant carry-on travel.`,
      icon: MapPin,
      color: 'text-[#4f46e5]',
    },
  ];

  return (
    <div ref={containerRef} className="w-full bg-white text-[#141414]">
      <div className="max-w-[1180px] mx-auto px-4 md:px-8 py-8 md:py-10">
        {/* MAIN 2-COLUMN PURCHASE SPLIT */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* LEFT: Sticky Gallery + Thumbnails */}
          <div className="pdp-fade lg:col-span-5 lg:sticky lg:top-28 space-y-4">
            <div className="aspect-square bg-[#f4f4f4] border border-zinc-100 overflow-hidden">
              <ProductVisual
                visualType={product.visualType}
                alt={product.name}
                variantIndex={activeThumb}
              />
            </div>

            {/* Thumbnail Strip with Arrows */}
            <div className="relative flex items-center gap-2">
              <button
                type="button"
                onClick={() => setActiveThumb((prev) => (prev - 1 + 4) % 4)}
                aria-label="Previous angle"
                className="w-7 h-7 rounded-full bg-black/70 hover:bg-black text-white flex items-center justify-center shrink-0 cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <div className="grid grid-cols-4 gap-2 flex-1">
                {[0, 1, 2, 3].map((idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setActiveThumb(idx)}
                    aria-label={`View angle ${idx + 1}`}
                    className={`aspect-square bg-[#f4f4f4] overflow-hidden border transition-all cursor-pointer ${
                      activeThumb === idx
                        ? 'border-[#141414] ring-1 ring-[#141414]'
                        : 'border-zinc-200 hover:border-zinc-400'
                    }`}
                  >
                    <ProductVisual
                      visualType={product.visualType}
                      alt={`${product.name} view ${idx + 1}`}
                      variantIndex={idx}
                    />
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={() => setActiveThumb((prev) => (prev + 1) % 4)}
                aria-label="Next angle"
                className="w-7 h-7 rounded-full bg-black/70 hover:bg-black text-white flex items-center justify-center shrink-0 cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* RIGHT: Contiguous Purchase Module + All Detailed Sections */}
          <div className="lg:col-span-7 space-y-6">
            {/* Purchase Module */}
            <div className="pdp-fade space-y-2.5">
              <h1 className="font-display font-bold text-2xl md:text-[26px] text-[#141414]">
                {product.name}
              </h1>
              <p className="text-xs text-zinc-600 leading-relaxed">{product.shortDesc}</p>
              <p className="text-xs text-zinc-700">
                By:{' '}
                <button
                  type="button"
                  onClick={() => onNavigate('shop')}
                  className="text-[#c23b16] font-medium hover:underline cursor-pointer"
                >
                  {product.brand}
                </button>
              </p>
              <p className="text-[11px] font-mono text-zinc-500">SKU: {product.sku}</p>

              <div className="pt-2 flex items-baseline gap-2.5 tabular-nums">
                <span className="text-xl font-bold text-[#c23b16]">{formatINR(product.price)}</span>
                <span className="text-xs font-semibold text-[#15803d]">
                  {product.discountPercent}% off
                </span>
              </div>
              <div className="text-[11px] text-zinc-500 space-y-0.5 tabular-nums">
                <p>
                  MRP: <span className="line-through">{formatINR(product.mrp)}</span>
                </p>
                <p className="italic">Inclusive of all taxes</p>
              </div>

              {/* Primary Add to Cart CTA */}
              <div className="pt-2 space-y-2 max-w-[210px]">
                <button
                  type="button"
                  onClick={handleAdd}
                  className="w-full py-2.5 px-5 bg-[#a80f3c] hover:bg-[#8c0b31] text-white text-xs font-semibold rounded-[3px] flex items-center justify-center gap-2 transition-all cursor-pointer active:scale-[0.99]"
                >
                  {addedFeedback ? (
                    <>
                      <Check className="w-4 h-4" />
                      Added to Cart
                    </>
                  ) : (
                    'Add to Cart'
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => setShowShippingDetails((v) => !v)}
                  className="text-[11px] text-zinc-600 hover:text-black hover:underline cursor-pointer"
                >
                  {showShippingDetails ? 'Hide Shipping Details' : 'View Shipping Details'}
                </button>
              </div>

              {showShippingDetails && (
                <div className="p-3 bg-zinc-50 border border-zinc-200 text-xs text-zinc-700 space-y-1">
                  <p className="font-semibold text-[#141414]">
                    Free Express Pan-India Dispatch
                  </p>
                  <p>
                    Dispatches within 24 hours from our Mumbai / Bengaluru fulfillment hubs.
                    Estimated delivery: 2–4 business days across metro cities.
                  </p>
                </div>
              )}

              {/* EMI & Pay Later Boxes */}
              <div className="pt-2 flex flex-wrap gap-3">
                <div className="border border-zinc-200 rounded-[3px] p-2.5 min-w-[205px] space-y-1.5">
                  <p className="text-[11px] font-semibold text-[#141414] tabular-nums">
                    No cost EMI from {formatINR(emiPerMonth)}/month
                  </p>
                  <div className="flex items-center justify-between text-[10px] text-zinc-500">
                    <span>HDFC, ICICI, Axis &amp; more</span>
                    <button
                      type="button"
                      onClick={onOpenEmi}
                      className="text-[#2563eb] font-medium hover:underline cursor-pointer"
                    >
                      View plans
                    </button>
                  </div>
                </div>
                <div className="border border-zinc-200 rounded-[3px] p-2.5 min-w-[190px] space-y-1.5">
                  <p className="text-[11px] font-semibold text-[#141414]">Pay later available</p>
                  <div className="flex items-center justify-between text-[10px] text-zinc-500">
                    <span>Simpl, Lazypay &amp; more</span>
                    <button
                      type="button"
                      onClick={onOpenEmi}
                      className="text-[#2563eb] font-medium hover:underline cursor-pointer"
                    >
                      View options
                    </button>
                  </div>
                </div>
              </div>
              <p className="text-[10px] text-zinc-400">
                Secured by <span className="font-bold text-[#1e3a8a]">Razorpay</span>
              </p>
            </div>

            {/* 3 Trust Policy Strip */}
            <div className="pdp-fade border-t border-b border-zinc-200 py-4 grid grid-cols-1 sm:grid-cols-3 gap-4 text-[11px] text-zinc-700">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full border border-zinc-300 flex items-center justify-center shrink-0">
                  <PackageCheck className="w-4 h-4 text-zinc-700" />
                </div>
                <span>Online orders can be exchanged within 7 days of order delivery.</span>
              </div>
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full border border-zinc-300 flex items-center justify-center shrink-0">
                  <Truck className="w-4 h-4 text-zinc-700" />
                </div>
                <span>Free shipping throughout India.</span>
              </div>
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full border border-zinc-800 flex items-center justify-center shrink-0 text-[10px] font-bold text-[#141414]">
                  0%
                </div>
                <span>Zero cost EMI</span>
              </div>
            </div>

            {/* Know More About This Product */}
            <div className="pdp-fade space-y-3">
              <h2 className="text-sm font-semibold text-[#141414]">Know more about this product</h2>
              <div className="border border-zinc-200 rounded-[4px] divide-y divide-zinc-100">
                {knowMoreRows.map((row) => {
                  const Icon = row.icon;
                  const isOpen = expandedKnowMore === row.key;
                  return (
                    <div key={row.key} className="px-4 py-3">
                      <button
                        type="button"
                        onClick={() => setExpandedKnowMore(isOpen ? null : row.key)}
                        className="w-full flex items-center justify-between gap-3 text-left cursor-pointer"
                      >
                        <div className="flex items-center gap-3">
                          <div className={`w-8 h-8 rounded-[4px] bg-zinc-50 flex items-center justify-center shrink-0 ${row.color}`}>
                            <Icon className="w-4 h-4" />
                          </div>
                          <div>
                            <p className="text-xs font-semibold text-[#141414]">{row.title}</p>
                            <p className="text-[11px] text-zinc-500">{row.subtitle}</p>
                          </div>
                        </div>
                        <ChevronRight
                          className={`w-4 h-4 text-zinc-400 transition-transform ${
                            isOpen ? 'rotate-90' : ''
                          }`}
                        />
                      </button>
                      {isOpen && (
                        <p className="mt-2.5 pl-11 text-xs text-zinc-600 leading-relaxed">
                          {row.detail}
                        </p>
                      )}
                    </div>
                  );
                })}
                <div className="px-4 py-2 text-right">
                  <button
                    type="button"
                    onClick={() => scrollToSection('pdp-description')}
                    className="text-[11px] font-medium text-zinc-600 hover:text-black cursor-pointer"
                  >
                    View More
                  </button>
                </div>
              </div>
            </div>

            {/* Weight & Dimensions */}
            <div className="pdp-fade space-y-3">
              <h2 className="text-sm font-semibold text-[#141414]">Weight &amp; Dimensions</h2>
              <div className="border border-zinc-200 rounded-[4px] divide-y divide-zinc-200 text-xs">
                <div className="grid grid-cols-12 px-4 py-3 gap-2">
                  <span className="col-span-4 font-semibold text-[#141414]">Unit</span>
                  <span className="col-span-8 text-zinc-600">{product.weightDimensions.unit}</span>
                </div>
                <div className="grid grid-cols-12 px-4 py-3 gap-2">
                  <span className="col-span-4 font-semibold text-[#141414]">Manufacturer</span>
                  <span className="col-span-8 text-zinc-600 leading-relaxed">
                    {product.weightDimensions.manufacturer}
                  </span>
                </div>
                <div className="grid grid-cols-12 px-4 py-3 gap-2">
                  <span className="col-span-4 font-semibold text-[#141414]">Country of Origin</span>
                  <span className="col-span-8 text-zinc-600">
                    {product.weightDimensions.countryOfOrigin}
                  </span>
                </div>
              </div>
            </div>

            {/* Explore Quick-Jump Grid */}
            <div className="pdp-fade space-y-3">
              <h2 className="text-sm font-semibold text-[#141414]">Explore</h2>
              <div className="bg-[#f4f7f9] p-4 rounded-[4px] grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  { label: 'Description', target: 'pdp-description' },
                  { label: 'Specification', target: 'pdp-specification' },
                  { label: 'Product In Box', target: 'pdp-box' },
                  { label: 'Feature', target: 'pdp-features' },
                  { label: 'Similar Products', target: 'pdp-similar' },
                  { label: 'Highlights', target: 'pdp-highlights' },
                ].map((item) => (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => scrollToSection(item.target)}
                    className="bg-white border border-zinc-200 hover:border-zinc-400 px-4 py-3 rounded-[4px] flex items-center justify-between text-xs font-semibold text-[#141414] transition-colors cursor-pointer"
                  >
                    <span>{item.label}</span>
                    <ArrowRight className="w-4 h-4 text-zinc-700" />
                  </button>
                ))}
              </div>
            </div>

            {/* Specification Table */}
            <div id="pdp-specification" className="pdp-fade space-y-3 scroll-mt-28">
              <h2 className="text-sm font-semibold text-[#141414]">Specification</h2>
              <div className="border border-zinc-200 rounded-[4px] divide-y divide-zinc-200 text-xs">
                {(showAllSpecs ? product.specs : product.specs.slice(0, 8)).map((spec) => (
                  <div key={spec.label} className="grid grid-cols-12 px-4 py-3 gap-2">
                    <span className="col-span-4 font-semibold text-[#141414]">{spec.label}</span>
                    <span className="col-span-8 text-zinc-600 leading-relaxed">{spec.value}</span>
                  </div>
                ))}
                <div className="px-4 py-2.5 text-right">
                  <button
                    type="button"
                    onClick={() => setShowAllSpecs((v) => !v)}
                    className="text-[11px] font-medium text-zinc-700 hover:text-black cursor-pointer"
                  >
                    {showAllSpecs ? 'Show Fewer Specifications' : 'View More Specifications'}
                  </button>
                </div>
              </div>
            </div>

            {/* Similar Products Carousel */}
            <div id="pdp-similar" className="pdp-fade space-y-3 scroll-mt-28">
              <h2 className="text-sm font-semibold text-[#141414]">Similar Products</h2>
              <div className="relative bg-[#f4f7f9] p-4 rounded-[4px] flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setSimilarOffset(
                      (prev) => (prev - 1 + Math.max(similarProducts.length, 1)) % Math.max(similarProducts.length, 1)
                    )
                  }
                  aria-label="Previous similar products"
                  className="p-1 text-zinc-500 hover:text-black cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 flex-1">
                  {visibleSimilar.map((sim) => (
                    <div
                      key={sim.id}
                      onClick={() => onNavigate('product', sim.id)}
                      className="bg-white border border-zinc-200 rounded-[4px] p-3 hover:shadow-sm transition-shadow cursor-pointer"
                    >
                      <div className="h-32 bg-[#f4f4f4] overflow-hidden mb-3">
                        <ProductVisual visualType={sim.visualType} alt={sim.name} />
                      </div>
                      <h3 className="text-xs font-semibold text-[#141414] truncate">{sim.name}</h3>
                      <div className="mt-1 flex items-center gap-2 text-xs tabular-nums">
                        <span className="font-bold text-[#141414]">{formatINR(sim.price)}</span>
                        <span className="text-zinc-400 line-through">{formatINR(sim.mrp)}</span>
                      </div>
                    </div>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() =>
                    setSimilarOffset((prev) => (prev + 1) % Math.max(similarProducts.length, 1))
                  }
                  aria-label="Next similar products"
                  className="p-1 text-zinc-500 hover:text-black cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Description */}
            <div id="pdp-description" className="pdp-fade space-y-3 scroll-mt-28">
              <h2 className="text-sm font-semibold text-[#141414]">Description</h2>
              <div className="border border-zinc-200 rounded-[4px] p-4 space-y-2 text-xs">
                <h3 className="font-semibold text-[#141414]">Power moves</h3>
                <p className={`text-zinc-600 leading-relaxed ${showFullDesc ? '' : 'line-clamp-4'}`}>
                  {product.description}
                </p>
                <div className="text-right pt-1">
                  <button
                    type="button"
                    onClick={() => setShowFullDesc((v) => !v)}
                    className="text-[11px] font-medium text-zinc-700 hover:text-black cursor-pointer"
                  >
                    {showFullDesc ? 'View Less' : 'View More'}
                  </button>
                </div>
              </div>
            </div>

            {/* Highlights */}
            <div id="pdp-highlights" className="pdp-fade space-y-3 scroll-mt-28">
              <h2 className="text-sm font-semibold text-[#141414]">Highlights</h2>
              <div className="bg-[#f4f7f9] p-4 rounded-[4px]">
                <ol className="bg-white border border-zinc-200 rounded-[4px] p-4 space-y-2 text-xs text-zinc-700 list-decimal list-inside">
                  {product.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ol>
              </div>
            </div>

            {/* Products In The Box */}
            <div id="pdp-box" className="pdp-fade space-y-3 scroll-mt-28">
              <h2 className="text-sm font-semibold text-[#141414]">Products In The Box</h2>
              <div className="bg-[#f4f7f9] p-4 rounded-[4px]">
                <ul className="bg-white border border-zinc-200 rounded-[4px] p-4 space-y-2 text-xs text-zinc-700 list-disc list-inside">
                  {product.inTheBox.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Features */}
            <div id="pdp-features" className="pdp-fade space-y-3 scroll-mt-28">
              <h2 className="text-sm font-semibold text-[#141414]">Features</h2>
              <div className="bg-[#f4f7f9] p-4 rounded-[4px] space-y-4">
                {product.features.map((feat) => (
                  <div
                    key={feat.title}
                    className="bg-white border border-zinc-200 rounded-[4px] p-4 space-y-3"
                  >
                    <h3 className="text-sm font-semibold text-[#141414]">{feat.title}</h3>
                    <p className="text-xs text-zinc-600 leading-relaxed">{feat.body}</p>
                    {feat.hasPhoto && (
                      <div className="overflow-hidden rounded-[2px] bg-[#f4f4f4]">
                        <img
                          src={
                            feat.photoVariant === 'lineup'
                              ? ASSETS.heroLineup
                              : ASSETS.athleteLifestyle
                          }
                          alt={feat.title}
                          referrerPolicy="no-referrer"
                          className="w-full h-64 md:h-80 object-cover"
                        />
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
