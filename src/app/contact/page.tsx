export default function ContactPage() {
    return (
        <div className="flex-1 container mx-auto px-6 py-24 min-h-[60vh] flex flex-col items-center justify-center text-center">
            <div className="glass rounded-3xl p-12 max-w-2xl border border-border">
                <h1 className="text-4xl font-bold mb-4">Contact Us</h1>
                <p className="text-foreground/70 text-lg mb-8">
                    We're here to help. Reach out to our support team and we'll get back to you within 24 hours.
                </p>
                <div className="p-6 bg-background/50 rounded-xl max-w-md mx-auto">
                    <p className="font-medium text-lg">support@dashcart.com</p>
                    <p className="text-sm text-foreground/50 mt-1">Available 24/7</p>
                </div>
            </div>
        </div>
    );
}
