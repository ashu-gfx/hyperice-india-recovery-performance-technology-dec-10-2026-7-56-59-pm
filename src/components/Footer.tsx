import React from 'react';
import { ArrowUp, MessageCircle } from 'lucide-react';
import { PageRoute } from '../types/store';

interface FooterProps {
  onNavigate: (route: PageRoute, productId?: string, prefilter?: string) => void;
  onOpenSupport: () => void;
  onOpenPolicy: (title: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onOpenSupport, onOpenPolicy }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="w-full mt-12">
      {/* HyperCare Support Strip */}
      <div className="bg-[#2f2f2f] text-white">
        <div className="max-w-[1440px] mx-auto px-6 py-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="space-y-0.5">
            <p className="text-sm md:text-[15px] font-medium text-white">Have any other questions?</p>
            <p className="text-sm md:text-[15px] text-zinc-200">Our HyperCare team is here to help!</p>
          </div>
          <button
            type="button"
            onClick={onOpenSupport}
            className="text-sm font-medium text-white hover:underline underline-offset-4 cursor-pointer whitespace-nowrap shrink-0"
          >
            Get support
          </button>
        </div>
      </div>

      {/* Main 7-Column Dark Footer */}
      <div className="bg-[#222222] text-zinc-300">
        <div className="max-w-[1440px] mx-auto px-6 py-12">
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-8 text-xs">
            {/* Column 1: Products */}
            <div className="space-y-3">
              <h3 className="text-white font-semibold text-[13px]">Products</h3>
              <ul className="space-y-2.5 text-zinc-400">
                {[
                  { label: 'Hypervolt', route: 'therapy' as PageRoute, filter: 'Hypervolt' },
                  { label: 'Normatec', route: 'recovery' as PageRoute, filter: 'Normatec' },
                  { label: 'Venom', route: 'therapy' as PageRoute, filter: 'Venom' },
                  { label: 'Vyper', route: 'therapy' as PageRoute, filter: 'Vyper' },
                  { label: 'Hypersphere', route: 'therapy' as PageRoute, filter: 'Hypersphere' },
                ].map((item) => (
                  <li key={item.label}>
                    <button
                      type="button"
                      onClick={() => onNavigate(item.route, undefined, item.filter)}
                      className="hover:text-white transition-colors cursor-pointer text-left"
                    >
                      {item.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 2: Popular Links */}
            <div className="space-y-3">
              <h3 className="text-white font-semibold text-[13px]">Popular Links</h3>
              <ul className="space-y-2.5 text-zinc-400">
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenSupport()}
                    className="hover:text-white transition-colors cursor-pointer text-left"
                  >
                    Dealer Store
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('shop')}
                    className="hover:text-white transition-colors cursor-pointer text-left"
                  >
                    Shop Online
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('home')}
                    className="hover:text-white transition-colors cursor-pointer text-left"
                  >
                    Brand Store
                  </button>
                </li>
              </ul>
            </div>

