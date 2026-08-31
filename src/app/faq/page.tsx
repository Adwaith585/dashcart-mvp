export default function FAQPage() {
    return (
        <div className="flex-1 container mx-auto px-6 py-24 min-h-[60vh] flex flex-col items-center justify-center text-center">
            <div className="glass rounded-3xl p-12 max-w-2xl border border-border w-full">
                <h1 className="text-4xl font-bold mb-4">FAQ</h1>
                <p className="text-foreground/70 text-lg mb-10">
                    Frequently Asked Questions
                </p>

                <div className="space-y-6 text-left">
                    <div className="p-6 bg-background/50 rounded-xl">
                        <h3 className="font-semibold text-lg mb-2">How fast is shipping?</h3>
                        <p className="text-foreground/70">We offer next-day delivery on all premium orders. Standard shipping takes 3-5 business days.</p>
                    </div>
                    <div className="p-6 bg-background/50 rounded-xl">
                        <h3 className="font-semibold text-lg mb-2">Do you ship internationally?</h3>
                        <p className="text-foreground/70">Yes, we ship globally! International rates are calculated at checkout.</p>
                    </div>
                </div>
            </div>
        </div>
    );
}
