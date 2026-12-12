import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import type { StoreProduct } from '../../types/store';
import { useStore } from '../../context/StoreContext';
import { HopkidIcon } from '../HopkidIcon';

interface ProductQuickViewModalProps {
  product: StoreProduct | null;
  onClose: () => void;
}

export const ProductQuickViewModal: React.FC<ProductQuickViewModalProps> = ({
  product,
  onClose,
}) => {
  const { addToCart, toggleWishlist, wishlist } = useStore();
  const navigate = useNavigate();

  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState(product?.sizes[0] || '');
  const [selectedColor, setSelectedColor] = useState(product?.colors[0]?.name || '');
  const [quantity, setQuantity] = useState(1);
  const [zoomed, setZoomed] = useState(false);
  const [showSizeGuide, setShowSizeGuide] = useState(false);
  const [pincode, setPincode] = useState('');
  const [pincodeStatus, setPincodeStatus] = useState<string | null>(null);

  if (!product) return null;

  const activeSize = selectedSize || product.sizes[0];
  const activeColor = selectedColor || product.colors[0]?.name;
  const wished = wishlist.includes(product.id);

  const checkPincode = () => {
    if (pincode.trim().length !== 6 || isNaN(Number(pincode))) {
      setPincodeStatus('Please enter a valid 6-digit pincode.');
      return;
    }
    setPincodeStatus(`Express delivery available to ${pincode} in 2–4 business days.`);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl max-h-[92vh] overflow-y-auto rounded-3xl border border-[#EBEBEB] bg-white shadow-2xl animate-hopkid-fade-up"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close quick view"
          className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-[#EBEBEB] bg-white text-[#242424] hover:bg-[#EBF7F4]"
        >
          <HopkidIcon name="close" className="h-5 w-5" />
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Left Images */}
          <div className="bg-[#F8F8F8] p-5 sm:p-7 lg:col-span-6">
            <div
              onClick={() => setZoomed((z) => !z)}
              className="relative h-80 sm:h-96 overflow-hidden rounded-2xl bg-white cursor-zoom-in border border-[#EBEBEB]"
            >
              <img
                src={product.images[selectedImage] || product.images[0]}
                alt={product.name}
                className={`h-full w-full object-cover object-top transition-transform duration-300 ${
                  zoomed ? 'scale-150 cursor-zoom-out' : 'hover:scale-105'
                }`}
              />
              <span className="absolute bottom-3 right-3 inline-flex items-center gap-1 rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-bold text-[#242424]">
                <HopkidIcon name="zoomIn" className="h-3.5 w-3.5 text-[#3BA38B]" />
                {zoomed ? 'Click to reset' : 'Click to zoom'}
              </span>
            </div>

            <div className="mt-3 flex gap-2.5">
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setSelectedImage(idx)}
                  className={`h-16 w-16 overflow-hidden rounded-xl border-2 transition-all ${
                    selectedImage === idx ? 'border-[#3BA38B] scale-105' : 'border-[#EBEBEB] opacity-70'
                  }`}
                >
                  <img src={img} alt="" className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Right Info */}
          <div className="p-5 sm:p-7 lg:col-span-6 space-y-4">
            <div>
              <div className="flex items-center gap-2 text-xs font-bold text-[#3BA38B]">
                <span>{product.brand}</span>
                <span>·</span>
                <span>Age: {product.ageGroup}</span>
              </div>
              <h2 className="mt-1 text-xl font-extrabold text-[#242424] sm:text-2xl">{product.name}</h2>
              <div className="mt-2 flex items-center gap-3">
                <span className="text-2xl font-extrabold text-[#057A70]">₹{product.price}</span>
                {product.originalPrice > product.price && (
                  <span className="text-sm line-through text-[#545454]">₹{product.originalPrice}</span>
                )}
                {product.discountPercent > 0 && (
                  <span className="rounded-full bg-[#FFE4D4] px-2.5 py-0.5 text-xs font-extrabold text-[#A7144C]">
                    {product.discountLabel || `${product.discountPercent}% OFF`}
                  </span>
                )}
              </div>
            </div>

            <p className="text-xs font-medium leading-relaxed text-[#545454]">{product.description}</p>

            {/* Colors */}
            <div>
              <p className="text-xs font-extrabold text-[#242424]">
                Color: <span className="text-[#057A70]">{activeColor}</span>
              </p>
              <div className="mt-2 flex flex-wrap gap-2">
                {product.colors.map((c) => (
                  <button
                    key={c.name}
                    type="button"
                    onClick={() => setSelectedColor(c.name)}
                    className={`flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-bold ${
                      activeColor === c.name
                        ? 'border-[#3BA38B] bg-[#EBF7F4] text-[#057A70]'
                        : 'border-[#EBEBEB] bg-white text-[#545454]'
                    }`}
                  >
                    <span className="h-3.5 w-3.5 rounded-full border border-black/10" style={{ backgroundColor: c.hex }} />
                    {c.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Sizes */}
            <div>
              <div className="flex items-center justify-between">
                <p className="text-xs font-extrabold text-[#242424]">Select Size</p>
                <button
                  type="button"
                  onClick={() => setShowSizeGuide((s) => !s)}
                  className="text-xs font-bold text-[#3BA38B] hover:underline"
                >
                  {showSizeGuide ? 'Hide Size Guide' : 'Size Guide'}
                </button>
              </div>
              <div className="mt-2 flex flex-wrap gap-2">
                {product.sizes.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setSelectedSize(s)}
                    className={`rounded-xl border px-3.5 py-1.5 text-xs font-extrabold transition-all ${
                      activeSize === s
                        ? 'border-[#3BA38B] bg-[#3BA38B] text-white'
                        : 'border-[#EBEBEB] bg-white text-[#242424] hover:border-[#3BA38B]'
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
              {showSizeGuide && (
                <div className="mt-2 rounded-xl bg-[#F8F8F8] p-2.5 text-[11px] font-semibold text-[#545454]">
                  1–2 Y (Chest 21") · 3–4 Y (Chest 23") · 5–6 Y (Chest 25") · 7–8 Y (Chest 27")
                </div>
              )}
            </div>

            {/* Quantity & Availability */}
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2 rounded-full border border-[#EBEBEB] px-3 py-1">
                <button type="button" onClick={() => setQuantity((q) => Math.max(1, q - 1))} className="p-1">
                  <HopkidIcon name="subtract" className="h-3.5 w-3.5" />
                </button>
                <span className="w-6 text-center text-xs font-extrabold">{quantity}</span>
                <button type="button" onClick={() => setQuantity((q) => q + 1)} className="p-1">
                  <HopkidIcon name="add" className="h-3.5 w-3.5" />
                </button>
              </div>
              <span className={`rounded-full px-3 py-1 text-xs font-extrabold ${product.inStock ? 'bg-[#EBF7F4] text-[#057A70]' : 'bg-rose-50 text-[#DB1215]'}`}>
                {product.inStock ? 'In Stock & Ready to Ship' : 'Out of Stock'}
              </span>
            </div>

            {/* Delivery Pincode */}
            <div className="space-y-1.5">
              <div className="flex gap-2">
                <input
                  type="text"
                  maxLength={6}
                  value={pincode}
                  onChange={(e) => setPincode(e.target.value)}
                  placeholder="Check delivery pincode..."
                  className="flex-1 rounded-xl border border-[#EBEBEB] bg-[#F8F8F8] px-3 py-2 text-xs font-semibold"
                />
                <button
                  type="button"
                  onClick={checkPincode}
                  className="rounded-xl border border-[#3BA38B] px-4 py-2 text-xs font-extrabold text-[#057A70] hover:bg-[#EBF7F4]"
                >
                  Check
                </button>
              </div>
              {pincodeStatus && <p className="text-[11px] font-bold text-[#057A70]">{pincodeStatus}</p>}
            </div>

            {/* Actions */}
            <div className="flex flex-wrap gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => toggleWishlist(product.id)}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-[#EBEBEB] hover:bg-[#EBF7F4]"
                aria-label="Wishlist"
              >
                <HopkidIcon name="heart" active={wished} className={`h-5 w-5 ${wished ? 'text-[#A7144C]' : ''}`} />
              </button>
              <button
                type="button"
                onClick={() => {
                  addToCart(product, activeSize, activeColor, quantity);
                  onClose();
                }}
                className="flex-1 rounded-full border-2 border-[#3BA38B] py-2.5 text-xs font-extrabold uppercase tracking-wider text-[#057A70] hover:bg-[#EBF7F4]"
              >
                Add to Cart
              </button>
              <button
                type="button"
                onClick={() => {
                  addToCart(product, activeSize, activeColor, quantity);
                  onClose();
                  navigate('/checkout');
                }}
                className="flex-1 rounded-full bg-[#3BA38B] py-2.5 text-xs font-extrabold uppercase tracking-wider text-white hover:bg-[#057A70]"
              >
                Buy Now
              </button>
            </div>

            <div className="pt-1 text-center">
              <Link
                to={`/product/${product.id}`}
                onClick={onClose}
                className="inline-flex items-center gap-1 text-xs font-extrabold text-[#057A70] hover:underline"
              >
                View Full Details <HopkidIcon name="arrowRight" className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
