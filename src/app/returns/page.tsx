export default function ReturnsPage() {
    return (
        <div className="flex-1 container mx-auto px-6 py-24 min-h-[60vh] flex flex-col items-center justify-center text-center">
            <div className="glass rounded-3xl p-12 max-w-2xl border border-border">
                <h1 className="text-4xl font-bold mb-4">Returns Policy</h1>
                <p className="text-foreground/70 text-lg">
                    We offer a strict 30-day return policy on all unworn/unused items.
                    To initiate a return, process it through your Account portal or reach out to support.
                </p>
            </div>
        </div>
    );
}
