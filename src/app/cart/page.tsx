"use client";

import Image from "next/image";
import Link from "next/link";
import { useCartStore } from "@/lib/store";
import { Minus, Plus, Trash2, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function CartPage() {
    const { items, updateQuantity, removeItem, totalPrice, totalItems } = useCartStore();

    const handleCheckout = async () => {
        try {
            const response = await fetch('/api/checkout', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ items }),
            });
            const data = await response.json();
            if (data.url) {
                window.location.href = data.url;
            } else {
                alert("Failed to initiate checkout");
            }
        } catch (error) {
            console.error("Checkout error", error);
            alert("Error starting checkout process");
        }
    };

    return (
        <div className="container mx-auto px-6 py-12 max-w-5xl">
            <h1 className="text-4xl font-bold tracking-tight mb-10">Your Cart</h1>

            {items.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-20 text-center">
                    <div className="w-24 h-24 bg-card rounded-full flex items-center justify-center mb-6">
                        <ShoppingCart className="w-10 h-10 text-foreground/40" />
                    </div>
                    <h2 className="text-2xl font-semibold mb-2">Your cart is empty</h2>
                    <p className="text-foreground/60 mb-8 max-w-sm">Looks like you haven't added anything to your cart yet.</p>
                    <Link href="/products" className="h-12 px-8 bg-foreground text-background rounded-full font-medium inline-flex items-center justify-center hover:scale-105 transition-transform">
                        Start Shopping
                    </Link>
                </div>
            ) : (
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                    <div className="lg:col-span-2 space-y-6">
                        <AnimatePresence>
                            {items.map((item) => (
                                <motion.div
                                    key={item.id}
                                    initial={{ opacity: 0, height: 0 }}
                                    animate={{ opacity: 1, height: "auto" }}
                                    exit={{ opacity: 0, height: 0 }}
                                    className="flex gap-6 p-4 rounded-2xl glass border border-border"
                                >
                                    <div className="relative w-24 h-24 rounded-xl overflow-hidden flex-shrink-0 bg-white">
                                        <Image src={item.image} alt={item.title} fill className="object-cover" />
                                    </div>

                                    <div className="flex flex-col flex-1 justify-between py-1">
                                        <div className="flex justify-between items-start">
                                            <Link href={`/products/${item.id}`} className="font-semibold text-lg hover:text-primary transition-colors line-clamp-1">
                                                {item.title}
                                            </Link>
                                            <span className="font-bold whitespace-nowrap ml-4">${(item.price * item.quantity).toFixed(2)}</span>
                                        </div>

                                        <div className="flex justify-between items-end">
                                            <div className="flex items-center border border-border rounded-lg p-1 bg-background/50 backdrop-blur-sm">
                                                <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="w-7 h-7 flex items-center justify-center rounded hover:bg-card/80">
                                                    <Minus className="w-3 h-3" />
                                                </button>
                                                <span className="w-8 text-center text-sm font-medium">{item.quantity}</span>
                                                <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="w-7 h-7 flex items-center justify-center rounded hover:bg-card/80">
                                                    <Plus className="w-3 h-3" />
                                                </button>
                                            </div>

                                            <button
                                                onClick={() => removeItem(item.id)}
                                                className="text-red-500 hover:text-red-600 hover:bg-red-500/10 p-2 rounded-md transition-colors"
                                            >
                                                <Trash2 className="w-4 h-4" />
                                            </button>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </AnimatePresence>
                    </div>

                    <div className="lg:col-span-1">
                        <div className="glass rounded-3xl p-8 border border-border sticky top-24">
                            <h3 className="text-xl font-bold mb-6">Order Summary</h3>

                            <div className="space-y-4 mb-6 text-sm">
                                <div className="flex justify-between">
                                    <span className="text-foreground/70">Subtotal ({totalItems()} items)</span>
                                    <span className="font-medium">${totalPrice().toFixed(2)}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-foreground/70">Shipping</span>
                                    <span className="font-medium">Free</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-foreground/70">Tax</span>
                                    <span className="font-medium">Calculated at checkout</span>
                                </div>
                            </div>

                            <div className="h-px bg-border my-6" />

                            <div className="flex justify-between items-center mb-8">
                                <span className="text-lg font-bold">Total</span>
                                <span className="text-2xl font-black">${totalPrice().toFixed(2)}</span>
                            </div>

                            <button
                                onClick={handleCheckout}
                                className="w-full h-14 rounded-full bg-primary text-white font-bold text-lg flex items-center justify-center gap-2 hover:bg-primary/90 transition-colors shadow-xl shadow-primary/20"
                            >
                                Checkout Now
                                <ArrowRight className="w-5 h-5" />
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

import { ShoppingCart } from "lucide-react";
