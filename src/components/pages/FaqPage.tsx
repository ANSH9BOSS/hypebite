import { pushEvent } from '../../lib/analytics';
import { Footer } from '../Footer';
import { Header } from '../Header';

interface PageProps {
  currentPath: string;
  onNavigate: (path: string) => void;
}

const FAQS = [
  { q: 'Where are Hypebite servers located?', a: 'Hypebite deploys across Delhi, Mumbai, and Noida in India for low latency on Indian ISPs (Jio, Airtel, BSNL, ACT).' },
  { q: 'How much does Minecraft server hosting cost in India?', a: 'Budget plans start at ₹35/GB/mo (2 GB ₹70/mo), Standard at ₹60/GB/mo, Premium at ₹70/GB/mo, and Hourly Testing Lab from ₹1/GB/hr.' },
  { q: 'Do you support Java, Bedrock crossplay, Fabric, and Forge?', a: 'Yes. Paper, Spigot, Purpur, Fabric, Forge, and GeyserMC + Floodgate Java/Bedrock crossplay are all supported.' },
  { q: 'How much does Discord bot hosting cost?', a: 'Starter plans begin at ₹30/month (₹7.50/week) for always-online 24/7 Python and Node.js bots with zero sleep mode.' },
  { q: 'Do plans include DDoS protection?', a: 'Yes. Always-on network-level DDoS protection is included across Minecraft, game servers, Discord bots, and VPS infrastructure.' },
  { q: 'Can I upgrade my hosting plan later without losing files?', a: 'Yes. You can upgrade RAM, CPU, or storage seamlessly without wiping your worlds or bot files.' },
];

export function FaqPage({ currentPath, onNavigate }: PageProps) {
  return (
    <div className="min-h-screen bg-[var(--bg-main)] text-[var(--text-primary)]">
      <Header currentPath={currentPath} onNavigate={onNavigate} onOpenActionModal={() => onNavigate('/minecraft/budget')} />
      <main className="mx-auto max-w-4xl px-5 pb-20 pt-28 space-y-8">
        <header className="space-y-2">
          <h1 className="font-[family-name:var(--font-display)] text-4xl font-bold tracking-tight">Frequently Asked Questions</h1>
          <p className="text-sm text-zinc-400">Answers about Minecraft hosting, INR billing, Discord bots, VPS, ping, and support.</p>
        </header>
        <div className="space-y-3">
          {FAQS.map((item, idx) => (
            <details
              key={item.q}
              onToggle={(e) => {
                if ((e.currentTarget as HTMLDetailsElement).open) {
                  pushEvent('faq_toggled', {
                    action_label: `faq_${idx + 1}`,
                    page_path: currentPath,
                  });
                }
              }}
              className="rounded-2xl border border-white/10 bg-white/[0.03] p-5"
              open
            >
              <summary className="cursor-pointer text-base font-semibold text-white">{item.q}</summary>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">{item.a}</p>
            </details>
          ))}
        </div>
      </main>
      <Footer reducedMotion={false} onSelectService={(id) => onNavigate(id === 'discord-bots' ? '/discord-bots' : id === 'vps' ? '/vps' : '/minecraft-hosting')} onContactSupport={() => onNavigate('/contact')} onNavigate={onNavigate} />
    </div>
  );
}
