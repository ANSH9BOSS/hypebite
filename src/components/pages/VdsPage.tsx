import { ArrowRight, Cpu, HardDrive, Shield } from 'lucide-react';
import { Footer } from '../Footer';
import { Header } from '../Header';

interface PageProps {
  currentPath: string;
  onNavigate: (path: string) => void;
}

export function VdsPage({ currentPath, onNavigate }: PageProps) {
  return (
    <div className="min-h-screen bg-[var(--bg-main)] text-[var(--text-primary)]">
      <Header currentPath={currentPath} onNavigate={onNavigate} onOpenActionModal={() => onNavigate('/minecraft/budget')} />
      <main className="mx-auto max-w-5xl px-5 pb-20 pt-28 space-y-10">
        <header className="max-w-3xl space-y-3">
          <h1 className="font-[family-name:var(--font-display)] text-4xl font-bold tracking-tight sm:text-5xl">
            VDS Hosting India — Virtual Dedicated Servers
          </h1>
          <p className="text-base text-zinc-400">
            Dedicated CPU threads, NVMe storage, and isolated memory engineered for heavy game networks, databases, and demanding production workloads across Delhi, Mumbai, and Noida.
          </p>
        </header>
        <section className="grid gap-4 sm:grid-cols-3 text-sm">
          {[
            { icon: Cpu, title: 'Dedicated CPU', text: 'Consistent single-thread and multi-core performance without noisy-neighbor throttling.' },
            { icon: HardDrive, title: 'NVMe Storage', text: 'Fast disk throughput for worlds, backups, and high-IOPS databases.' },
            { icon: Shield, title: 'DDoS Protected', text: 'Always-on mitigation tuned for game and web workloads.' },
          ].map((f) => (
            <div key={f.title} className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 space-y-2">
              <f.icon className="size-5 text-zinc-200" />
              <h2 className="font-semibold">{f.title}</h2>
              <p className="text-xs text-zinc-400">{f.text}</p>
            </div>
          ))}
        </section>
        <div className="flex flex-wrap gap-3">
          <a href="/contact" onClick={(e) => { e.preventDefault(); onNavigate('/contact'); }} className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-black">
            Request Custom VDS Quote <ArrowRight className="size-4" />
          </a>
          <a href="/vps" onClick={(e) => { e.preventDefault(); onNavigate('/vps'); }} className="inline-flex items-center gap-2 rounded-xl border border-white/15 px-5 py-3 text-sm font-medium text-white hover:bg-white/[0.06]">
            Compare VPS Plans
          </a>
        </div>
      </main>
      <Footer reducedMotion={false} onSelectService={(id) => onNavigate(id === 'discord-bots' ? '/discord-bots' : id === 'vps' ? '/vps' : '/minecraft-hosting')} onContactSupport={() => onNavigate('/contact')} onNavigate={onNavigate} />
    </div>
  );
}
