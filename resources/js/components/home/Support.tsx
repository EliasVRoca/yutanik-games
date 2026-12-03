import { useState } from 'react';

import { site } from '../../data/site';
import { faqs, support, supportChannels } from '../../data/support';
import ActionLink from '../ui/ActionLink';
import Icon from '../ui/Icon';
import Reveal from '../ui/Reveal';
import SectionHeading from '../ui/SectionHeading';

export default function Support() {
    const [openFaq, setOpenFaq] = useState<number | null>(0);

    return (
        <section id="soporte" className="hairline relative scroll-mt-24 bg-abyss py-24 sm:py-28 lg:py-36">
            <div className="shell">
                <Reveal>
                    <SectionHeading index="05" label="Soporte" title={support.title} description={support.body} />
                </Reveal>

                <div className="mt-14 grid gap-14 lg:mt-20 lg:grid-cols-12 lg:gap-16">
                    <div className="lg:col-span-5">
                        <Reveal delay={90}>
                            <div className="flex items-center justify-between border-b border-chalk/10 pb-4">
                                <span className="eyebrow">Canales directos</span>
                                <span className="font-mono text-[0.65rem] tracking-[0.2em] text-mist/60">03</span>
                            </div>
                        </Reveal>

                        <div>
                            {supportChannels.map((channel, index) => (
                                <Reveal key={channel.title} delay={140 + index * 70}>
                                    <a
                                        href={channel.href}
                                        className="group block border-b border-chalk/10 py-6 transition-[translate,border-color] duration-300 ease-out-expo hover:-translate-y-0.5 hover:border-signal/35"
                                    >
                                        <div className="flex items-start gap-4 sm:gap-5">
                                            <span className="grid size-11 shrink-0 place-items-center border border-chalk/12 text-signal transition-colors duration-300 group-hover:border-signal/45 group-hover:bg-signal/[0.04]">
                                                <Icon name={channel.icon} className="size-5" />
                                            </span>

                                            <div className="min-w-0 flex-1">
                                                <div className="flex items-baseline justify-between gap-4">
                                                    <h3 className="font-display text-[1.15rem] font-medium tracking-[-0.02em] text-chalk transition-colors duration-300 group-hover:text-signal sm:text-xl">
                                                        {channel.title}
                                                    </h3>
                                                    <span className="font-mono text-[0.6rem] tracking-[0.2em] text-mist/50">
                                                        0{index + 1}
                                                    </span>
                                                </div>

                                                <p className="mt-2 max-w-sm text-sm leading-relaxed text-mist">
                                                    {channel.description}
                                                </p>

                                                <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                                                    <span className="font-mono text-[0.6rem] uppercase tracking-[0.16em] text-mist">
                                                        {channel.meta}
                                                    </span>
                                                    <span className="inline-flex items-center gap-2 font-mono text-[0.625rem] uppercase tracking-[0.18em] text-chalk transition-colors duration-300 group-hover:text-signal">
                                                        {channel.action}
                                                        <Icon
                                                            name="arrowUpRight"
                                                            className="size-3.5 transition-transform duration-300 ease-out-expo group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                                                        />
                                                    </span>
                                                </div>
                                            </div>
                                        </div>
                                    </a>
                                </Reveal>
                            ))}
                        </div>

                        <Reveal delay={380}>
                            <div className="mt-8 border border-chalk/10 bg-ink/60">
                                <div className="flex items-center gap-3 px-5 py-4">
                                    <span className="relative flex size-2 shrink-0">
                                        <span
                                            className="absolute inset-0 animate-[pulse-ring_2.4s_ease-out_infinite] bg-signal/70"
                                            aria-hidden
                                        />
                                        <span className="relative size-2 bg-signal" aria-hidden />
                                    </span>
                                    <span className="font-mono text-[0.6rem] uppercase tracking-[0.18em] text-chalk">
                                        Todos los servicios operativos
                                    </span>
                                </div>

                                <div className="flex flex-col gap-2 border-t border-chalk/10 px-5 py-4 font-mono text-[0.6rem] uppercase tracking-[0.14em] text-mist sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
                                    <span>{support.hours}</span>
                                    <span className="text-signal/80">{support.response}</span>
                                </div>
                            </div>
                        </Reveal>
                    </div>

                    <div className="lg:col-span-7">
                        <Reveal delay={120}>
                            <div className="flex flex-wrap items-end justify-between gap-3 border-b border-chalk/10 pb-4">
                                <h3 className="font-display text-lg font-medium tracking-[-0.02em] text-chalk sm:text-xl">
                                    Preguntas frecuentes
                                </h3>
                                <span className="eyebrow">{String(faqs.length).padStart(2, '0')} respuestas</span>
                            </div>
                        </Reveal>

                        <div>
                            {faqs.map((faq, index) => {
                                const open = openFaq === index;
                                const buttonId = `faq-trigger-${index}`;
                                const panelId = `faq-panel-${index}`;

                                return (
                                    <Reveal key={faq.question} delay={160 + index * 60}>
                                        <div
                                            className={`border-b transition-colors duration-300 ${
                                                open ? 'border-signal/30' : 'border-chalk/10'
                                            }`}
                                        >
                                            <h3>
                                                <button
                                                    type="button"
                                                    id={buttonId}
                                                    aria-expanded={open}
                                                    aria-controls={panelId}
                                                    onClick={() => setOpenFaq(open ? null : index)}
                                                    className="group flex w-full items-start gap-4 py-6 text-left transition-colors duration-300 hover:bg-chalk/[0.02] focus-visible:bg-signal/[0.04] sm:gap-5"
                                                >
                                                    <span className="mt-1 shrink-0 font-mono text-[0.625rem] tracking-[0.18em] text-signal/70">
                                                        0{index + 1}
                                                    </span>

                                                    <span className="flex-1 font-display text-[1.0625rem] font-medium leading-snug tracking-[-0.015em] text-chalk transition-colors duration-300 group-hover:text-signal sm:text-[1.25rem]">
                                                        {faq.question}
                                                    </span>

                                                    <span
                                                        className={`relative mt-0.5 grid size-6 shrink-0 place-items-center border transition-colors duration-300 ${
                                                            open
                                                                ? 'border-signal/60 text-signal'
                                                                : 'border-chalk/20 text-mist group-hover:border-signal/50 group-hover:text-signal'
                                                        }`}
                                                        aria-hidden
                                                    >
                                                        <span className="absolute h-px w-2.5 bg-current" />
                                                        <span
                                                            className={`absolute h-2.5 w-px bg-current transition-all duration-300 ease-out-expo ${
                                                                open ? 'rotate-90 opacity-0' : ''
                                                            }`}
                                                        />
                                                    </span>
                                                </button>
                                            </h3>

                                            <div
                                                id={panelId}
                                                role="region"
                                                aria-labelledby={buttonId}
                                                aria-hidden={!open}
                                                className={`grid transition-[grid-template-rows] duration-500 ease-out-expo ${
                                                    open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
                                                }`}
                                            >
                                                <div className="overflow-hidden">
                                                    <p className="pb-6 pr-6 text-[0.95rem] leading-relaxed text-mist sm:pr-12">
                                                        {faq.answer}
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                    </Reveal>
                                );
                            })}
                        </div>

                        <Reveal delay={440}>
                            <div className="mt-10 flex flex-col items-start justify-between gap-5 border-t border-chalk/10 pt-6 sm:flex-row sm:items-center">
                                <div className="min-w-0">
                                    <p className="font-mono text-[0.6rem] uppercase tracking-[0.18em] text-mist">
                                        ¿Sigue sin resolverse?
                                    </p>
                                    <a
                                        href={`mailto:${site.supportEmail}`}
                                        className="mt-2 inline-block break-all font-display text-lg tracking-[-0.02em] text-chalk underline decoration-chalk/20 underline-offset-4 transition-colors duration-300 hover:text-signal hover:decoration-signal/50"
                                    >
                                        {site.supportEmail}
                                    </a>
                                </div>

                                <ActionLink href={`mailto:${site.supportEmail}`} variant="primary" small icon="mail">
                                    Abrir ticket
                                </ActionLink>
                            </div>
                        </Reveal>
                    </div>
                </div>
            </div>
        </section>
    );
}
