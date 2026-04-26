/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { 
  ShoppingCart, 
  Plus, 
  Minus, 
  X, 
  ArrowRight, 
  Trash2, 
  CheckCircle2, 
  CreditCard,
  ChevronLeft
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { PRODUCTS, Product, CartItem } from './constants';

export default function App() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [step, setStep] = useState<'shop' | 'checkout' | 'success'>('shop');

  const cartCount = useMemo(() => cart.reduce((acc, item) => acc + item.quantity, 0), [cart]);
  const cartTotal = useMemo(() => cart.reduce((acc, item) => acc + (item.price * item.quantity), 0), [cart]);

  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const removeFromCart = (id: string) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const updateQuantity = (id: string, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.id === id) {
        const newQty = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }));
  };

  const handleCheckout = () => {
    setIsCartOpen(false);
    setStep('checkout');
  };

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    setStep('success');
    setCart([]);
  };

  return (
    <div className="min-h-screen flex flex-col font-sans bg-gray-50 text-black overflow-x-hidden">
      {/* Navigation */}
      <nav id="main-nav" className="h-20 bg-white border-b-4 border-black flex items-center justify-between px-6 md:px-10 sticky top-0 z-40">
        <button 
          id="logo-button"
          onClick={() => setStep('shop')}
          className="text-4xl font-black tracking-tighter uppercase italic hover:opacity-80 transition-opacity"
        >
          K-STORE
        </button>

        <div className="flex items-center gap-4 md:gap-8">
          <span className="hidden md:inline font-bold tracking-widest text-[10px] uppercase opacity-50">Catalog</span>
          <span className="hidden md:inline font-bold tracking-widest text-[10px] uppercase opacity-50">Support</span>
          <button
            id="cart-button"
            onClick={() => setIsCartOpen(true)}
            className="flex items-center bg-black text-white px-4 py-3 gap-3 hover:bg-blue-600 transition-colors active:scale-95 group relative"
            aria-label="Open Cart"
          >
            <span className="font-bold text-xs uppercase">Cart</span>
            <ShoppingCart className="w-4 h-4" />
            {cartCount > 0 && (
              <span id="cart-count" className="bg-white text-black px-2 font-black text-sm">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </nav>

      <main className="flex-grow max-w-7xl mx-auto px-6 md:px-10 py-12 w-full">
        {step === 'shop' && (
          <section id="product-listing">
            <header className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-6">
              <h1 id="page-title" className="text-6xl md:text-8xl font-black uppercase leading-[0.8] tracking-tighter">
                Latest<br/><span className="text-blue-600 italic">Drops</span>
              </h1>
              <p className="max-w-48 text-[10px] leading-tight font-bold uppercase opacity-60">
                Premium quality testing assets designed for automated shopping cart workflows.
              </p>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {PRODUCTS.map(product => (
                <motion.div
                  key={product.id}
                  layoutId={product.id}
                  id={`product-${product.id}`}
                  className="bg-white border-4 border-black p-6 group hover:translate-x-1 hover:-translate-y-1 transition-transform"
                >
                  <div className="aspect-square relative overflow-hidden bg-gray-100 mb-6 border-b-2 border-black -m-6 mb-4">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute top-4 left-4">
                      <span className="px-3 py-1 bg-black text-white text-[10px] font-black tracking-widest uppercase italic">
                        {product.category}
                      </span>
                    </div>
                  </div>
                  <div className="pt-2">
                    <h3 className="text-2xl font-black uppercase mb-1 tracking-tight">{product.name}</h3>
                    <p className="text-3xl font-black mb-4 italic text-blue-600 font-mono tracking-tighter">
                      ${product.price.toFixed(2)}
                    </p>
                    <p className="text-xs font-bold uppercase opacity-50 mb-6 line-clamp-2">
                      {product.description}
                    </p>
                    <button
                      id={`add-to-cart-${product.id}`}
                      onClick={() => addToCart(product)}
                      className="w-full bg-black text-white py-4 font-black uppercase italic hover:bg-blue-600 transition-colors active:scale-95 flex items-center justify-center gap-2"
                    >
                      <span>Add to Cart</span>
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          </section>
        )}

        {step === 'checkout' && (
          <motion.section 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            id="checkout-section" 
            className="max-w-2xl mx-auto"
          >
            <button
              id="back-to-shop"
              onClick={() => setStep('shop')}
              className="font-black uppercase text-xs italic flex items-center gap-2 hover:text-blue-600 mb-10 transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Cancel & Back</span>
            </button>

            <header className="mb-12 border-b-4 border-black pb-6">
              <h1 id="checkout-title" className="text-5xl font-black uppercase italic tracking-tighter italic">Payment</h1>
              <p className="text-xs font-bold uppercase opacity-50">Secure testing gateway v1.0</p>
            </header>

            <form id="checkout-form" onSubmit={handlePlaceOrder} className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="first-name" className="text-xs font-black uppercase tracking-widest opacity-40">First Name</label>
                  <input
                    required
                    id="first-name"
                    name="firstName"
                    type="text"
                    className="w-full px-4 py-4 bg-white border-2 border-black focus:bg-gray-50 focus:outline-none transition-colors font-bold"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="last-name" className="text-xs font-black uppercase tracking-widest opacity-40">Last Name</label>
                  <input
                    required
                    id="last-name"
                    name="lastName"
                    type="text"
                    className="w-full px-4 py-4 bg-white border-2 border-black focus:bg-gray-50 focus:outline-none transition-colors font-bold"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label htmlFor="email" className="text-xs font-black uppercase tracking-widest opacity-40">Email</label>
                <input
                  required
                  id="email"
                  name="email"
                  type="email"
                  className="w-full px-4 py-4 bg-white border-2 border-black focus:bg-gray-50 focus:outline-none transition-colors font-bold"
                />
              </div>

              <div className="space-y-4 pt-4 border-t-2 border-black">
                <label className="text-xs font-black uppercase tracking-widest opacity-40">Card Details</label>
                <div className="relative">
                  <input
                    required
                    id="card-number"
                    name="cardNumber"
                    type="text"
                    placeholder="0000 0000 0000 0000"
                    className="w-full px-4 py-4 pl-14 bg-white border-2 border-black focus:bg-gray-50 focus:outline-none font-mono font-bold"
                  />
                  <CreditCard className="absolute left-5 top-1/2 -translate-y-1/2 w-6 h-6" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <input
                    required
                    id="card-expiry"
                    name="expiry"
                    type="text"
                    placeholder="MM/YY"
                    className="w-full px-4 py-4 border-2 border-black font-mono font-bold"
                  />
                  <input
                    required
                    id="card-cvv"
                    name="cvv"
                    type="text"
                    placeholder="CVV"
                    className="w-full px-4 py-4 border-2 border-black font-mono font-bold"
                  />
                </div>
              </div>

              <div className="bg-white border-4 border-black p-8 mt-10">
                <div className="flex justify-between items-center mb-6">
                  <span className="font-black uppercase text-xl">Grand Total</span>
                  <span id="order-total" className="text-4xl font-black italic tracking-tighter text-blue-600">${cartTotal.toFixed(2)}</span>
                </div>
                <button
                  id="place-order-button"
                  type="submit"
                  className="w-full bg-blue-600 text-white py-6 font-black text-2xl uppercase italic hover:bg-black transition-colors active:scale-[0.98]"
                >
                  Confirm Order
                </button>
              </div>
            </form>
          </motion.section>
        )}

        {step === 'success' && (
          <motion.section 
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            id="success-section" 
            className="max-w-xl mx-auto text-center py-20 border-8 border-black bg-white"
          >
            <div className="inline-flex items-center justify-center w-24 h-24 bg-blue-600 text-white mb-8">
              <CheckCircle2 className="w-12 h-12" />
            </div>
            <h1 id="success-title" className="text-6xl font-black uppercase italic tracking-tighter mb-4 px-6 leading-none">
              Order<br/>Confirmed
            </h1>
            <p className="font-bold uppercase opacity-40 mb-12 text-xs tracking-widest">
              Transaction ID: TX-KJ89-BK
            </p>
            <div className="px-10">
              <button
                id="continue-shopping"
                onClick={() => setStep('shop')}
                className="w-full py-5 bg-black text-white font-black uppercase italic text-xl hover:bg-blue-600 transition-colors"
              >
                Back to Dashboard
              </button>
            </div>
          </motion.section>
        )}
      </main>

      <footer className="h-14 bg-black text-white flex flex-col md:flex-row items-center px-10 text-[10px] uppercase font-black tracking-widest gap-2 py-4 md:py-0">
        <div className="flex items-center gap-2">
          <span>Katalon Testing Env</span>
          <span className="opacity-30">v2.4.0</span>
        </div>
        <div className="hidden md:inline mx-4 opacity-30">|</div>
        <span>Scriptless Testing Enabled</span>
        <div className="md:ml-auto opacity-50">©2024 Testing Sandbox</div>
      </footer>

      {/* Cart Drawer */}
      <AnimatePresence>
        {isCartOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              id="cart-overlay"
              onClick={() => setIsCartOpen(false)}
              className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50"
            />
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 300 }}
              id="cart-drawer"
              className="fixed right-0 top-0 bottom-0 w-full max-w-md bg-white z-50 border-l-8 border-black flex flex-col shadow-[0_0_100px_rgba(0,0,0,0.5)]"
            >
              <header className="p-8 border-b-4 border-black flex items-center justify-between">
                <h2 className="text-3xl font-black uppercase italic tracking-tighter">Your Order</h2>
                <button
                  id="close-cart"
                  onClick={() => setIsCartOpen(false)}
                  className="p-3 bg-black text-white hover:bg-blue-600 transition-colors active:scale-95"
                >
                  <X className="w-6 h-6" />
                </button>
              </header>

              <div id="cart-items" className="flex-grow overflow-y-auto p-8 space-y-8">
                {cart.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-center">
                    <ShoppingCart className="w-16 h-16 mb-6 opacity-10" />
                    <p className="font-black uppercase text-xl italic opacity-30">Empty Cart</p>
                  </div>
                ) : (
                  cart.map(item => (
                    <div key={item.id} id={`cart-item-${item.id}`} className="flex gap-6 group relative">
                      <div className="w-24 h-24 bg-gray-100 border-2 border-black grayscale group-hover:grayscale-0 transition-all">
                        <img src={item.image} alt={item.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                      </div>
                      <div className="flex-grow">
                        <div className="flex justify-between items-start mb-1">
                          <h4 className="font-black uppercase text-sm tracking-tight">{item.name}</h4>
                          <button 
                            id={`remove-item-${item.id}`}
                            onClick={() => removeFromCart(item.id)}
                            className="bg-black text-white p-1 hover:bg-red-600 transition-colors"
                          >
                            <Trash2 className="w-3 h-3" />
                          </button>
                        </div>
                        <div className="text-lg font-black text-blue-600 italic font-mono mb-4">${item.price.toFixed(2)}</div>
                        <div className="flex items-center">
                          <div className="flex items-center border-2 border-black bg-white">
                            <button 
                              id={`decrease-qty-${item.id}`}
                              onClick={() => updateQuantity(item.id, -1)}
                              className="px-3 py-1 hover:bg-gray-100 transition-colors"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span id={`qty-value-${item.id}`} className="px-4 py-1 font-black border-x-2 border-black text-sm">{item.quantity}</span>
                            <button 
                              id={`increase-qty-${item.id}`}
                              onClick={() => updateQuantity(item.id, 1)}
                              className="px-3 py-1 hover:bg-gray-100 transition-colors"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>

              {cart.length > 0 && (
                <footer className="p-8 border-t-4 border-black bg-white">
                  <div className="space-y-2 mb-8">
                    <div className="flex justify-between items-center text-[10px] font-black uppercase opacity-40 tracking-widest">
                      <span>Subtotal</span>
                      <span>${cartTotal.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between items-center text-[10px] font-black uppercase opacity-40 tracking-widest">
                      <span>Shipping</span>
                      <span>$0.00</span>
                    </div>
                    <div className="flex justify-between items-center pt-4">
                      <span className="font-black uppercase italic text-lg opacity-40">Total</span>
                      <span id="cart-total" className="text-4xl font-black italic tracking-tighter text-blue-600">${cartTotal.toFixed(2)}</span>
                    </div>
                  </div>
                  <button
                    id="checkout-button"
                    onClick={handleCheckout}
                    className="w-full flex items-center justify-center gap-4 bg-blue-600 text-white py-6 font-black text-xl uppercase italic hover:bg-black transition-all active:scale-[0.98]"
                  >
                    <span>Check Out</span>
                    <ArrowRight className="w-6 h-6" />
                  </button>
                </footer>
              )}
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
