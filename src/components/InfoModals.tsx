import React, { useState } from 'react';
import { X, CheckCircle2, Phone, Mail, MapPin } from 'lucide-react';
import { OrderRecord } from '../types/store';
import { formatINR } from '../data/catalog';

interface SupportModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SupportModal: React.FC<SupportModalProps> = ({ isOpen, onClose }) => {
  const [submitted, setSubmitted] = useState(false);
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('Warranty & Service');
  const [message, setMessage] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !message.trim()) return;
    setSubmitted(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/65">
      <div className="bg-white text-[#141414] max-w-md w-full p-6 shadow-2xl relative space-y-4">
        <button
          type="button"
          onClick={() => {
            setSubmitted(false);
            onClose();
          }}
          aria-label="Close support modal"
          className="absolute top-4 right-4 text-zinc-400 hover:text-black cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <h2 className="font-display font-bold text-lg">HyperCare India Support</h2>
        <div className="bg-zinc-50 border border-zinc-200 p-3 text-xs text-zinc-600 space-y-1.5">
          <p className="font-semibold text-[#141414]">
            Ruswic Synergizer India Private Limited
          </p>
          <p className="flex items-center gap-2">
            <MapPin className="w-3.5 h-3.5 shrink-0" />
            <span>Authorized Hyperice India Service Centre · Mumbai &amp; Bengaluru</span>
          </p>
          <p className="flex items-center gap-2">
            <Phone className="w-3.5 h-3.5 shrink-0" />
            <span>Mon–Sat · 10:00 AM – 6:30 PM IST</span>
          </p>
          <p className="flex items-center gap-2">
            <Mail className="w-3.5 h-3.5 shrink-0" />
            <span>support@hyperice-india.example</span>
          </p>
        </div>

        {submitted ? (
          <div className="py-4 space-y-3 text-center">
            <CheckCircle2 className="w-8 h-8 text-[#15803d] mx-auto" />
            <p className="text-sm font-semibold">Request Logged</p>
            <p className="text-xs text-zinc-600">
              Our HyperCare specialist team will respond to {email} within 1 business day.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-3 text-xs">
            <div>
              <label className="block font-semibold mb-1">Email Address</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full h-9 px-3 border border-zinc-300 focus:outline-none focus:border-black"
              />
            </div>
            <div>
              <label className="block font-semibold mb-1">Inquiry Type</label>
              <select
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                className="w-full h-9 px-3 border border-zinc-300 bg-white focus:outline-none focus:border-black"
              >
                <option>Warranty &amp; Service</option>
                <option>Order Tracking &amp; Exchange</option>
                <option>Product Recommendation</option>
                <option>Dealer / Gym Partnership</option>
              </select>
            </div>
            <div>
              <label className="block font-semibold mb-1">How can we help?</label>
              <textarea
                rows={3}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Share your device model or order reference..."
                className="w-full p-3 border border-zinc-300 focus:outline-none focus:border-black"
              />
            </div>
            <button
              type="submit"
              className="w-full py-2.5 bg-[#141414] hover:bg-black text-white font-semibold cursor-pointer"
            >
              Submit Request
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

export const EmiModal: React.FC<{ isOpen: boolean; onClose: () => void }> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/65">
      <div className="bg-white text-[#141414] max-w-lg w-full p-6 shadow-2xl relative space-y-4">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close EMI plans"
          className="absolute top-4 right-4 text-zinc-400 hover:text-black cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>
        <h2 className="font-display font-bold text-lg">Zero Cost EMI &amp; Pay Later Plans</h2>
        <p className="text-xs text-zinc-600">
          Available on all major Indian credit cards via Razorpay on orders above ₹5,000.
        </p>
        <div className="border border-zinc-200 divide-y divide-zinc-200 text-xs tabular-nums">
          <div className="grid grid-cols-3 px-4 py-2.5 bg-zinc-50 font-semibold">
            <span>Tenure</span>
            <span>Interest Rate</span>
            <span>Example (₹32,990)</span>
          </div>
          <div className="grid grid-cols-3 px-4 py-2.5">
            <span>3 Months</span>
            <span className="text-[#15803d] font-semibold">0% p.a.</span>
            <span>₹10,997 / mo</span>
          </div>
          <div className="grid grid-cols-3 px-4 py-2.5">
            <span>6 Months</span>
            <span className="text-[#15803d] font-semibold">0% p.a.</span>
            <span>₹5,498 / mo</span>
          </div>
          <div className="grid grid-cols-3 px-4 py-2.5">
            <span>9 Months</span>
            <span>14% p.a.</span>
            <span>₹3,879 / mo</span>
          </div>
        </div>
        <p className="text-[11px] text-zinc-500">
          Supported banks: HDFC, ICICI, Axis, SBI, Kotak, American Express, RBL, HSBC, YES, Standard
          Chartered, Federal Bank, IDFC First, Bank of Baroda, IndusInd.
        </p>
      </div>
    </div>
  );
};

export const AccountModal: React.FC<{
  isOpen: boolean;
  onClose: () => void;
  orders: OrderRecord[];
}> = ({ isOpen, onClose, orders }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/65">
      <div className="bg-white text-[#141414] max-w-md w-full p-6 shadow-2xl relative space-y-4">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close account modal"
          className="absolute top-4 right-4 text-zinc-400 hover:text-black cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>
        <h2 className="font-display font-bold text-lg">My Orders &amp; Warranty</h2>
        {orders.length === 0 ? (
          <p className="text-xs text-zinc-600 py-6 text-center">
            No orders placed yet. Add any Hyperice device to your bag to experience instant checkout.
          </p>
        ) : (
          <div className="space-y-3 max-h-80 overflow-y-auto">
            {orders.map((order) => (
              <div key={order.id} className="border border-zinc-200 p-3 text-xs space-y-1.5">
                <div className="flex justify-between font-bold">
                  <span>Order #{order.id}</span>
                  <span className="text-[#15803d]">{order.status}</span>
                </div>
                <p className="text-zinc-500">
                  {order.createdAt} · {order.city}
                </p>
                <div className="pt-1 border-t border-zinc-100 flex justify-between font-semibold tabular-nums">
                  <span>
                    {order.items.reduce((s, i) => s + i.quantity, 0)} item(s) · {order.paymentMethod}
                  </span>
                  <span>{formatINR(order.total)}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export const PolicyModal: React.FC<{ title: string | null; onClose: () => void }> = ({
  title,
  onClose,
}) => {
  if (!title) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/65">
      <div className="bg-white text-[#141414] max-w-md w-full p-6 shadow-2xl relative space-y-3">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close policy modal"
          className="absolute top-4 right-4 text-zinc-400 hover:text-black cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>
        <h2 className="font-display font-bold text-lg">{title}</h2>
        <p className="text-xs text-zinc-600 leading-relaxed">
          All authentic Hyperice products purchased through our authorized India storefront
          (operated by Ruswic Synergizer India Private Limited) include free insured nationwide
          shipping, a 7-day unused exchange window, and a 1-year official manufacturer warranty
          serviced locally in India.
        </p>
      </div>
    </div>
  );
};
