import { useRef, useState, type MouseEvent, type ReactNode } from 'react';
import { ArrowDown, MessageSquare } from 'lucide-react';
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
} from 'motion/react';

export interface FaqSectionProps {
  reducedMotion: boolean;
  onContactSupport: () => void;
  onSelectService?: (serviceId: string) => void;
}

interface FaqItemData {
  id: string;
  question: string;
  renderAnswer: (actions: {
    onContactSupport: () => void;
    onSelectService?: (serviceId: string) => void;
  }) => ReactNode;
}

const REVEAL_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

const FAQ_ITEMS: FaqItemData[] = [
  {
    id: 'why-hypebite',
    question: 'Why should I host with Hypebite?',
    renderAnswer: ({ onSelectService }) => (
      <>
        Hypebite combines instant deployment, built-in DDoS protection,
        affordable pricing, and responsive 24/7 support under one clean roof.
        Whether you&apos;re launching{' '}
        <button
          type="button"
          onClick={() => onSelectService?.('minecraft')}
          className="accent-focus-ring cursor-pointer rounded text-[#f5b82e] underline decoration-[#f5b82e]/70 underline-offset-[3px] transition-colors hover:text-[#fcd36a]"
        >
          Minecraft Hosting
        </button>
        , always-online{' '}
        <button
          type="button"
          onClick={() => onSelectService?.('discord-bot')}
          className="accent-focus-ring cursor-pointer rounded text-[#f5b82e] underline decoration-[#f5b82e]/70 underline-offset-[3px] transition-colors hover:text-[#fcd36a]"
        >
          Discord Bot Hosting
        </button>
        , or full-root VPS infrastructure, everything is engineered for smooth
        day-one setup.
      </>
    ),
  },
  {
    id: 'first-time-hosting',
    question: "I've never hosted a server before, is it hard?",
    renderAnswer: () => (
      <>
        Not at all. Your environment is provisioned automatically right after
        checkout, with easy management tools for plugins, modpacks, Node.js and
        Python bot runtimes, and server settings. If you ever get stuck, our
        team walks you through step by step.
      </>
    ),
  },
  {
    id: 'support-speed',
    question: 'How fast will support respond when I have issues?',
    renderAnswer: ({ onContactSupport }) => (
      <>
        Our live human support team is active around the clock—days, nights,
        weekends, and holidays. Whenever you need help with crashes, modpack
        conflicts, or server configuration,{' '}
        <button
          type="button"
          onClick={onContactSupport}
          className="accent-focus-ring cursor-pointer rounded text-[#f5b82e] underline decoration-[#f5b82e]/70 underline-offset-[3px] transition-colors hover:text-[#fcd36a]"
        >
          reach out to support
        </button>{' '}
        and a real specialist will jump in right away.
      </>
    ),
  },
  {
    id: 'plan-upgrades',
    question: 'Can I upgrade my hosting plan later?',
    renderAnswer: () => (
      <>
        Yes. As your community, player count, or workload grows, you can scale
        your plan seamlessly without wiping your worlds, bot repositories, or
        configurations. Upgrades apply smoothly with minimal interruption.
      </>
    ),
  },
  {
    id: 'refund-policy',
    question: 'What is your refund policy?',
    renderAnswer: ({ onContactSupport, onSelectService }) => (
      <>
        If your hosting plan isn&apos;t the right fit,{' '}
        <button
          type="button"
          onClick={onContactSupport}
          className="accent-focus-ring cursor-pointer rounded text-[#f5b82e] underline decoration-[#f5b82e]/70 underline-offset-[3px] transition-colors hover:text-[#fcd36a]"
        >
          contact our billing team
        </button>{' '}
        shortly after purchase and we&apos;ll review your request promptly.
        Please note that eligibility can differ for unmanaged{' '}
        <button
          type="button"
          onClick={() => onSelectService?.('vps')}
          className="accent-focus-ring cursor-pointer rounded text-[#f5b82e] underline decoration-[#f5b82e]/70 underline-offset-[3px] transition-colors hover:text-[#fcd36a]"
        >
          VPS Hosting
        </button>{' '}
        and custom infrastructure deployments—ask us anytime before ordering if
        you have questions.
      </>
    ),
  },
];

