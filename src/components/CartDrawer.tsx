import React, { useState } from 'react';
import { X, Plus, Minus, Trash2, CheckCircle2, ShieldCheck } from 'lucide-react';
import { CartItem, OrderRecord } from '../types/store';
import { formatINR } from '../data/catalog';
import { ProductVisual } from './ProductVisual';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQty: (id: string, delta: number) => void;
  onRemove: (id: string) => void;
  onCompleteOrder: (order: OrderRecord) => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  items,
  onUpdateQty,
  onRemove,
  onCompleteOrder,
}) => {
  const [checkoutStep, setCheckoutStep] = useState<'bag' | 'checkout' | 'confirmed'>('bag');
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [pincode, setPincode] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('Razorpay UPI / Cards');
  const [confirmedOrder, setConfirmedOrder] = useState<OrderRecord | null>(null);
  const [formError, setFormError] = useState('');

  if (!isOpen) return null;

  const subtotal = items.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const mrpTotal = items.reduce((acc, item) => acc + item.product.mrp * item.quantity, 0);
  const totalSavings = Math.max(0, mrpTotal - subtotal);

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !phone.trim() || !address.trim() || !city.trim() || !pincode.trim()) {
      setFormError('Please fill in all delivery fields to place your order.');
      return;
    }
    setFormError('');
    const newOrder: OrderRecord = {
      id: `HYP-${Math.floor(100000 + Math.random() * 900000)}`,
      createdAt: new Date().toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      }),
      items: items.map((i) => ({
        name: i.product.name,
        quantity: i.quantity,
        price: i.product.price,
      })),
      total: subtotal,
      paymentMethod,
      customerName: customerName.trim(),
      city: city.trim(),
      status: 'Confirmed — Preparing Dispatch',
    };
    onCompleteOrder(newOrder);
    setConfirmedOrder(newOrder);
    setCheckoutStep('confirmed');
  };

  const handleClose = () => {
    if (checkoutStep === 'confirmed') {
      setCheckoutStep('bag');
      setConfirmedOrder(null);
    }
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div className="fixed inset-0 bg-black/55" onClick={handleClose} />
      <aside className="relative z-10 w-full max-w-md bg-white h-full flex flex-col shadow-2xl">
        {/* Drawer Header */}
        <div className="px-5 py-4 bg-black text-white flex items-center justify-between">
          <h2 className="font-display font-bold text-base">
            {checkoutStep === 'bag'
              ? `Your Bag (${items.reduce((s, i) => s + i.quantity, 0)})`
              : checkoutStep === 'checkout'
              ? 'Express Checkout'
              : 'Order Confirmed'}
          </h2>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close bag"
            className="p-1 text-zinc-300 hover:text-white cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-5">
          {checkoutStep === 'confirmed' && confirmedOrder ? (
            <div className="py-6 space-y-4">
              <div className="flex items-center gap-2.5 text-[#15803d]">
                <CheckCircle2 className="w-6 h-6" />
                <span className="font-display font-bold text-lg">
                  Order #{confirmedOrder.id} Confirmed
                </span>
              </div>
              <p className="text-xs text-zinc-600 leading-relaxed">
                Thank you, {confirmedOrder.customerName}. Your Hyperice gear is being prepared for
                free express dispatch to {confirmedOrder.city}.
              </p>
              <div className="border border-zinc-200 p-4 space-y-2 text-xs">
                <p className="font-semibold text-[#141414]">Order Summary</p>
                {confirmedOrder.items.map((it) => (
                  <div key={it.name} className="flex justify-between text-zinc-600 tabular-nums">
                    <span>
                      {it.name} × {it.quantity}
                    </span>
                    <span>{formatINR(it.price * it.quantity)}</span>
                  </div>
                ))}
                <div className="pt-2 border-t border-zinc-200 flex justify-between font-bold text-[#141414] tabular-nums">
                  <span>Total Paid ({confirmedOrder.paymentMethod})</span>
                  <span>{formatINR(confirmedOrder.total)}</span>
                </div>
              </div>
              <button
                type="button"
                onClick={handleClose}
                className="w-full py-2.5 bg-[#141414] text-white text-xs font-semibold cursor-pointer"
              >
                Continue Shopping
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="py-20 text-center space-y-3">
              <p className="text-sm font-semibold text-[#141414]">Your shopping bag is empty.</p>
              <p className="text-xs text-zinc-500">
                Explore Hypervolt, Normatec, or Venom recovery gear to get started.
              </p>
            </div>
          ) : checkoutStep === 'bag' ? (
            <div className="space-y-4">
              {items.map((item) => (
                <div
                  key={item.product.id}
                  className="flex gap-3.5 pb-4 border-b border-zinc-200 items-start"
                >
                  <div className="w-20 h-20 bg-[#f4f4f4] shrink-0 overflow-hidden">
                    <ProductVisual visualType={item.product.visualType} alt={item.product.name} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="text-xs font-bold text-[#141414] truncate">
                        {item.product.name}
                      </h3>
                      <button
                        type="button"
                        onClick={() => onRemove(item.product.id)}
                        aria-label={`Remove ${item.product.name}`}
                        className="text-zinc-400 hover:text-red-600 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <p className="text-[11px] text-zinc-500 mt-0.5">{item.product.therapy}</p>
                    <div className="mt-2.5 flex items-center justify-between">
                      <div className="inline-flex items-center border border-zinc-300">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.product.id, -1)}
                          aria-label="Decrease quantity"
                          className="w-7 h-7 flex items-center justify-center hover:bg-zinc-100 cursor-pointer"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="w-7 text-center text-xs font-semibold tabular-nums">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.product.id, 1)}
                          aria-label="Increase quantity"
                          className="w-7 h-7 flex items-center justify-center hover:bg-zinc-100 cursor-pointer"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                      <span className="text-xs font-bold text-[#c23b16] tabular-nums">
                        {formatINR(item.product.price * item.quantity)}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <form id="checkout-form" onSubmit={handlePlaceOrder} className="space-y-3.5 text-xs">
              <div>
                <label className="block font-semibold mb-1">Full Name</label>
                <input
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Aarav Sharma"
                  className="w-full h-9 px-3 border border-zinc-300 focus:outline-none focus:border-black"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold mb-1">Mobile Number</label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98765 43210"
                    className="w-full h-9 px-3 border border-zinc-300 focus:outline-none focus:border-black"
                  />
                </div>
                <div>
                  <label className="block font-semibold mb-1">PIN Code</label>
                  <input
                    type="text"
                    value={pincode}
                    onChange={(e) => setPincode(e.target.value)}
                    placeholder="400001"
                    className="w-full h-9 px-3 border border-zinc-300 focus:outline-none focus:border-black"
                  />
                </div>
              </div>
              <div>
                <label className="block font-semibold mb-1">Delivery Address</label>
                <input
                  type="text"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="House/Flat No, Street, Locality"
                  className="w-full h-9 px-3 border border-zinc-300 focus:outline-none focus:border-black"
                />
              </div>
              <div>
                <label className="block font-semibold mb-1">City &amp; State</label>
                <input
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="Mumbai, Maharashtra"
                  className="w-full h-9 px-3 border border-zinc-300 focus:outline-none focus:border-black"
                />
              </div>
              <div>
                <label className="block font-semibold mb-1">Payment Option</label>
                <select
                  value={paymentMethod}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                  className="w-full h-9 px-3 border border-zinc-300 bg-white focus:outline-none focus:border-black"
                >
                  <option>Razorpay UPI / Cards</option>
                  <option>Zero-Cost EMI (Credit Card)</option>
                  <option>Cash on Delivery (Free Pan-India)</option>
                </select>
              </div>
              {formError && <p className="text-red-600 text-xs">{formError}</p>}
              <div className="pt-2 flex items-center gap-2 text-[11px] text-zinc-500">
                <ShieldCheck className="w-4 h-4 text-[#15803d]" />
                <span>7-day easy exchange · 1-year official Hyperice India warranty</span>
              </div>
            </form>
          )}
        </div>

        {/* Footer Totals & CTA */}
        {items.length > 0 && checkoutStep !== 'confirmed' && (
          <div className="border-t border-zinc-200 p-5 bg-zinc-50 space-y-3">
            <div className="space-y-1 text-xs tabular-nums">
              <div className="flex justify-between text-zinc-600">
                <span>Shipping (Pan-India)</span>
                <span className="text-[#15803d] font-semibold">FREE</span>
              </div>
              {totalSavings > 0 && (
                <div className="flex justify-between text-[#15803d]">
                  <span>Total Savings</span>
                  <span>-{formatINR(totalSavings)}</span>
                </div>
              )}
              <div className="flex justify-between text-sm font-bold text-[#141414] pt-1">
                <span>Total (Incl. taxes)</span>
                <span>{formatINR(subtotal)}</span>
              </div>
            </div>

            {checkoutStep === 'bag' ? (
              <button
                type="button"
                onClick={() => setCheckoutStep('checkout')}
                className="w-full py-3 bg-[#a80f3c] hover:bg-[#8c0b31] text-white text-xs font-bold uppercase tracking-wider cursor-pointer transition-colors"
              >
                Proceed to Checkout
              </button>
            ) : (
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setCheckoutStep('bag')}
                  className="px-4 py-3 border border-zinc-300 text-xs font-semibold cursor-pointer"
                >
                  Back
                </button>
                <button
                  type="submit"
                  form="checkout-form"
                  className="flex-1 py-3 bg-[#a80f3c] hover:bg-[#8c0b31] text-white text-xs font-bold uppercase tracking-wider cursor-pointer"
                >
                  Place Order · {formatINR(subtotal)}
                </button>
              </div>
            )}
          </div>
        )}
      </aside>
    </div>
  );
};
