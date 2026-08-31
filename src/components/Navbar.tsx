import Link from "next/link";
import { ShoppingCart, User, Menu } from "lucide-react";
import { SignInButton, UserButton } from "@clerk/nextjs";
import { auth } from "@clerk/nextjs/server";

export async function Navbar() {
    const { userId } = await auth();

    return (
        <header className="sticky top-0 z-50 w-full border-b border-border/50 bg-background/80 backdrop-blur-md supports-[backdrop-filter]:bg-background/60">
            <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-6">
                <div className="flex items-center gap-6 md:gap-8">
                    <Link href="/" className="flex items-center space-x-2">
                        <span className="font-bold text-xl tracking-tight">Dash</span>
                        <span className="font-light text-xl tracking-tighter text-primary">Cart</span>
                    </Link>
                    <nav className="hidden md:flex gap-6 text-sm font-medium">
                        <Link href="/" className="transition-colors hover:text-foreground/80 text-foreground/60">
                            Home
                        </Link>
                        <Link href="/products" className="transition-colors hover:text-foreground/80 text-foreground/60">
                            Products
                        </Link>
                    </nav>
                </div>

                <div className="flex flex-1 items-center justify-end space-x-4">

                    {/* Clerk Auth Integration */}
                    {!userId ? (
                        <SignInButton mode="modal">
                            <button className="inline-flex h-9 items-center justify-center rounded-md px-3 text-sm font-medium transition-colors hover:bg-zinc-100 dark:hover:bg-zinc-800">
                                <User className="h-5 w-5 mr-2" />
                                Sign In
                            </button>
                        </SignInButton>
                    ) : (
                        <div className="px-3">
                            <UserButton
                                appearance={{
                                    elements: {
                                        userButtonAvatarBox: "w-8 h-8",
                                    }
                                }}
                            />
                        </div>
                    )}

                    <Link href="/cart" className="relative inline-flex h-9 items-center justify-center rounded-md px-3 text-sm font-medium transition-colors hover:bg-zinc-100 dark:hover:bg-zinc-800">
                        <ShoppingCart className="h-5 w-5" />
                        <span className="absolute top-2 right-2 h-2 w-2 rounded-full bg-primary" />
                        <span className="sr-only">Cart</span>
                    </Link>

                    <button className="md:hidden inline-flex h-9 items-center justify-center rounded-md px-3 hover:bg-zinc-100 dark:hover:bg-zinc-800">
                        <Menu className="h-5 w-5" />
                    </button>
                </div>
            </div>
        </header>
    );
}
