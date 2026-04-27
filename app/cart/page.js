"use client";
import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Trash2, Plus, Minus, ShoppingBag, ArrowRight } from "lucide-react";

const initialCart = [
  {
    id: 1,
    name: "ICEMANZ Cooler or Freezer",
    specs: "Quick Ship | Right Hinge",
    price: 1250.0,
    quantity: 1,
    image: "/images/product-1.png",
  },
];

export default function CartPage() {
  const [cart, setCart] = useState(initialCart);

  const updateQty = (id, delta) => {
    setCart((items) =>
      items.map((item) =>
        item.id === id
          ? { ...item, quantity: Math.max(1, item.quantity + delta) }
          : item,
      ),
    );
  };

  const removeItem = (id) => {
    setCart((items) => items.filter((item) => item.id !== id));
  };

  const subtotal = cart.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0,
  );
  const shipping = 420.0;

  return (
    <div className="min-h-screen bg-[#020617] text-white py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center gap-4 mb-12">
          <ShoppingBag className="text-blue" size={32} />
          <h1 className="text-4xl font-bold italic tracking-tighter">
            Your Shopping Cart
          </h1>
        </div>

        {cart.length > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* ── LEFT: ITEM LIST ── */}
            <div className="lg:col-span-8 space-y-4">
              <AnimatePresence>
                {cart.map((item) => (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="bg-[#0b1021]/60 backdrop-blur-xl border border-white/10 rounded-3xl p-6 flex flex-col sm:flex-row items-center gap-6 shadow-xl"
                  >
                    <div className="w-32 h-32 bg-white/5 rounded-2xl border border-white/5 overflow-hidden flex-shrink-0">
                      {/* <Image src={item.image} alt={item.name} width={128} height={128} className="object-cover" /> */}
                    </div>

                    <div className="flex-grow text-center sm:text-left">
                      <h3 className="text-lg font-bold text-blue uppercase tracking-wide">
                        {item.name}
                      </h3>
                      <p className="text-slate-500 text-sm mt-1">
                        {item.specs}
                      </p>
                      <p className="text-xl font-black mt-3 text-white">
                        ${item.price.toFixed(2)}
                      </p>
                    </div>

                    <div className="flex items-center gap-4 bg-white/5 border border-white/10 rounded-xl p-2">
                      <button
                        onClick={() => updateQty(item.id, -1)}
                        className="p-2 hover:text-blue transition-colors"
                      >
                        <Minus size={16} />
                      </button>
                      <span className="w-8 text-center font-bold">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateQty(item.id, 1)}
                        className="p-2 hover:text-blue transition-colors"
                      >
                        <Plus size={16} />
                      </button>
                    </div>

                    <button
                      onClick={() => removeItem(item.id)}
                      className="p-3 text-slate-500 hover:text-red-400 hover:bg-red-400/10 rounded-xl transition-all"
                    >
                      <Trash2 size={20} />
                    </button>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

            {/* ── RIGHT: SUMMARY ── */}
            <div className="lg:col-span-4">
              <div className="bg-gradient-to-b from-blue/10 to-transparent border border-blue/20 rounded-[2.5rem] p-8 sticky top-24 backdrop-blur-3xl shadow-2xl">
                <h2 className="text-2xl font-bold mb-8 italic">
                  Order Summary
                </h2>

                <div className="space-y-4 text-slate-300">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span className="text-white font-bold">
                      ${subtotal.toFixed(2)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Shipping (Fixed)</span>
                    <span className="text-white font-bold">
                      ${shipping.toFixed(2)}
                    </span>
                  </div>
                  <div className="pt-6 border-t border-white/10 flex justify-between items-end">
                    <span className="text-lg">Total Amount</span>
                    <div className="text-right">
                      <p className="text-3xl font-black text-blue drop-shadow-[0_0_10px_rgba(59,130,246,0.5)]">
                        ${(subtotal + shipping).toFixed(2)}
                      </p>
                    </div>
                  </div>
                </div>

                <Link href="/checkout">
                  <motion.button
                    whileHover={{
                      scale: 1.02,
                      boxShadow: "0 0 25px rgba(37,99,235,0.4)",
                    }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full mt-10 py-5 bg-blue text-white font-black rounded-2xl flex items-center justify-center gap-3 transition-all uppercase tracking-widest shadow-lg"
                  >
                    Proceed to Checkout
                    <ArrowRight size={20} />
                  </motion.button>
                </Link>

                <p className="text-[10px] text-center mt-6 text-slate-500 uppercase tracking-widest">
                  Taxes calculated at next step
                </p>
              </div>
            </div>
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-32 border-2 border-dashed border-white/5 rounded-[3rem]"
          >
            <ShoppingBag size={64} className="mx-auto text-slate-700 mb-6" />
            <h2 className="text-2xl font-bold text-slate-400 mb-8">
              Your cart is feeling a bit light...
            </h2>
            <Link
              href="/products"
              className="px-10 py-4 bg-blue/10 border border-blue/40 text-blue font-bold rounded-xl hover:bg-blue hover:text-white transition-all"
            >
              CONTINUE SHOPPING
            </Link>
          </motion.div>
        )}
      </div>
    </div>
  );
}
