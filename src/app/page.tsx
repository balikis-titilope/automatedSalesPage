import Link from 'next/link';

export default function HomePage() {
    return (
        <main className="min-h-screen flex flex-col items-center justify-center p-6 relative overflow-hidden">
            {/* Decorative Orbs */}
            <div className="glow-orb" style={{ top: '-10%', left: '-10%' }}></div>
            <div className="glow-orb" style={{ bottom: '-10%', right: '-10%', opacity: 0.3 }}></div>

            <div className="glass-card animate-fade-in relative z-10 w-full max-w-2xl text-center overflow-hidden">
                {/* Header Visual */}
                <div className="h-2 w-full absolute top-0 left-0" style={{ background: 'var(--accent-gradient)' }}></div>

                <div className="p-16 flex flex-col items-center">
                    <div className="mb-10 flex flex-col items-center">
                        <h1 className="text-gold font-bold text-6xl mb-0 tracking-tighter leading-none">
                            VINTEDGE
                        </h1>
                        <h2 className="text-white font-light text-3xl mt-1 tracking-[0.3em] leading-none opacity-80">
                            DIGITAL
                        </h2>
                    </div>

                    <p className="text-muted text-lg mb-14 max-w-md mx-auto font-light leading-relaxed">
                        Precision-engineered landing pages for industry leaders.
                        Elevate your professional digital presence.
                    </p>

                    <div className="flex flex-col items-center gap-8 w-full max-w-xs">
                        <Link href="/sales/preview" className="btn-primary w-full shadow-lg hover:shadow-gold/20">
                            EXPLORE PREVIEW
                        </Link>
                        <a href="#" className="text-xs font-medium tracking-[0.2em] text-white opacity-40 hover:opacity-100 transition-opacity uppercase cursor-pointer">
                            ADMIN DASHBOARD →
                        </a>
                    </div>
                </div>

                {/* Footer info */}
                <div className="bg-white-5 p-6 border-t">
                    <p className="text-xs uppercase tracking-widest opacity-20">
                        Powered by Automated Landing Page System v1.0
                    </p>
                </div>
            </div>
        </main>
    )
}