export function FaqSection({
  reducedMotion,
  onContactSupport,
  onSelectService,
}: FaqSectionProps) {
  const [openId, setOpenId] = useState<string | null>('refund-policy');
  const containerRef = useRef<HTMLDivElement | null>(null);

  const rawMouseX = useMotionValue(360);
  const rawMouseY = useMotionValue(180);
  const mouseX = useSpring(rawMouseX, { stiffness: 280, damping: 28 });
  const mouseY = useSpring(rawMouseY, { stiffness: 280, damping: 28 });

  const spotlight = useMotionTemplate`radial-gradient(380px circle at ${mouseX}px ${mouseY}px, rgba(245, 184, 46, 0.11) 0%, transparent 72%)`;

  const handleContainerMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (reducedMotion || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    rawMouseX.set(e.clientX - rect.left);
    rawMouseY.set(e.clientY - rect.top);
  };

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="relative z-20 overflow-hidden border-t border-white/[0.05] bg-[#0b0c0f] py-24 sm:py-28 lg:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-12 mx-auto h-72 max-w-3xl"
        style={{
          background:
            'radial-gradient(55% 60% at 50% 35%, rgba(245, 184, 46, 0.06) 0%, transparent 100%)',
        }}
      />

      <div className="relative mx-auto max-w-[820px] px-5 sm:px-8">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <motion.h2
            id="faq-heading"
            initial={
              reducedMotion ? { opacity: 0 } : { opacity: 0, y: 20, scale: 0.98 }
            }
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{
              duration: reducedMotion ? 0.16 : 0.5,
              ease: REVEAL_EASE,
            }}
            className="font-display text-[clamp(2rem,3.6vw,2.6rem)] font-extrabold leading-[1.12] tracking-tight text-white [text-wrap:balance]"
          >
            Frequently Asked
            <br />
            Questions
          </motion.h2>

          <motion.div
            initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{
              duration: reducedMotion ? 0.16 : 0.48,
              delay: reducedMotion ? 0 : 0.08,
              ease: REVEAL_EASE,
            }}
            className="flex flex-col items-start sm:items-end"
          >
            <p className="text-[13px] font-medium text-[#9c9fb1]">
              Can&apos;t find what you&apos;re looking for?
            </p>

            <div className="mt-2.5 flex items-center gap-3.5">
              <motion.button
                type="button"
                onClick={onContactSupport}
                whileHover={reducedMotion ? undefined : { y: -2, scale: 1.02 }}
                whileTap={reducedMotion ? undefined : { scale: 0.97 }}
                transition={{ type: 'spring', stiffness: 420, damping: 22 }}
                className="accent-focus-ring group relative inline-flex min-h-[44px] cursor-pointer items-center gap-2.5 overflow-hidden rounded-[10px] border border-white/[0.09] bg-[#212333] px-5 py-2.5 text-sm font-semibold text-white whitespace-nowrap shadow-[0_12px_26px_-14px_rgba(0,0,0,0.85)] transition-colors duration-200 hover:border-[#f5b82e]/45 hover:bg-[#272a3d]"
              >
                {!reducedMotion && (
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/15 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full"
                  />
                )}
                <MessageSquare
                  className="relative z-10 h-4 w-4 fill-white/90 text-white transition-transform duration-200 group-hover:scale-110"
                  aria-hidden="true"
                />
                <span className="relative z-10">Contact Support</span>
              </motion.button>

              <span className="text-[13px] font-semibold text-[#10b981] whitespace-nowrap">
                24/7 Support
              </span>
            </div>
          </motion.div>
        </div>

        <motion.div
          ref={containerRef}
          onMouseMove={handleContainerMouseMove}
          initial={
            reducedMotion ? { opacity: 0 } : { opacity: 0, y: 28, scale: 0.985 }
          }
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{
            duration: reducedMotion ? 0.18 : 0.56,
            delay: reducedMotion ? 0 : 0.1,
            ease: REVEAL_EASE,
          }}
          className="group/faq relative mt-9 overflow-hidden rounded-[14px] border border-white/[0.08] bg-[#161722] shadow-[0_28px_60px_-28px_rgba(0,0,0,0.9)]"
        >
          {!reducedMotion && (
            <motion.div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover/faq:opacity-100"
              style={{ background: spotlight }}
            />
          )}

          <div className="relative z-10 divide-y divide-white/[0.06]">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openId === item.id;
              const panelId = `faq-panel-${item.id}`;
              const triggerId = `faq-trigger-${item.id}`;

              return (
                <motion.div
                  key={item.id}
                  initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: reducedMotion ? 0.14 : 0.4,
                    delay: reducedMotion ? 0 : 0.08 + idx * 0.055,
                    ease: REVEAL_EASE,
                  }}
                  className={`relative transition-colors duration-300 ${
                    isOpen
                      ? 'bg-[#1c1e2c]/95'
                      : 'bg-transparent hover:bg-white/[0.02]'
                  }`}
                >
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-x-0 top-0 h-[1.5px] bg-gradient-to-r from-transparent via-[#f5b82e]/65 to-transparent transition-opacity duration-300 ${
                      isOpen ? 'opacity-100' : 'opacity-0'
                    }`}
                  />

                  <h3 className="m-0">
                    <button
                      id={triggerId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => toggleItem(item.id)}
                      className="accent-focus-ring group/row flex min-h-[70px] w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left sm:px-6 sm:py-5"
                    >
                      <span className="flex min-w-0 items-center gap-4">
                        <motion.span
                          aria-hidden="true"
                          animate={
                            reducedMotion
                              ? undefined
                              : isOpen
                                ? {
                                    scale: 1.06,
                                    rotate: [0, -8, 5, 0],
                                  }
                                : { scale: 1, rotate: 0 }
                          }
                          transition={{
                            duration: 0.38,
                            ease: REVEAL_EASE,
                          }}
                          className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-[7px] text-[13px] font-extrabold transition-all duration-300 ${
                            isOpen
                              ? 'bg-[#f5b82e] text-[#140e02] shadow-[0_0_20px_-2px_rgba(245,184,46,0.6)]'
                              : 'bg-[#4b4322]/75 text-[#b39a3e] group-hover/row:bg-[#665924] group-hover/row:text-[#f5c74d]'
                          }`}
                        >
                          ?
                        </motion.span>

                        <span
                          className={`font-display text-[15.5px] font-bold tracking-tight transition-colors duration-200 sm:text-[17px] ${
                            isOpen
                              ? 'text-white'
                              : 'text-[#e8ebf2] group-hover/row:text-white'
                          }`}
                        >
                          {item.question}
                        </span>
                      </span>

                      <motion.span
                        aria-hidden="true"
                        animate={{ rotate: isOpen ? 180 : 0 }}
                        transition={
                          reducedMotion
                            ? { duration: 0.12 }
                            : {
                                type: 'spring',
                                stiffness: 320,
                                damping: 24,
                              }
                        }
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg transition-colors duration-200 ${
                          isOpen
                            ? 'text-white'
                            : 'text-[#8e93a8] group-hover/row:text-[#e8ebf2]'
                        }`}
                      >
                        <ArrowDown className="h-[17px] w-[17px] stroke-[1.9]" />
                      </motion.span>
                    </button>
                  </h3>

                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={triggerId}
                    className={`grid transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                      isOpen
                        ? 'grid-rows-[1fr] opacity-100'
                        : 'grid-rows-[0fr] opacity-0'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className="pb-5 pl-[64px] pr-6 pt-0 sm:pb-6 sm:pl-[68px] sm:pr-12">
                        <p className="text-[14.5px] leading-[1.68] text-[#b4b8c8] sm:text-[15px]">
                          {item.renderAnswer({
                            onContactSupport,
                            onSelectService,
                          })}
                        </p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
