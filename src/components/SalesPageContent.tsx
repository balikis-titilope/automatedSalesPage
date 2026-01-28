"use client";

import { LucideMessageSquare, LucideUserPlus, LucideStar, LucideGlobe, LucidePhone, LucideMessageCircle } from 'lucide-react';
import { generateVCF } from '@/lib/vcf';
import { trackTap } from '@/lib/analytics';

interface Salesperson {
    name: string;
    email: string;
    tier: string;
    phone?: string;
    chatbaseId?: string | null;
}

interface Props {
    salesperson: Salesperson;
    isPreview?: boolean;
}

export default function SalesPageContent({ salesperson, isPreview = false }: Props) {
    const isElite = salesperson.tier === 'Elite';
    const vcfData = generateVCF(salesperson.name, salesperson.email, salesperson.phone, salesperson.tier);

    const handleTap = (type: string) => {
        trackTap(salesperson.name, type);
    };

    return (
        <main className="min-h-screen flex justify-center bg-black text-white font-sans overflow-x-hidden">
            {isPreview && (
                <div className="fixed top-6 left-1/2 -translate-x-1/2 z-[100]">
                    <div className="bg-gold-primary/10 border border-gold-primary/30 text-gold-primary px-4 py-1.5 rounded-full text-[10px] uppercase tracking-[0.2em] font-bold backdrop-blur-md">
                        Preview Mode
                    </div>
                </div>
            )}

            {/* Content Container - STRICT 360px centered layout */}
            <div className="w-[360px] min-h-screen bg-[#0a0a0a] flex flex-col items-center text-center p-8 py-12 shadow-[0_0_100px_rgba(0,0,0,1)] relative animate-fadeIn">

                {/* 1. Header & Logo */}
                <header className="flex flex-col items-center mb-10 pt-4" onClick={() => handleTap('Logo Home')}>
                    <div className="flex flex-col items-center group cursor-pointer">
                        <span className="text-white text-[12px] font-black tracking-[0.5em] uppercase">Vintedge</span>
                        <span className="text-gold-primary text-[10px] font-medium tracking-[0.6em] uppercase -mt-1 opacity-80">Digital</span>
                    </div>
                </header>

                {/* 2. Profile Image Section */}
                <div className="relative mb-8 group flex justify-center w-full">
                    <div className="absolute inset-0 bg-gold-primary/10 rounded-full blur-3xl pointer-events-none"></div>
                    <div className="w-52 h-52 rounded-full border-2 border-gold-primary/40 p-1.5 relative overflow-hidden bg-black shadow-2xl">
                        <div className="w-full h-full rounded-full overflow-hidden relative border border-white/5">
                            <img
                                src={`https://i.pravatar.cc/400?u=${encodeURIComponent(salesperson.email)}`}
                                alt={salesperson.name}
                                className="w-full h-full object-cover transition-transform duration-700 hover:scale-110"
                            />
                        </div>
                    </div>
                </div>

                {/* 3. Name & Identity */}
                <div className="text-center mb-10 flex flex-col items-center w-full">
                    <h1 className="text-white text-3xl font-black uppercase tracking-[2px] mb-3 leading-tight">
                        {salesperson.name}
                    </h1>
                    <div className="inline-block px-4 py-1 rounded-full border border-white/5 bg-white/5 backdrop-blur-sm">
                        <p className="text-white/40 text-[10px] font-bold tracking-[0.2em] uppercase">
                            {salesperson.tier === 'Elite' ? 'Senior Real Estate Advisor' : salesperson.tier === 'Pro' ? 'Real Estate Professional' : 'Sales Representative'}
                        </p>
                    </div>
                </div>

                {/* 4. Main Action Buttons Section - FULL WIDTH of container with margins */}
                <div className="w-full flex flex-col gap-4 mb-8">
                    <div className="flex gap-4 w-full">
                        <button
                            onClick={() => handleTap('Phone Call')}
                            className="btn-metallic-gold flex-1 py-4 text-xs font-bold"
                        >
                            <LucidePhone size={16} className="mr-2" />
                            CALL
                        </button>
                        <button
                            onClick={() => handleTap('Text Message')}
                            className="btn-metallic-gold flex-1 py-4 text-xs font-bold"
                        >
                            <LucideMessageCircle size={16} className="mr-2" />
                            TEXT
                        </button>
                    </div>

                    <a
                        href={vcfData}
                        download={`${salesperson.name}.vcf`}
                        onClick={() => handleTap('Save Contact')}
                        className="btn-metallic-gold py-4 text-xs font-bold flex items-center justify-center gap-2"
                    >
                        <LucideUserPlus size={16} />
                        SAVE CONTACT
                    </a>
                </div>

                {/* 5. Contact & Social Tiles */}
                <div className="grid grid-cols-2 gap-4 w-full mb-10">
                    <button
                        onClick={() => handleTap('Reviews')}
                        className="glass-premium rounded-2xl p-4 flex flex-col items-center gap-2 hover:border-gold-primary/40 transition-all group"
                    >
                        <LucideStar size={18} className="text-gold-primary group-hover:scale-110 transition-transform" />
                        <span className="text-white/60 text-[9px] font-bold tracking-widest uppercase">Reviews</span>
                    </button>
                    <button
                        onClick={() => handleTap('Website')}
                        className="glass-premium rounded-2xl p-4 flex flex-col items-center gap-2 hover:border-gold-primary/40 transition-all group"
                    >
                        <LucideGlobe size={18} className="text-gold-primary group-hover:scale-110 transition-transform" />
                        <span className="text-white/60 text-[9px] font-bold tracking-widest uppercase">Website</span>
                    </button>
                </div>

                {/* 6. Lead Capture Section */}
                <div className="w-full glass-premium rounded-3xl p-6 mb-10 flex flex-col items-center">
                    <h3 className="text-white text-[11px] font-bold tracking-widest uppercase mb-6">Get in Touch</h3>
                    <form onSubmit={(e) => { e.preventDefault(); handleTap('Lead Form Submit'); }} className="w-full space-y-4">
                        <div className="w-full flex flex-col items-center">
                            <input
                                type="text"
                                placeholder="Full Name"
                                required
                                className="w-full bg-white/5 border border-white/5 rounded-2xl px-5 py-4 text-sm focus:border-gold-primary/40 focus:bg-white/10 transition-all outline-none text-white text-center placeholder:text-white/10"
                            />
                        </div>
                        <div className="w-full flex flex-col items-center">
                            <input
                                type="email"
                                placeholder="Email Address"
                                required
                                className="w-full bg-white/5 border border-white/5 rounded-2xl px-5 py-4 text-sm focus:border-gold-primary/40 focus:bg-white/10 transition-all outline-none text-white text-center placeholder:text-white/10"
                            />
                        </div>
                        <button type="submit" className="btn-metallic-gold w-full py-4 font-bold text-xs shadow-none mt-2">
                            SUBMIT DEAL
                        </button>
                    </form>
                </div>

                {/* 7. AI Agent Link */}
                {isElite && (
                    <div className="mb-10 w-full flex justify-center">
                        <button
                            onClick={() => handleTap('AI Chat Open')}
                            className="flex items-center gap-4 text-white/30 hover:text-gold-primary transition-all duration-300 group"
                        >
                            <div className="w-1.5 h-1.5 rounded-full bg-gold-primary animate-pulse group-hover:scale-150 transition-transform"></div>
                            <span className="text-[10px] font-bold uppercase tracking-[0.3em]">Connect With AI AI</span>
                        </button>
                    </div>
                )}

                {/* 8. Footer */}
                <footer className="mt-auto py-4 flex flex-col items-center gap-2 opacity-10">
                    <p className="text-[8px] uppercase tracking-[0.8em] font-black">Vintedge Digital</p>
                </footer>
            </div>
        </main>
    );
}
