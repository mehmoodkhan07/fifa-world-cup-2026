/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShoppingBag, Star, ShoppingCart, Trash2, Shield, Heart, X, Check, AlertCircle, Sparkles, CreditCard } from 'lucide-react';

interface MerchItem {
  id: string;
  name: string;
  category: string;
  description: string;
  price: number;
  rating: number;
  image: string;
  isPopular?: boolean;
}

interface CartItem {
  product: MerchItem;
  quantity: number;
}

export default function ShopCatalog() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [showCart, setShowCart] = useState(false);
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [isOrdered, setIsOrdered] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  // Voucher coupon codes integration
  const [couponCode, setCouponCode] = useState('');
  const [discountPercent, setDiscountPercent] = useState(0);
  const [couponStatus, setCouponStatus] = useState<'idle' | 'valid' | 'invalid'>('idle');

  // Hardcode stock items using elegant stock photography references
  const PRODUCTS: MerchItem[] = [
    {
      id: 'merch-1',
      name: 'FIFA 2026 Official Matchday Ball',
      category: 'Souvenirs',
      description: 'The official aerodynamic match ball containing RFID-tracking arrays. High structural durability for professional football.',
      price: 160.00,
      rating: 4.9,
      image: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&q=80&w=800',
      isPopular: true
    },
    {
      id: 'merch-2',
      name: 'Co-Hosts Special Edition Crest Jersey',
      category: 'Apparel',
      description: 'Fully sublimated lightweight sports jersey featuring custom metallic composite emblems of the USA, Mexico & Canada.',
      price: 95.00,
      rating: 4.8,
      image: 'https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&q=80&w=800',
      isPopular: true
    },
    {
      id: 'merch-3',
      name: 'Unified Host Cities Scarf (Knit Edition)',
      category: 'Apparel',
      description: 'Super-soft high fidelity acrylic knit stadium scarf representing the 16 host cities of the Americas.',
      price: 32.00,
      rating: 4.7,
      image: 'https://images.unsplash.com/photo-1540747737956-378724044282?auto=format&fit=crop&q=80&w=800'
    },
    {
      id: 'merch-4',
      name: 'Golden Emblem Commemorative Trophy Replica',
      category: 'Souvenirs',
      description: 'A scaled 1:4 brass-alloy plated replica of the standard World Cup Trophy on a polished dark obsidian pedestal block.',
      price: 125.00,
      rating: 4.9,
      image: 'https://images.unsplash.com/photo-1564982751279-89292c3497be?auto=format&fit=crop&q=80&w=800'
    },
    {
      id: 'merch-5',
      name: 'Host Cities Lightweight Windbreaker',
      category: 'Apparel',
      description: 'Water-resistant, fully tape-seamed nylon wind jacket featuring neon structural graphics of participating stadium zones.',
      price: 110.00,
      rating: 4.6,
      image: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&q=80&w=800'
    },
    {
      id: 'merch-6',
      name: 'Professional Field Soccer Cleats (Neo)',
      category: 'Footwear',
      description: 'Lightweight sprint plate soccer shoes optimized for maximum traction on natural grass fields during high-speed transitions.',
      price: 210.00,
      rating: 4.8,
      image: 'https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&q=80&w=800'
    }
  ];

  const handleAddToCart = (product: MerchItem) => {
    setCart(prev => {
      const existing = prev.find(item => item.product.id === product.id);
      if (existing) {
        return prev.map(item =>
          item.product.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
  };

  const handleRemoveFromCart = (productId: string) => {
    setCart(prev => prev.filter(item => item.product.id !== productId));
  };

  const handleUpdateQuantity = (productId: string, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.product.id === productId) {
        const qty = item.quantity + delta;
        return { ...item, quantity: qty < 1 ? 1 : qty };
      }
      return item;
    }));
  };

  const applyVoucher = () => {
    const code = couponCode.trim().toLowerCase();
    if (code === 'fifa26' || code === 'cohosts' || code === 'executive') {
      setDiscountPercent(15);
      setCouponStatus('valid');
    } else {
      setDiscountPercent(0);
      setCouponStatus('invalid');
    }
  };

  const handleCheckoutSim = () => {
    setIsCheckingOut(true);
    setTimeout(() => {
      setIsCheckingOut(false);
      setIsOrdered(true);
      setCart([]);
      setDiscountPercent(0);
      setCouponStatus('idle');
      setCouponCode('');
    }, 1600);
  };

  // Filter items
  const filteredProducts = PRODUCTS.filter(p => {
    const matchesCategory = selectedCategory === 'All' || p.category === selectedCategory;
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          p.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  // Totals calculations
  const cartSubtotal = cart.reduce((acc, item) => acc + (item.product.price * item.quantity), 0);
  const discountAmount = cartSubtotal * (discountPercent / 100);
  const shippingCharge = cartSubtotal > 150 ? 0.00 : 9.50;
  const grandTotal = cartSubtotal - discountAmount + shippingCharge;

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 py-6 text-white text-left">
      
      {/* Title Header */}
      <div className="border-b border-slate-800 pb-5 mb-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-2 py-0.5 bg-sky-500/10 text-sky-400 text-xs font-mono font-bold rounded border border-sky-500/20 mb-2 uppercase">
            <ShoppingBag className="w-3.5 h-3.5" /> Official licensed football shop
          </div>
          <h2 id="merchant-shop-title" className="text-2xl md:text-3xl font-bold tracking-tight">
            Official E-Commerce Marketplace
          </h2>
          <p className="text-slate-400 text-xs mt-1">
            Secure rare co-hosts jerseys, knit scarves, matchballs, and apply promo codes for priority secure shipping.
          </p>
        </div>

        {/* Floating Cart Indicator button */}
        <button
          onClick={() => setShowCart(!showCart)}
          className="relative p-2.5 px-4 bg-slate-900 hover:bg-slate-850 border border-slate-800 hover:border-slate-700 text-xs font-mono text-slate-350 hover:text-white rounded-lg transition duration-150 cursor-pointer flex items-center gap-2 select-none"
          id="cart-indicator-btn"
        >
          <ShoppingCart className="w-4 h-4 text-emerald-400" />
          <span>My Fan Basket</span>
          {cart.length > 0 && (
            <span className="bg-emerald-500 text-black font-extrabold text-[9px] w-5 h-5 rounded-full flex items-center justify-center animate-bounce">
              {cart.reduce((agg, it) => agg + it.quantity, 0)}
            </span>
          )}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Side: Category filtering and Catalog Items (8 cols or full if cart closed) */}
        <div className={showCart && cart.length > 0 ? 'lg:col-span-8 space-y-6' : 'lg:col-span-12 space-y-6'}>
          {/* Controls Bar */}
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 py-1 border-b border-slate-850/60 pb-4">
            <div className="relative w-full md:flex-1">
              <input
                type="text"
                placeholder="Search official soccer caps, cleats, replica balls..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-slate-900 border border-slate-850 rounded-lg py-2 pl-4 pr-4 text-xs text-slate-200 placeholder-slate-55s focus:outline-none focus:border-slate-700 text-left"
                id="shop-search-input"
              />
            </div>

            <div className="flex gap-2 w-full md:w-auto overflow-x-auto">
              {['All', 'Apparel', 'Souvenirs', 'Footwear'].map(cat => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3 py-1.5 text-xs font-mono rounded-lg transition duration-150 cursor-pointer ${
                    selectedCategory === cat
                      ? 'bg-emerald-600 text-white font-bold'
                      : 'bg-slate-900 border border-slate-805 text-slate-400 hover:border-slate-705'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Active order confirmation overlay */}
          <AnimatePresence>
            {isOrdered && (
              <motion.div
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="bg-emerald-950/20 border-2 border-dashed border-emerald-500/30 p-5 rounded-2xl flex flex-col items-center text-center space-y-2 relative"
                id="shop-success-panel"
              >
                <div className="p-2 bg-emerald-500 rounded text-black animate-bounce">
                  <Check className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-white font-sans">Simulated Shop Purchase Logged!</h3>
                <p className="text-xs text-slate-400 max-w-lg leading-relaxed">
                  Your official fan package invoice and priority shipping dispatch code was dispatched to your synced profile email successfully. Thank you for supporting the hosts!
                </p>
                <button
                  onClick={() => setIsOrdered(false)}
                  className="px-3 py-1 bg-slate-900 border border-slate-800 text-[10px] font-mono text-slate-400 hover:text-white rounded cursor-pointer mt-1"
                >
                  Clear System Message
                </button>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Products Grid */}
          {filteredProducts.length > 0 ? (
            <div className={`grid grid-cols-1 gap-6 ${showCart && cart.length > 0 ? 'md:grid-cols-2' : 'md:grid-cols-3'}`}>
              {filteredProducts.map(product => (
                <div
                  key={product.id}
                  className="bg-slate-900/60 border border-slate-800 hover:border-slate-700/80 p-5 rounded-2xl flex flex-col justify-between transition group relative"
                >
                  {product.isPopular && (
                    <span className="absolute top-3 right-3 bg-amber-500/10 text-amber-500 text-[8px] font-mono font-bold px-2 py-0.5 rounded uppercase tracking-wider">
                      🔥 Top Seller
                    </span>
                  )}

                  <div className="space-y-3 text-left">
                    <img
                      src={product.image}
                      alt={product.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-44 object-cover rounded-xl border border-slate-850 select-none group-hover:scale-[1.01] transition duration-200"
                    />

                    <span className="inline-block text-[9px] font-mono text-emerald-400 uppercase tracking-widest font-bold">
                      {product.category}
                    </span>

                    <h3 className="text-sm font-bold font-sans text-slate-100 group-hover:text-[#f59e0b] transition-colors leading-snug">
                      {product.name}
                    </h3>

                    <p className="text-xs text-slate-400 leading-normal line-clamp-3">
                      {product.description}
                    </p>
                  </div>

                  {/* Price and Cart handler */}
                  <div className="pt-4 border-t border-slate-850 mt-4 flex items-center justify-between">
                    <div>
                      <span className="block text-[8px] font-mono text-slate-500 uppercase">Licensed Pricing</span>
                      <span className="text-base font-extrabold text-white">${product.price.toFixed(2)}</span>
                    </div>

                    <button
                      onClick={() => handleAddToCart(product)}
                      className="px-3.5 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white font-mono text-xs font-bold rounded cursor-pointer transition duration-150 flex items-center gap-1.5"
                    >
                      <ShoppingCart className="w-3.5 h-3.5" />
                      <span>Add Kit</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="py-16 text-center text-slate-65s bg-slate-900/30 border border-slate-800 rounded-xl font-mono text-xs">
              No merchandise items match your filter criteria. Clear searches to reload catalog.
            </div>
          )}
        </div>

        {/* Right Side: Elegant Seamed Checkout Cart Panel (4 cols) */}
        {showCart && cart.length > 0 && (
          <div className="lg:col-span-4 bg-slate-900/80 border border-slate-800 p-5 rounded-2xl shadow-xl flex flex-col justify-between min-h-[500px]">
            <div>
              <div className="flex justify-between items-center pb-2.5 border-b border-slate-800 mb-4">
                <span className="text-xs font-mono font-bold tracking-widest text-[#f59e0b] uppercase">
                  Cart checkout register
                </span>
                <span className="text-[10px] text-slate-450 font-mono font-bold uppercase">
                  {cart.reduce((agg, it) => agg + it.quantity, 0)} Items
                </span>
              </div>

              {/* Items feed */}
              <div className="space-y-4 max-h-[220px] overflow-y-auto pr-1">
                {cart.map(item => (
                  <div key={item.product.id} className="flex justify-between items-start gap-2 border-b border-slate-850 pb-3">
                    <div className="text-left space-y-1">
                      <span className="block text-xs font-bold text-slate-200 line-clamp-1">{item.product.name}</span>
                      <span className="block text-[10px] font-mono text-slate-500">Unit: ${item.product.price.toFixed(2)}</span>
                      
                      {/* Controls */}
                      <div className="flex items-center gap-2 pt-1 font-mono text-xs">
                        <button
                          onClick={() => handleUpdateQuantity(item.product.id, -1)}
                          className="w-5 h-5 bg-slate-950 hover:bg-slate-800 border border-slate-800 rounded flex items-center justify-center cursor-pointer select-none"
                        >
                          -
                        </button>
                        <span className="text-white font-bold">{item.quantity}</span>
                        <button
                          onClick={() => handleUpdateQuantity(item.product.id, 1)}
                          className="w-5 h-5 bg-slate-950 hover:bg-slate-800 border border-slate-800 rounded flex items-center justify-center cursor-pointer select-none"
                        >
                          +
                        </button>
                      </div>
                    </div>

                    <div className="text-right flex flex-col items-end gap-1 font-mono text-xs">
                      <span className="text-white font-bold">${(item.product.price * item.quantity).toFixed(2)}</span>
                      <button
                        onClick={() => handleRemoveFromCart(item.product.id)}
                        className="p-1 hover:text-rose-400 cursor-pointer transition select-none"
                        title="Remove product"
                      >
                        <Trash2 className="w-3.5 h-3.5 text-slate-500" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Coupon vouchers container */}
              <div className="mt-4 pt-3.5 border-t border-slate-800 space-y-2">
                <span className="block text-[9px] font-mono text-slate-450 uppercase pb-0.5">Voucher Coupon code</span>
                <div className="flex gap-1.5 font-mono text-xs">
                  <input
                    type="text"
                    value={couponCode}
                    onChange={(e) => setCouponCode(e.target.value)}
                    placeholder="e.g. fifa26, executive"
                    className="flex-1 bg-slate-950 text-xs border border-slate-850 rounded px-2.5 py-1.5 focus:outline-none"
                    id="coupon-textbox"
                  />
                  <button
                    onClick={applyVoucher}
                    className="px-3 bg-slate-800 hover:bg-slate-700 hover:text-emerald-400 rounded cursor-pointer transition"
                  >
                    Apply
                  </button>
                </div>
                {couponStatus === 'valid' && (
                  <span className="block text-[9px] font-mono text-emerald-400">✓ Promo code valid – 15% discount applied.</span>
                )}
                {couponStatus === 'invalid' && (
                  <span className="block text-[9px] font-mono text-rose-400">⚠️ Promo code invalid. Re-check characters.</span>
                )}
              </div>

              {/* Calculations ledger panel */}
              <div className="border-t border-slate-800 mt-4 pt-3.5 text-xs font-mono space-y-1.5">
                <div className="flex justify-between text-slate-500">
                  <span>Cart Subtotal</span>
                  <span>${cartSubtotal.toFixed(2)}</span>
                </div>
                {discountAmount > 0 && (
                  <div className="flex justify-between text-emerald-400 font-bold">
                    <span>15% Coupon discount</span>
                    <span>-${discountAmount.toFixed(2)}</span>
                  </div>
                )}
                <div className="flex justify-between text-slate-500">
                  <span>Priority Secure Shipping</span>
                  <span>{shippingCharge === 0 ? 'FREE' : `$${shippingCharge.toFixed(2)}`}</span>
                </div>
                <div className="flex justify-between text-slate-100 font-bold text-sm pt-2 border-t border-slate-850">
                  <span className="font-semibold text-emerald-405 text-emerald-400">Checkout Price</span>
                  <span className="text-emerald-400 font-bold">${grandTotal.toFixed(2)}</span>
                </div>
              </div>
            </div>

            {/* Simulated Checkout Button */}
            <div className="pt-4 border-t border-slate-850 mt-4">
              <button
                onClick={handleCheckoutSim}
                disabled={isCheckingOut}
                className="w-full py-3 bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-400 hover:to-emerald-500 text-white font-mono font-bold text-xs uppercase tracking-widest cursor-pointer transition duration-150 flex items-center justify-center gap-1.5"
                id="checkout-trigger-btn"
              >
                <CreditCard className="w-4 h-4 text-white" />
                {isCheckingOut ? 'Initiating simulated checkout...' : 'Checkout fan basket'}
              </button>

              <div className="bg-slate-950 p-2 text-[9px] text-slate-55s font-mono rounded mt-2.5 flex items-start gap-1 leading-normal">
                <AlertCircle className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                <span>Shipping uses official FIFA priority channels with complete regional custom clearances pre-paid.</span>
              </div>
            </div>
          </div>
        )}

      </div>

    </div>
  );
}
