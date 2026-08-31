"use client";

import { useState } from "react";
import { ProductCard } from "@/components/ProductCard";
import { Filter } from "lucide-react";

// Mock Data
export const MOCK_PRODUCTS = [
    {
        id: "prod_1",
        title: "Minimalist Mechanical Keyboard",
        price: 149.99,
        image: "https://images.unsplash.com/photo-1595225476474-87563907a212?auto=format&fit=crop&q=80&w=800",
        category: "Electronics",
        description: "Premium mechanical keyboard with tactile switches and a sleek aluminum chassis."
    },
    {
        id: "prod_2",
        title: "Noise Cancelling Headphones",
        price: 299.00,
        image: "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?auto=format&fit=crop&q=80&w=800",
        category: "Audio",
        description: "Immersive sound with industry-leading active noise cancellation."
    },
    {
        id: "prod_3",
        title: "Leather Desk Mat",
        price: 45.00,
        image: "https://images.unsplash.com/photo-1650394923482-a0d03ffb2512?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        category: "Workspace",
        description: "Elegant vegan leather desk mat for a smooth and sophisticated workspace."
    },
    {
        id: "prod_4",
        title: "Smart Desk Lamp",
        price: 89.99,
        image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&q=80&w=800",
        category: "Lighting",
        description: "Adjustable color temperature and brightness via app."
    }
];

export default function ProductsPage() {
    const [activeCategory, setActiveCategory] = useState<string>("All");

    const categories = ["All", ...Array.from(new Set(MOCK_PRODUCTS.map(p => p.category)))];

    const filteredProducts = activeCategory === "All"
        ? MOCK_PRODUCTS
        : MOCK_PRODUCTS.filter(p => p.category === activeCategory);

    return (
        <div className="container mx-auto px-6 py-12">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-6">
                <div>
                    <h1 className="text-4xl font-bold tracking-tight mb-2">Our Collection</h1>
                    <p className="text-foreground/60">Discover the perfect addition to your setup.</p>
                </div>

                <div className="flex items-center gap-2 overflow-x-auto pb-2 w-full md:w-auto">
                    <Filter className="w-4 h-4 mr-2 text-foreground/50" />
                    {categories.map(category => (
                        <button
                            key={category}
                            onClick={() => setActiveCategory(category)}
                            className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all ${activeCategory === category
                                ? "bg-foreground text-background"
                                : "bg-card border border-border hover:bg-border text-foreground"
                                }`}
                        >
                            {category}
                        </button>
                    ))}
                </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                {filteredProducts.map((product) => (
                    <ProductCard key={product.id} {...product} />
                ))}
            </div>
        </div>
    );
}
