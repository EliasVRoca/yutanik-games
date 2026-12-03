import { useEffect, useState, type CSSProperties, type PointerEvent } from 'react';

import heroAstronaut from '../../../images/hero/04-astronaut.webp';
import heroBubble from '../../../images/hero/02-bubble.webp';
import heroEarth from '../../../images/hero/03-earth.webp';
import heroNebula from '../../../images/hero/01-nebula.webp';
import ActionLink from '../ui/ActionLink';
import Icon from '../ui/Icon';

const frames = [
    {
        src: heroNebula,
        alt: 'Nebulosa de gas iluminada en cian y ámbar sobre el vacío',
        caption: 'Nebulosa Kira',
    },
    {
        src: heroBubble,
        alt: 'Burbuja de gas estelar azul rodeada de polvo cósmico naranja',
        caption: 'Órbita baja · Frontera Helada',
    },
    {
        src: heroEarth,
        alt: 'Luces de ciudades sobre la Tierra vistas desde la órbita nocturna',
        caption: 'Cinturón ecuatorial · 03:14 UTC',
    },
    {
        src: heroAstronaut,
        alt: 'Astronauta flotando sobre la curvatura de la Tierra',
        caption: 'Operativo Kaira · Señal estable',
    },
];

const heroStats = [
    { value: '12M+', label: 'Jugadores' },
    { value: '04', label: 'Franquicias' },
    { value: '2016', label: 'Desde' },
];

