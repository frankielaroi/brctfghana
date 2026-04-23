'use client';

import Link from 'next/link';

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  description?: string;
}

export function PageHeader({ title, subtitle, description }: PageHeaderProps) {
  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-[#001a05] to-black pt-32 pb-16 px-4">
      <div className="max-w-4xl mx-auto text-center">
        <div className="mb-4 inline-block px-4 py-2 border border-[#1a3d1e] bg-[#070f08] rounded">
          <span className="text-[#00ff41] font-mono text-sm tracking-widest">&gt; HACK-CODE 2026</span>
        </div>
        <h1 className="text-5xl md:text-7xl font-black font-['Orbitron'] text-white mb-4 tracking-tight">
          {title}
        </h1>
        {subtitle && (
          <p className="text-2xl font-['Orbitron'] text-[#6a9970] mb-6 tracking-wide">
            {subtitle}
          </p>
        )}
        {description && (
          <p className="text-lg text-[#d4f0d8] max-w-2xl mx-auto leading-relaxed font-['Rajdhani']">
            {description}
          </p>
        )}
      </div>
    </div>
  );
}

export function PageLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-black text-[#d4f0d8]">
      <div className="max-w-6xl mx-auto px-4 py-12">
        {children}
      </div>
    </div>
  );
}
