"use client";

import { useEffect } from "react";
import Link from "next/link";
import { CheckCircle } from "lucide-react";
import { useCartStore } from "@/lib/store";
import { motion } from "framer-motion";

export default function SuccessPage() {
    const clearCart = useCartStore(state => state.clearCart);

    useEffect(() => {
        // Clear the cart when landing on the success page
        clearCart();
    }, [clearCart]);

    return (
        <div className="flex-1 flex items-center justify-center container mx-auto px-6 py-24">
            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="glass rounded-3xl p-12 max-w-lg w-full text-center border border-border shadow-2xl"
            >
                <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", delay: 0.2 }}
                    className="w-24 h-24 bg-green-500/10 text-green-500 rounded-full flex items-center justify-center mx-auto mb-8"
                >
                    <CheckCircle className="w-12 h-12" />
                </motion.div>

                <h1 className="text-4xl font-bold mb-4">Payment Successful!</h1>
                <p className="text-foreground/70 mb-10 text-lg">
                    Thank you for your purchase. We've received your order and will email you the details shortly.
                </p>

                <Link
                    href="/products"
                    className="inline-flex h-14 items-center justify-center rounded-full bg-primary px-10 text-lg font-medium text-white transition-all hover:bg-primary/90 hover:scale-[1.02] active:scale-95"
                >
                    Continue Shopping
                </Link>
            </motion.div>
        </div>
    );
}