            {/* Column 3: Contact Us */}
            <div className="space-y-3">
              <h3 className="text-white font-semibold text-[13px]">Contact Us</h3>
              <ul className="space-y-2.5 text-zinc-400">
                <li>
                  <button
                    type="button"
                    onClick={onOpenSupport}
                    className="hover:text-white transition-colors cursor-pointer text-left"
                  >
                    Service And Support
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={onOpenSupport}
                    className="hover:text-white transition-colors cursor-pointer text-left leading-relaxed"
                  >
                    Hyperice India Service Centre
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('learn-more')}
                    className="hover:text-white transition-colors cursor-pointer text-left"
                  >
                    About Us
                  </button>
                </li>
              </ul>
            </div>

            {/* Column 4: Policies */}
            <div className="space-y-3">
              <h3 className="text-white font-semibold text-[13px]">Policies</h3>
              <ul className="space-y-2.5 text-zinc-400">
                {[
                  'Privacy Policy',
                  'Terms And Conditions',
                  'Exchange and Cancellation Policy',
                  'Shipping Policy',
                  'Payment Policy',
                ].map((policy) => (
                  <li key={policy}>
                    <button
                      type="button"
                      onClick={() => onOpenPolicy(policy)}
                      className="hover:text-white transition-colors cursor-pointer text-left leading-relaxed"
                    >
                      {policy}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 5: Social Media */}
            <div className="space-y-3">
              <h3 className="text-white font-semibold text-[13px]">Social Media</h3>
              <ul className="space-y-2.5 text-zinc-400">
                {['Facebook', 'Instagram', 'Youtube'].map((net) => (
                  <li key={net}>
                    <button
                      type="button"
                      onClick={() => onNavigate('learn-more')}
                      className="hover:text-white transition-colors cursor-pointer text-left"
                    >
                      {net}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 6: Hyperice Apps */}
            <div className="space-y-3">
              <h3 className="text-white font-semibold text-[13px]">Hyperice Apps</h3>
              <ul className="space-y-2.5 text-zinc-400">
                {['Core for iOS', 'Core for Android', 'Manage Core Account'].map((app) => (
                  <li key={app}>
                    <button
                      type="button"
                      onClick={() => onNavigate('learn-more')}
                      className="hover:text-white transition-colors cursor-pointer text-left leading-relaxed"
                    >
                      {app}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 7: Hyperice India Service Policy */}
            <div className="space-y-3">
              <h3 className="text-white font-semibold text-[13px] leading-snug">
                Hyperice India Service Policy
              </h3>
              <ul className="space-y-2.5 text-zinc-400">
                {[
                  'Product Complaint Process',
                  'Warranty Policy',
                  'Product Warranty Period',
                  'End of Life (EOL) Products',
                  'Warranty Exclusions',
                ].map((item) => (
                  <li key={item}>
                    <button
                      type="button"
                      onClick={() => onOpenPolicy(item)}
                      className="hover:text-white transition-colors cursor-pointer text-left leading-relaxed"
                    >
                      {item}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Find Us Here */}
          <div className="mt-10 pt-6 flex flex-wrap items-center gap-6">
            <span className="text-white font-semibold text-xs">Find Us here</span>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => onNavigate('learn-more')}
                aria-label="YouTube"
                className="w-8 h-8 rounded-full bg-[#c4302b] text-white flex items-center justify-center text-[10px] font-bold hover:scale-105 transition-transform cursor-pointer"
              >
                You
              </button>
              <button
                type="button"
                onClick={() => onNavigate('learn-more')}
                aria-label="Facebook"
                className="w-8 h-8 rounded-full bg-[#1877f2] text-white flex items-center justify-center text-sm font-bold hover:scale-105 transition-transform cursor-pointer"
              >
                f
              </button>
              <button
                type="button"
                onClick={() => onNavigate('learn-more')}
                aria-label="Instagram"
                className="w-8 h-8 rounded-full bg-gradient-to-tr from-[#f58529] via-[#dd2a7b] to-[#8134af] text-white flex items-center justify-center text-[11px] font-bold hover:scale-105 transition-transform cursor-pointer"
              >
                IG
              </button>
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-white/10 text-[11px] text-zinc-400">
            © 2024 Ruswic Synergizer India Private Limited All rights reserved
          </div>
        </div>
      </div>

      {/* Floating Scroll-to-Top & HyperCare Quick Chat Buttons */}
      <div className="fixed bottom-4 right-4 z-30 flex flex-col gap-2">
        <button
          type="button"
          onClick={scrollToTop}
          aria-label="Scroll to top"
          className="w-9 h-9 rounded-full bg-white text-[#141414] shadow-lg border border-zinc-200 flex items-center justify-center hover:bg-zinc-100 transition-colors cursor-pointer"
        >
          <ArrowUp className="w-4 h-4" />
        </button>
        <button
          type="button"
          onClick={onOpenSupport}
          aria-label="Contact HyperCare Support"
          className="w-9 h-9 rounded-full bg-[#25D366] text-white shadow-lg flex items-center justify-center hover:brightness-95 transition-all cursor-pointer"
        >
          <MessageCircle className="w-4 h-4" />
        </button>
      </div>
    </footer>
  );
};
