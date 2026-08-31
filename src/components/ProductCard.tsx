"use client";

import Image from "next/image";
import Link from "next/link";
import { Plus } from "lucide-react";
import { useCartStore } from "@/lib/store";
import { motion } from "framer-motion";

interface ProductProps {
    id: string;
    title: string;
    price: number;
    image: string;
    category: string;
}

export function ProductCard({ id, title, price, image, category }: ProductProps) {
    const addItem = useCartStore((state) => state.addItem);

    const handleAddToCart = (e: React.MouseEvent) => {
        e.preventDefault(); // Prevent link navigation
        addItem({ id, title, price, image, quantity: 1 });
    };

    return (
        <Link href={`/products/${id}`}>
            <motion.div
                whileHover={{ y: -5 }}
                className="group relative flex flex-col bg-card rounded-2xl overflow-hidden glass hover:shadow-xl transition-all duration-300 h-full border border-border"
            >
                <div className="relative aspect-square w-full bg-zinc-100 overflow-hidden">
                    <Image
                        src={image}
                        alt={title}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                </div>

                <div className="p-5 flex flex-col flex-1">
                    <p className="text-sm text-primary font-medium mb-1 drop-shadow-sm">{category}</p>
                    <h3 className="font-semibold text-lg leading-tight mb-2 flex-1">{title}</h3>

                    <div className="flex items-center justify-between mt-auto pt-4 border-t border-border/50">
                        <span className="font-bold text-xl">${price.toFixed(2)}</span>
                        <button
                            onClick={handleAddToCart}
                            className="p-2 rounded-full bg-primary/10 text-primary hover:bg-primary hover:text-white transition-colors"
                            aria-label="Add to cart"
                        >
                            <Plus className="w-5 h-5" />
                        </button>
                    </div>
                </div>
            </motion.div>
        </Link>
    );
}
