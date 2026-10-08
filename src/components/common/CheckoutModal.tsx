import React, { useState } from 'react';
import { X, Gift, Phone, Mail, ShoppingBag } from 'lucide-react';
import { queueSubmission } from '../../lib/webhook';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  product: {
    id: string;
    title: string;
    price: number;
    image: string;
  } | null;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({ isOpen, onClose, product }) => {
  if (!isOpen || !product) return null;

  const [selectedColor, setSelectedColor] = useState('Golden (Kesar Gold)');
  const [quantity, setQuantity] = useState(1);
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [submitError, setSubmitError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const colors = [
    { id: 'golden', label: 'Golden (Kesar Gold)' },
    { id: 'pink', label: 'Pink (Gulabi)' },
    { id: 'red', label: 'Red (Sindoor Red)' }
  ];

  const handleOrderSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError('');
    setIsSubmitting(true);
    const totalPrice = product.price * quantity;

    try {
      await queueSubmission({
        source: 'hamper-order',
        productId: product.id,
        product: product.title,
        quantity: Number(quantity),
        unitPrice: product.price,
        totalPrice,
        email,
        phone,
        colors: selectedColor,
      });
      setSubmitted(true);
    } catch (error) {
      console.error('Unable to submit hamper order:', error);
      setSubmitError('We could not send your order details. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="relative w-full max-w-lg bg-[#FFF8E8] border-2 border-[#B78A35] shadow-editorial p-6 sm:p-8 max-h-[90vh] overflow-y-auto text-[#17130F]">
        
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-[#17130F] hover:text-[#C83A25] border border-[#B78A35]/40 hover:bg-[#F8F0DC] cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-2 text-xs font-mono tracking-widest uppercase text-[#C83A25]">
          <ShoppingBag className="w-4 h-4" />
          <span>ATELIER ORDER INQUIRY</span>
        </div>

        <h3 className="font-serif text-2xl font-medium mt-1">
          {product.title}
        </h3>
        <p className="font-serif italic text-base text-[#A84A32]">
          Price: ₹{product.price.toLocaleString('en-IN')} per unit
        </p>

        <div className="mt-4 flex items-center gap-4 p-3 bg-[#F8F0DC] border border-[#B78A35]/30 rounded-lg">
          <img src={product.image} alt={product.title} className="w-16 h-16 object-cover border border-[#B78A35]" />
          <div>
            <p className="text-xs font-mono text-[#B78A35] uppercase">Atelier Curated Suite</p>
            <p className="font-serif text-sm font-bold text-[#17130F]">{product.title}</p>
          </div>
        </div>

        <form onSubmit={handleOrderSubmit} className="mt-6 space-y-5">
          
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-stone-600 mb-2">
              Select Color / Theme Edition <span className="text-red-500">*</span>
            </label>
            <div className="grid grid-cols-3 gap-3">
              {colors.map((c) => (
                <button
                  type="button"
                  key={c.id}
                  onClick={() => setSelectedColor(c.label)}
                  className={`p-2.5 text-xs font-mono uppercase border text-center transition-all cursor-pointer rounded-lg ${
                    selectedColor === c.label 
                      ? 'bg-[#C83A25] text-white border-[#C83A25] shadow-sm' 
                      : 'bg-white text-stone-700 border-stone-300 hover:border-[#B78A35]'
                  }`}
                >
                  {c.label.split(' ')[0]}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-stone-600 mb-1">
              Quantity
            </label>
            <input
              id="order-quantity"
              name="quantity"
              type="number"
              required
              min="1"
              max="20"
              step="1"
              value={quantity}
              onChange={(e) => {
                const parsedQuantity = Number.parseInt(e.target.value, 10);
                setQuantity(Number.isNaN(parsedQuantity) ? 1 : Math.min(20, Math.max(1, parsedQuantity)));
              }}
              className="w-full px-4 py-2.5 bg-white text-stone-900 border border-stone-300 rounded-lg text-sm font-mono focus:outline-none focus:border-[#C83A25]"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-stone-600 mb-1 flex items-center gap-1">
                <Phone className="w-3 h-3 text-[#C83A25]" /> Phone Number <span className="text-red-500">*</span>
              </label>
              <input
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="e.g. 9876543210"
                className="w-full px-4 py-2.5 bg-white text-stone-900 border border-stone-300 rounded-lg text-sm focus:outline-none focus:border-[#C83A25]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-stone-600 mb-1 flex items-center gap-1">
                <Mail className="w-3 h-3 text-[#C83A25]" /> Email Address
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="e.g. name@example.com"
                className="w-full px-4 py-2.5 bg-white text-stone-900 border border-stone-300 rounded-lg text-sm focus:outline-none focus:border-[#C83A25]"
              />
            </div>
          </div>

          <div className="p-3 bg-[#F8F0DC]/80 border border-[#B78A35]/40 flex items-center justify-between font-mono text-sm text-stone-900">
            <span>Total Estimated:</span>
            <span className="font-bold text-[#C83A25] text-base">₹{(product.price * quantity).toLocaleString('en-IN')}</span>
          </div>

          {submitError && (
            <p role="alert" className="text-sm text-[#A91F32]">
              {submitError}
            </p>
          )}
          {submitted && (
            <p role="status" className="text-sm text-[#315C42]">
              Your order details have been sent successfully. We will be in touch soon.
            </p>
          )}

          <button
            type="submit"
            disabled={isSubmitting || submitted}
            className="w-full py-3.5 bg-[#C83A25] hover:bg-[#A91F32] disabled:opacity-60 text-white font-serif text-sm tracking-widest uppercase transition-colors shadow-md flex items-center justify-center gap-2 cursor-pointer font-bold"
          >
            <Gift className="w-4 h-4" />
            {isSubmitting ? 'Sending Order Details...' : submitted ? 'Order Details Sent' : 'Send Order Details'}
          </button>

          <p className="text-[11px] text-center text-stone-500 font-mono">
            Your order and contact details will be sent directly to Kalaantara.
          </p>
        </form>

      </div>
    </div>
  );
};