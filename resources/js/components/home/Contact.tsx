import { useEffect, useRef, useState } from 'react';

import { site, socials } from '../../data/site';
import Icon from '../ui/Icon';
import Reveal from '../ui/Reveal';
import SectionHeading from '../ui/SectionHeading';

type CopyStatus = 'idle' | 'copied' | 'failed';

async function copyToClipboard(text: string): Promise<boolean> {
    try {
        if (typeof navigator !== 'undefined' && navigator.clipboard && window.isSecureContext) {
            await navigator.clipboard.writeText(text);
            return true;
        }
    } catch {
        // Fall back to the legacy selection-based copy below.
    }

    try {
        const field = document.createElement('textarea');
        field.value = text;
        field.setAttribute('readonly', '');
        field.style.position = 'fixed';
        field.style.top = '-9999px';
        field.style.opacity = '0';
        document.body.appendChild(field);
        field.select();
        const copied = document.execCommand('copy');
        document.body.removeChild(field);
        return copied;
    } catch {
        return false;
    }
}

export default function Contact() {
    const [status, setStatus] = useState<CopyStatus>('idle');
    const [studioOpen, setStudioOpen] = useState<boolean | null>(null);
    const resetTimer = useRef<number | null>(null);

    useEffect(() => {
        return () => {
            if (resetTimer.current !== null) {
                window.clearTimeout(resetTimer.current);
            }
        };
    }, []);

    useEffect(() => {
        const updateStudioStatus = () => {
            const santaCruz = new Date(Date.now() - 4 * 60 * 60 * 1000);
            const day = santaCruz.getUTCDay();
            const hour = santaCruz.getUTCHours();

            setStudioOpen(day >= 1 && day <= 5 && hour >= 9 && hour < 18);
        };

        updateStudioStatus();
        const interval = window.setInterval(updateStudioStatus, 60_000);

        return () => window.clearInterval(interval);
    }, []);

    async function handleCopy() {
        const copied = await copyToClipboard(site.email);

        setStatus(copied ? 'copied' : 'failed');

        if (resetTimer.current !== null) {
            window.clearTimeout(resetTimer.current);
        }

        resetTimer.current = window.setTimeout(() => {
            setStatus('idle');
            resetTimer.current = null;
        }, 2000);
    }

    return (
        <section
            id="contacto"
            className="relative scroll-mt-24 overflow-hidden border-t border-chalk/10 bg-void py-24 sm:py-32 lg:py-40"
        >
            <div className="pointer-events-none absolute inset-0" aria-hidden>
                <div
                    className="absolute inset-0 opacity-70"
                    style={{
                        backgroundImage:
                            'linear-gradient(to right, rgba(238, 242, 249, 0.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(238, 242, 249, 0.035) 1px, transparent 1px)',
                        backgroundSize: '80px 80px',
                        maskImage: 'radial-gradient(ellipse 75% 65% at 50% 32%, black, transparent 72%)',
                        WebkitMaskImage: 'radial-gradient(ellipse 75% 65% at 50% 32%, black, transparent 72%)',
                    }}
                />

                <div className="absolute left-1/2 top-[46%] size-[min(135vw,1120px)] -translate-x-1/2 -translate-y-1/2 rounded-full border border-chalk/[0.055]" />
                <div className="absolute left-1/2 top-[46%] size-[min(98vw,780px)] -translate-x-1/2 -translate-y-1/2 rounded-full border border-chalk/[0.045]" />
                <div className="absolute left-1/2 top-[46%] size-[min(62vw,460px)] -translate-x-1/2 -translate-y-1/2 rounded-full border border-signal/10" />

                <div className="absolute left-1/2 top-[46%] size-[min(70vw,560px)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(111,243,255,0.09),transparent_66%)] blur-2xl" />

                <div className="absolute left-1/2 top-[46%] size-[min(98vw,780px)] -translate-x-1/2 -translate-y-1/2 animate-[spin-slow_90s_linear_infinite] rounded-full">
                    <span className="absolute left-1/2 top-0 size-1.5 -translate-x-1/2 -translate-y-1/2 bg-signal/70" />
                    <span className="absolute bottom-[14%] right-[10%] size-1 bg-chalk/30" />
                </div>
            </div>

            <div className="shell relative z-10">
                <Reveal>
                    <SectionHeading
                        index="06"
                        label="Contacto"
                        title="Hablemos de tu próxima órbita."
                        description="Prensa, colaboraciones, talento y jugadores. Escríbenos y te responde el equipo, desde Santa Cruz de la Sierra."
                    />
                </Reveal>

                <div className="mt-16 grid gap-14 lg:mt-24 lg:grid-cols-12 lg:gap-12">
                    <div className="lg:col-span-7">
                        <Reveal delay={90}>
                            <p className="eyebrow text-signal">Correo directo</p>

                            <a
                                href={`mailto:${site.email}`}
                                className="group mt-5 inline-block max-w-full break-words font-display text-[clamp(2rem,6.6vw,4.5rem)] font-semibold leading-[0.95] tracking-[-0.045em] text-chalk transition-colors duration-300 hover:text-signal"
                            >
                                <span className="border-b border-chalk/25 pb-2 transition-colors duration-300 group-hover:border-signal/50">
                                    {site.email}
                                </span>
                            </a>

                            <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-4">
                                <button
                                    type="button"
                                    onClick={handleCopy}
                                    aria-label={`Copiar ${site.email} al portapapeles`}
                                    className={`group inline-flex min-h-11 items-center gap-2.5 border px-4 font-mono text-[0.625rem] uppercase tracking-[0.18em] transition-colors duration-300 ${
                                        status === 'copied'
                                            ? 'border-signal/50 bg-signal/[0.06] text-signal'
                                            : 'border-chalk/15 bg-chalk/[0.02] text-mist hover:border-signal/50 hover:text-signal'
                                    }`}
                                >
                                    <Icon
                                        name={status === 'copied' ? 'check' : 'copy'}
                                        className="size-3.5 transition-transform duration-300 ease-out-expo group-hover:scale-110"
                                    />
                                    <span>
                                        {status === 'copied'
                                            ? 'Copiado'
                                            : status === 'failed'
                                              ? 'No se pudo copiar'
                                              : 'Copiar correo'}
                                    </span>
                                </button>

                                <span className="font-mono text-[0.6rem] uppercase tracking-[0.16em] text-mist">
                                    Respondemos en menos de 48 h
                                </span>

                                <span aria-live="polite" className="sr-only">
                                    {status === 'copied'
                                        ? 'Correo copiado al portapapeles'
                                        : status === 'failed'
                                          ? 'No se pudo copiar el correo. Selecciónalo manualmente.'
                                          : ''}
                                </span>
                            </div>
                        </Reveal>

                        <Reveal delay={180}>
                            <div className="mt-12 border-t border-chalk/10 pt-6">
                                <div className="flex items-center justify-between gap-4">
                                    <span className="eyebrow">Redes oficiales</span>
                                    <span className="font-mono text-[0.6rem] tracking-[0.2em] text-mist/50">
                                        {String(socials.length).padStart(2, '0')}
                                    </span>
                                </div>

                                <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
                                    {socials.map((social) => (
                                        <a
                                            key={social.label}
                                            href={social.href}
                                            target="_blank"
                                            rel="noreferrer"
                                            className="group flex min-h-28 flex-col justify-between border border-chalk/10 bg-ink/40 p-4 transition-colors duration-300 hover:border-signal/40 hover:bg-signal/[0.03]"
                                        >
                                            <div className="flex items-start justify-between gap-3">
                                                <Icon
                                                    name={social.icon}
                                                    className="size-5 text-mist transition-colors duration-300 group-hover:text-signal"
                                                />
                                                <Icon
                                                    name="external"
                                                    className="size-3.5 text-mist/40 transition-colors duration-300 group-hover:text-signal"
                                                />
                                            </div>

                                            <div className="mt-6 min-w-0">
                                                <p className="font-display text-base font-medium tracking-[-0.01em] text-chalk">
                                                    {social.label}
                                                </p>
                                                <p className="mt-1 truncate font-mono text-[0.6rem] tracking-[0.04em] text-mist">
                                                    {social.handle}
                                                </p>
                                            </div>
                                        </a>
                                    ))}
                                </div>
                            </div>
                        </Reveal>
                    </div>

                    <div className="lg:col-span-5">
                        <Reveal delay={220}>
                            <div className="corner-bracket relative border border-chalk/10 bg-ink/60 p-6 sm:p-8">
                                <div className="flex items-center justify-between gap-4">
                                    <span className="eyebrow">Estudio</span>
                                    <span
                                        className={`inline-flex items-center gap-2 font-mono text-[0.6rem] uppercase tracking-[0.16em] ${
                                            studioOpen ? 'text-signal/80' : 'text-mist'
                                        }`}
                                    >
                                        <span
                                            className={`size-1.5 ${
                                                studioOpen
                                                    ? 'animate-[blink_3s_ease-in-out_infinite] bg-signal'
                                                    : 'bg-mist/60'
                                            }`}
                                            aria-hidden
                                        />
                                        {studioOpen === null
                                            ? 'Lun–Vie'
                                            : studioOpen
                                              ? 'Abierto ahora'
                                              : 'Fuera de horario'}
                                    </span>
                                </div>

                                <p className="mt-8 font-display text-[clamp(1.6rem,2.4vw,2.25rem)] font-medium leading-[1.02] tracking-[-0.03em] text-chalk">
                                    {site.city}
                                    <span className="mt-1 block text-mist">{site.country}</span>
                                </p>

                                <div className="mt-8 space-y-4 border-t border-chalk/10 pt-6">
                                    <div className="flex items-center gap-3">
                                        <Icon name="pin" className="size-4 shrink-0 text-signal/80" />
                                        <span className="font-mono text-[0.65rem] tracking-[0.06em] text-mist">
                                            {site.coordinates}
                                        </span>
                                    </div>

                                    <div className="flex items-center gap-3">
                                        <Icon name="clock" className="size-4 shrink-0 text-signal/80" />
                                        <span className="font-mono text-[0.65rem] tracking-[0.06em] text-mist">
                                            GMT-4 · Hora del estudio
                                        </span>
                                    </div>

                                    <div className="flex items-center gap-3">
                                        <Icon name="globe" className="size-4 shrink-0 text-signal/80" />
                                        <span className="font-mono text-[0.65rem] tracking-[0.06em] text-mist">
                                            Trabajamos con todo el mundo
                                        </span>
                                    </div>
                                </div>

                                <p className="mt-8 border-t border-chalk/10 pt-6 text-sm leading-relaxed text-mist">
                                    Estudio abierto a colaboraciones.
                                </p>
                            </div>
                        </Reveal>
                    </div>
                </div>

                <Reveal delay={300}>
                    <div className="mt-16 flex flex-col items-start justify-between gap-5 border-t border-chalk/10 pt-8 sm:flex-row sm:items-center lg:mt-20">
                        <span className="font-mono text-[0.6rem] uppercase tracking-[0.18em] text-mist">
                            {site.name} · {site.city}
                        </span>

                        <a
                            href="#inicio"
                            className="group inline-flex min-h-11 items-center gap-2 font-mono text-[0.625rem] uppercase tracking-[0.18em] text-mist transition-colors duration-300 hover:text-signal"
                        >
                            <Icon
                                name="arrowDown"
                                className="size-3.5 rotate-180 transition-transform duration-300 ease-out-expo group-hover:-translate-y-0.5"
                            />
                            Volver al inicio
                        </a>
                    </div>
                </Reveal>
            </div>
        </section>
    );
}
