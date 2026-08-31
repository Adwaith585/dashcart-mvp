"use client";

import { use, useState } from "react";
import Image from "next/image";
import { useCartStore } from "@/lib/store";
import { ArrowLeft, Check, Minus, Plus } from "lucide-react";
import { MOCK_PRODUCTS } from "../page";
import Link from "next/link";
import { notFound } from "next/navigation";
import { motion } from "framer-motion";

export default function ProductDetail({ params }: { params: Promise<{ id: string }> }) {
    const resolvedParams = use(params);
    const product = MOCK_PRODUCTS.find(p => p.id === resolvedParams.id);
    const addItem = useCartStore(state => state.addItem);
    const [quantity, setQuantity] = useState(1);
    const [added, setAdded] = useState(false);

    if (!product) {
        notFound();
    }

    const handleAddToCart = () => {
        addItem({ ...product, quantity });
        setAdded(true);
        setTimeout(() => setAdded(false), 2000);
    };

    return (
        <div className="container mx-auto px-6 py-12">
            <Link href="/products" className="inline-flex items-center text-sm font-medium text-foreground/60 hover:text-foreground mb-8 transition-colors">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Products
            </Link>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="relative aspect-square w-full rounded-3xl overflow-hidden glass border border-border"
                >
                    <Image
                        src={product.image}
                        alt={product.title}
                        fill
                        className="object-cover"
                        priority
                    />
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="flex flex-col h-full"
                >
                    <div className="inline-block px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold tracking-wide w-max mb-4">
                        {product.category}
                    </div>
                    <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">{product.title}</h1>
                    <p className="text-3xl font-light text-foreground/80 mb-6">${product.price.toFixed(2)}</p>

                    <div className="prose prose-zinc dark:prose-invert mb-8">
                        <p className="text-lg text-foreground/70 leading-relaxed">{product.description}</p>
                    </div>

                    <div className="h-px w-full bg-border mb-8" />

                    <div className="mt-auto">
                        <div className="flex items-center gap-4 mb-6">
                            <span className="font-medium">Quantity</span>
                            <div className="flex items-center border border-border rounded-lg p-1 glass">
                                <button
                                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                                    className="w-8 h-8 flex items-center justify-center rounded-md hover:bg-card/50 transition-colors"
                                >
                                    <Minus className="w-4 h-4" />
                                </button>
                                <span className="w-8 text-center font-medium">{quantity}</span>
                                <button
                                    onClick={() => setQuantity(quantity + 1)}
                                    className="w-8 h-8 flex items-center justify-center rounded-md hover:bg-card/50 transition-colors"
                                >
                                    <Plus className="w-4 h-4" />
                                </button>
                            </div>
                        </div>

                        <button
                            onClick={handleAddToCart}
                            disabled={added}
                            className={`w-full h-14 rounded-full font-bold text-lg flex items-center justify-center gap-2 transition-all ${added
                                    ? "bg-green-500 text-white"
                                    : "bg-foreground text-background hover:scale-[1.02] shadow-xl"
                                }`}
                        >
                            {added ? (
                                <>
                                    <Check className="w-5 h-5" /> Added to Cart
                                </>
                            ) : (
                                "Add to Cart"
                            )}
                        </button>
                    </div>
                </motion.div>
            </div>
        </div>
    );
}
