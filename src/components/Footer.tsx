import Link from "next/link";

export function Footer() {
    return (
        <footer className="border-t border-border mt-auto py-12 bg-card">
            <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-8">
                <div>
                    <Link href="/" className="flex items-center space-x-2 mb-4">
                        <span className="font-bold text-xl tracking-tight">Dash</span>
                        <span className="font-light text-xl tracking-tighter text-primary">Cart</span>
                    </Link>
                    <p className="text-sm text-foreground/60 max-w-xs">
                        Curated premium products. Bringing modern web experiences to eCommerce.
                    </p>
                </div>

                <div>
                    <h3 className="font-semibold mb-4">Shop</h3>
                    <ul className="space-y-2 text-sm text-foreground/60">
                        <li><Link href="/products" className="hover:text-primary transition-colors">All Products</Link></li>
                        <li><Link href="/categories/new" className="hover:text-primary transition-colors">New Arrivals</Link></li>
                        <li><Link href="/categories/sale" className="hover:text-primary transition-colors">Sale</Link></li>
                    </ul>
                </div>

                <div>
                    <h3 className="font-semibold mb-4">Support</h3>
                    <ul className="space-y-2 text-sm text-foreground/60">
                        <li><Link href="/contact" className="hover:text-primary transition-colors">Contact Us</Link></li>
                        <li><Link href="/faq" className="hover:text-primary transition-colors">FAQ</Link></li>
                        <li><Link href="/returns" className="hover:text-primary transition-colors">Returns</Link></li>
                    </ul>
                </div>

                <div>
                    <h3 className="font-semibold mb-4">Subscribe</h3>
                    <p className="text-sm text-foreground/60 mb-2">Get the latest updates and offers.</p>
                    <div className="flex gap-2">
                        <input type="email" placeholder="Enter your email" className="h-9 px-3 rounded-md bg-background border border-input text-sm flex-1" />
                        <button className="h-9 rounded-md bg-foreground text-background px-4 text-sm font-medium">Subscribe</button>
                    </div>
                </div>
            </div>
            <div className="mt-12 pt-8 border-t border-border/50 text-center text-sm text-foreground/50">
                &copy; {new Date().getFullYear()} DashCart MVP. All rights reserved.
            </div>
        </footer>
    );
}