export default function Hero() {
    const [current, setCurrent] = useState(0);
    const [paused, setPaused] = useState(false);
    const [playing, setPlaying] = useState(true);
    const [reducedMotion, setReducedMotion] = useState(false);

    useEffect(() => {
        const media = window.matchMedia('(prefers-reduced-motion: reduce)');
        const update = () => {
            setReducedMotion(media.matches);
            if (media.matches) setPlaying(false);
        };

        update();
        media.addEventListener('change', update);

        return () => media.removeEventListener('change', update);
    }, []);

    useEffect(() => {
        if (!playing || paused || reducedMotion) return;

        const interval = window.setInterval(() => {
            setCurrent((value) => (value + 1) % frames.length);
        }, 6500);

        return () => window.clearInterval(interval);
    }, [playing, paused, reducedMotion]);

    const handlePointerMove = (event: PointerEvent<HTMLElement>) => {
        const rect = event.currentTarget.getBoundingClientRect();
        event.currentTarget.style.setProperty('--mx', `${event.clientX - rect.left}px`);
        event.currentTarget.style.setProperty('--my', `${event.clientY - rect.top}px`);
    };

    return (
        <section
            id="inicio"
            onPointerMove={handlePointerMove}
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onFocusCapture={() => setPaused(true)}
            onBlurCapture={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false);
            }}
            className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-void"
        >
            <div aria-hidden className="absolute inset-0 -z-10">
                {frames.map((frame, index) => (
                    <div key={frame.src} className="hero-frame" data-active={index === current}>
                        <img
                            src={frame.src}
                            alt=""
                            loading={index === 0 ? 'eager' : 'lazy'}
                            fetchPriority={index === 0 ? 'high' : 'auto'}
                            decoding="async"
                        />
                    </div>
                ))}
            </div>

            <div aria-hidden className="absolute inset-0 -z-10 bg-void/25" />
            <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-void via-void/45 to-void/60" />
            <div
                aria-hidden
                className="absolute inset-0 -z-10 bg-gradient-to-r from-void/90 via-void/30 to-transparent"
            />
            <div aria-hidden className="scanline absolute inset-0 -z-10" />
            <div
                aria-hidden
                className="pointer-events-none absolute inset-0 -z-10 hidden lg:block"
                style={{
                    background:
                        'radial-gradient(460px circle at var(--mx, 72%) var(--my, 38%), rgba(111, 243, 255, 0.1), transparent 68%)',
                }}
            />

            <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
                <span
                    className="hero-streak left-0"
                    style={{ top: '34%', '--streak-delay': '0.5s' } as CSSProperties}
                />
                <span
                    className="hero-streak left-0"
                    style={{ top: '52%', '--streak-delay': '3.6s', '--streak-angle': '9deg' } as CSSProperties}
                />
                <span
                    className="hero-streak left-0"
                    style={{ top: '66%', '--streak-delay': '6.4s', '--streak-angle': '-5deg' } as CSSProperties}
                />
            </div>

            <svg
                aria-hidden
                viewBox="0 0 400 400"
                fill="none"
                stroke="currentColor"
                className="pointer-events-none absolute -right-[8%] top-[18%] hidden size-[min(42vw,460px)] text-signal/20 lg:block"
                style={{ animation: 'spin-slow 110s linear infinite' }}
            >
                <circle cx="200" cy="200" r="196" strokeWidth="0.6" />
                <circle cx="200" cy="200" r="148" strokeWidth="0.5" strokeDasharray="2 12" />
                <circle cx="200" cy="200" r="92" strokeWidth="0.4" />
                <path d="M200 4v54M200 342v54M4 200h54M342 200h54" strokeWidth="0.7" />
                <path d="M172 172h56v56h-56z" strokeWidth="0.5" transform="rotate(45 200 200)" />
            </svg>

            <div className="shell relative z-10 hidden justify-between pt-24 lg:flex">
                <div className="flex items-center gap-3 font-mono text-[9px] uppercase tracking-[0.2em] text-chalk/70">
                    <span className="relative flex size-1.5">
                        <span className="absolute inset-0 animate-ping rounded-full bg-alert/80" />
                        <span className="relative size-1.5 rounded-full bg-alert" />
                    </span>
                    <span>Transmisión en vivo</span>
                    <span className="text-chalk/25">/</span>
                    <span className="text-chalk/45">Orbital Vanguard · Frontera Helada</span>
                </div>
                <div className="flex items-center gap-4 font-mono text-[9px] uppercase tracking-[0.18em] text-chalk/45">
                    <span>{frames[current].caption}</span>
                    <span className="h-px w-6 bg-chalk/25" />
                    <span className="text-signal/80">Sector 07</span>
                </div>
            </div>

            <div className="shell relative z-10 flex flex-1 flex-col justify-end pb-7 pt-28 md:justify-center lg:justify-end lg:pt-20">
                <div className="flex flex-wrap items-center gap-3">
                    <span className="size-1.5 bg-signal" aria-hidden />
                    <span className="eyebrow text-chalk/85">Yutanik Games</span>
                    <span className="h-px w-8 bg-chalk/25" aria-hidden />
                    <span className="eyebrow">Estudio independiente · Santa Cruz, Bolivia</span>
                </div>

                <h1 className="display mt-6 max-w-[16ch] text-[clamp(2.6rem,8.4vw,8.6rem)] text-chalk">
                    <span className="block">Hacemos</span>
                    <span className="block">juegos que</span>
                    <span className="block">
                        rompen la <span className="text-signal max-sm:block">órbita</span>
                    </span>
                </h1>

                <div className="mt-7 grid gap-10 lg:mt-9 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end lg:gap-16">
                    <div className="max-w-xl">
                        <p className="text-[1.02rem] leading-relaxed text-chalk/70">
                            Cuatro franquicias originales, un equipo en Santa Cruz de la Sierra y una sola obsesión:
                            crear mundos que no quieras soltar. Bienvenido a la tripulación.
                        </p>
                        <div className="mt-6 flex flex-wrap gap-3 lg:mt-7">
                            <ActionLink
                                href="#juegos"
                                variant="primary"
                                icon="arrowDown"
                                className="max-sm:gap-2 max-sm:px-4"
                            >
                                Explorar juegos
                            </ActionLink>
                            <ActionLink href="#estudio" icon="arrowUpRight" className="max-sm:gap-2 max-sm:px-4">
                                Conoce el estudio
                            </ActionLink>
                        </div>
                    </div>

                    <OrbitStamp />
                </div>

                <div className="mt-8 border-t border-chalk/12 pt-5 lg:mt-10">
                    <div className="flex flex-col gap-5 sm:flex-row sm:flex-wrap sm:items-end sm:justify-between sm:gap-6">
                        <dl className="grid grid-cols-3 gap-3 sm:flex sm:flex-wrap sm:gap-x-10 sm:gap-y-4">
                            {heroStats.map((stat) => (
                                <div
                                    key={stat.label}
                                    className="flex flex-col items-start gap-1 sm:flex-row sm:items-baseline sm:gap-2.5"
                                >
                                    <dt className="sr-only">{stat.label}</dt>
                                    <dd className="font-display text-lg font-semibold tracking-[-0.02em] text-chalk">
                                        {stat.value}
                                    </dd>
                                    <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-mist">
                                        {stat.label}
                                    </span>
                                </div>
                            ))}
                        </dl>

                        <div className="flex items-center gap-7">
                            <div className="flex items-center gap-3" role="group" aria-label="Escenas del hero">
                                <span className="hidden font-mono text-[9px] uppercase tracking-[0.2em] text-mist sm:block">
                                    Escena {String(current + 1).padStart(2, '0')} /{' '}
                                    {String(frames.length).padStart(2, '0')}
                                </span>
                                {!reducedMotion ? (
                                    <button
                                        type="button"
                                        onClick={() => setPlaying((value) => !value)}
                                        aria-label={
                                            playing
                                                ? 'Pausar el cambio automático de escenas'
                                                : 'Reanudar el cambio automático de escenas'
                                        }
                                        className="flex size-11 items-center justify-center border border-chalk/15 text-mist transition-colors duration-300 hover:border-signal/50 hover:text-signal"
                                    >
                                        <Icon name={playing ? 'pause' : 'play'} className="size-3.5" />
                                    </button>
                                ) : null}
                                <div className="flex items-center gap-1.5">
                                    {frames.map((frame, index) => (
                                        <button
                                            key={frame.src}
                                            type="button"
                                            onClick={() => {
                                                setCurrent(index);
                                                setPlaying(false);
                                            }}
                                            aria-label={`Ver escena ${index + 1}: ${frame.caption}`}
                                            aria-pressed={index === current}
                                            className="group flex h-11 w-11 items-end justify-center pb-2"
                                        >
                                            <span
                                                aria-hidden
                                                className={`h-px w-6 transition-colors duration-300 ${
                                                    index === current
                                                        ? 'bg-signal'
                                                        : 'bg-chalk/25 group-hover:bg-chalk/60'
                                                }`}
                                            />
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <a
                                href="#estudio"
                                className="group hidden items-center gap-2 font-mono text-[9px] uppercase tracking-[0.2em] text-mist transition-colors hover:text-signal sm:flex"
                            >
                                Desliza
                                <Icon
                                    name="arrowDown"
                                    className="size-4 transition-transform duration-300 group-hover:translate-y-1"
                                />
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

function OrbitStamp() {
    return (
        <div className="relative hidden size-40 shrink-0 items-center justify-center lg:flex">
            <svg
                viewBox="0 0 160 160"
                aria-hidden
                className="absolute inset-0 size-full text-chalk/35"
                style={{ animation: 'spin-slow 30s linear infinite' }}
            >
                <defs>
                    <path id="orbit-stamp-path" d="M80,80 m-58,0 a58,58 0 1,1 116,0 a58,58 0 1,1 -116,0" fill="none" />
                </defs>
                <circle cx="80" cy="80" r="76" fill="none" stroke="currentColor" strokeWidth="0.6" opacity="0.5" />
                <circle
                    cx="80"
                    cy="80"
                    r="58"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="0.5"
                    strokeDasharray="1 7"
                />
                <text className="fill-current font-mono text-[7px] uppercase tracking-[2.6px]">
                    <textPath href="#orbit-stamp-path">
                        Play beyond · Santa Cruz · Bolivia · Play beyond · Santa Cruz · Bolivia ·
                    </textPath>
                </text>
            </svg>
            <a
                href="#juegos"
                aria-label="Ir a los juegos"
                className="relative flex size-14 items-center justify-center border border-chalk/25 text-chalk transition-colors duration-300 hover:border-signal hover:text-signal"
            >
                <Icon name="arrowDown" className="size-5" />
            </a>
        </div>
    );
}
