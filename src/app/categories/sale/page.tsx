export default function SalePage() {
    return (
        <div className="flex-1 container mx-auto px-6 py-24 min-h-[60vh] flex flex-col items-center justify-center text-center">
            <div className="glass rounded-3xl p-12 max-w-2xl border border-border">
                <h1 className="text-4xl font-bold mb-4">Seasonal Sale</h1>
                <p className="text-foreground/70 text-lg">
                    No active sales at the moment. Sign up for our newsletter to get notified when our next massive discount event goes live!
                </p>
            </div>
        </div>
    );
}
