import { useRef, useState, type KeyboardEvent } from 'react';

import { games } from '../../data/games';
import Icon from '../ui/Icon';
import Reveal from '../ui/Reveal';
import SectionHeading from '../ui/SectionHeading';

export default function GameShowcase() {
    const [selected, setSelected] = useState(0);
    const list = useRef<HTMLDivElement>(null);
    const game = games[selected];

    const moveSelection = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
        const last = games.length - 1;
        let next: number | null = null;

        if (event.key === 'ArrowDown' || event.key === 'ArrowRight') next = index === last ? 0 : index + 1;
        if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') next = index === 0 ? last : index - 1;
        if (event.key === 'Home') next = 0;
        if (event.key === 'End') next = last;

        if (next === null) return;

        event.preventDefault();
        setSelected(next);
        list.current?.querySelectorAll<HTMLButtonElement>('button[data-game]')[next]?.focus();
    };

    return (
        <section id="juegos" className="relative border-t border-chalk/10 bg-void py-24 lg:py-32">
            <div className="shell">
                <Reveal>
                    <SectionHeading
                        index="02"
                        label="Juegos insignia"
                        title={
                            <>
                                Cuatro mundos.
                                <br />
                                Una obsesión.
                            </>
                        }
                        description="Nuestros títulos más jugados, reunidos en un solo lugar. Elige una ficha para conocer su historia y dónde encontrarla."
                    />
                </Reveal>

                <div className="mt-12 hidden lg:mt-16 lg:grid lg:grid-cols-12 lg:gap-12 xl:gap-16">
                    <div className="lg:col-span-6">
                        <div className="lg:sticky lg:top-28">
                            <div className="corner-bracket relative aspect-[4/5] overflow-hidden border border-chalk/10 bg-ink">
                                {games.map((item, index) => (
                                    <img
                                        key={item.id}
                                        src={item.image}
                                        alt={`Arte de ${item.title}`}
                                        aria-hidden={index !== selected}
                                        loading="lazy"
                                        decoding="async"
                                        className={`absolute inset-0 size-full object-cover transition-[opacity,transform] duration-700 ease-out ${
                                            index === selected ? 'scale-100 opacity-100' : 'scale-105 opacity-0'
                                        }`}
                                    />
                                ))}
                                <div className="absolute inset-0 bg-gradient-to-t from-void via-void/20 to-void/10" />
                                <div className="absolute inset-0 bg-gradient-to-br from-void/30 via-transparent to-void/50" />

                                <div className="absolute inset-x-0 top-0 flex items-start justify-between gap-4 p-5">
                                    <span className="border border-chalk/20 bg-void/45 px-2.5 py-1 font-mono text-[8px] uppercase tracking-[0.2em] text-chalk backdrop-blur-sm">
                                        {game.status}
                                    </span>
                                    <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-chalk/60">
                                        {game.year} · {game.index}
                                    </span>
                                </div>

                                <div className="absolute inset-x-0 bottom-0 p-6 xl:p-8">
                                    <span className="font-mono text-[9px] uppercase tracking-[0.24em] text-signal">
                                        Yutanik original
                                    </span>
                                    <h3 className="display mt-3 text-[clamp(2.1rem,3.4vw,3.4rem)] text-chalk">
                                        {game.title}
                                    </h3>
                                    <p className="mt-2 max-w-sm text-sm leading-relaxed text-chalk/70">
                                        {game.subtitle}
                                    </p>
                                    <div className="mt-6 flex items-center gap-3">
                                        <span
                                            className="h-px w-10"
                                            style={{ backgroundColor: game.accent }}
                                            aria-hidden
                                        />
                                        <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-chalk/60">
                                            {game.genre}
                                        </span>
                                    </div>
                                </div>
                            </div>

                            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-b border-chalk/10 pb-4">
                                <div className="flex items-center gap-5 font-mono text-[9px] uppercase tracking-[0.16em] text-mist">
                                    <span>{game.players}</span>
                                    <span className="size-1 rotate-45 bg-chalk/20" aria-hidden />
                                    <span>{game.meta}</span>
                                </div>
                                <div className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.16em] text-mist">
                                    <span className="size-1.5" style={{ backgroundColor: game.accent }} aria-hidden />
                                    {game.platforms.length} plataformas
                                </div>
                            </div>

                            <div className="mt-5 flex flex-wrap items-center gap-2">
                                <span className="eyebrow mr-1 text-[9px]">Disponible en</span>
                                {game.platforms.map((platform) => (
                                    <a
                                        key={platform.name}
                                        href={platform.href}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="inline-flex h-9 items-center gap-2 border border-chalk/10 px-3 font-mono text-[9px] uppercase tracking-[0.12em] text-mist transition-colors duration-300 hover:border-signal/45 hover:text-signal"
                                    >
                                        <Icon name={platform.icon} className="size-3.5" />
                                        {platform.name}
                                    </a>
                                ))}
                            </div>
                        </div>
                    </div>

                    <div className="lg:col-span-6">
                        <div ref={list} className="border-t border-chalk/10">
                            {games.map((item, index) => {
                                const active = index === selected;

                                return (
                                    <div
                                        key={item.id}
                                        className={`border-b border-chalk/10 transition-colors duration-300 ${
                                            active ? 'bg-chalk/[0.035]' : 'hover:bg-chalk/[0.02]'
                                        }`}
                                    >
                                        <button
                                            type="button"
                                            data-game
                                            onClick={() => setSelected(index)}
                                            onKeyDown={(event) => moveSelection(event, index)}
                                            aria-pressed={active}
                                            aria-label={`${item.title} — ${item.genre}, ${item.year}. ${item.status}`}
                                            className="group w-full px-4 py-6 text-left xl:px-6"
                                        >
                                            <div className="flex items-start gap-5">
                                                <span
                                                    className={`mt-2 font-mono text-[10px] tracking-[0.2em] transition-colors ${
                                                        active ? 'text-signal' : 'text-mist'
                                                    }`}
                                                >
                                                    {item.index}
                                                </span>

                                                <div className="min-w-0 flex-1">
                                                    <div className="flex items-start justify-between gap-5">
                                                        <span
                                                            className={`display text-[1.65rem] transition-colors duration-300 xl:text-[2rem] ${
                                                                active
                                                                    ? 'text-chalk'
                                                                    : 'text-chalk/55 group-hover:text-chalk'
                                                            }`}
                                                        >
                                                            {item.title}
                                                        </span>
                                                        <span
                                                            className={`flex size-9 shrink-0 items-center justify-center border transition-colors duration-300 ${
                                                                active
                                                                    ? 'border-signal/50 text-signal'
                                                                    : 'border-chalk/10 text-mist group-hover:border-chalk/30 group-hover:text-chalk'
                                                            }`}
                                                        >
                                                            <Icon name="arrowUpRight" className="size-4" />
                                                        </span>
                                                    </div>

                                                    <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[9px] uppercase tracking-[0.14em] text-mist">
                                                        <span>{item.genre}</span>
                                                        <span aria-hidden>·</span>
                                                        <span>{item.year}</span>
                                                        <span aria-hidden>·</span>
                                                        <span className={active ? 'text-signal' : ''}>
                                                            {item.status}
                                                        </span>
                                                    </div>

                                                    <div
                                                        aria-hidden={!active}
                                                        className={`grid transition-[grid-template-rows,opacity] duration-500 ease-out ${
                                                            active
                                                                ? 'grid-rows-[1fr] opacity-100'
                                                                : 'grid-rows-[0fr] opacity-0'
                                                        }`}
                                                    >
                                                        <div className="overflow-hidden">
                                                            <p className="max-w-lg pt-4 text-sm leading-relaxed text-mist">
                                                                {item.description}
                                                            </p>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </button>
                                    </div>
                                );
                            })}
                        </div>

                        <p className="mt-5 font-mono text-[9px] uppercase tracking-[0.18em] text-mist">
                            Usa ↑ ↓ para cambiar de juego
                        </p>
                    </div>
                </div>

                <div className="mt-10 grid gap-5 md:grid-cols-2 lg:hidden">
                    {games.map((item) => (
                        <article key={item.id} className="border border-chalk/10 bg-ink">
                            <div className="relative aspect-[4/3] overflow-hidden">
                                <img
                                    src={item.image}
                                    alt={`Arte de ${item.title}`}
                                    loading="lazy"
                                    decoding="async"
                                    className="size-full object-cover"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-void via-void/20 to-transparent" />
                                <div className="absolute inset-x-0 bottom-0 p-5">
                                    <span className="font-mono text-[8px] uppercase tracking-[0.2em] text-signal">
                                        {item.status}
                                    </span>
                                    <h3 className="display mt-2 text-[1.7rem] text-chalk">{item.title}</h3>
                                    <p className="mt-1 text-xs text-chalk/65">{item.subtitle}</p>
                                </div>
                            </div>
                            <div className="p-5">
                                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[9px] uppercase tracking-[0.14em] text-mist">
                                    <span>{item.genre}</span>
                                    <span aria-hidden>·</span>
                                    <span>{item.year}</span>
                                </div>
                                <p className="mt-3 text-sm leading-relaxed text-mist">{item.description}</p>
                                <div className="mt-4 flex flex-wrap items-center gap-2">
                                    {item.platforms.map((platform) => (
                                        <a
                                            key={platform.name}
                                            href={platform.href}
                                            target="_blank"
                                            rel="noreferrer"
                                            aria-label={`Ver ${item.title} en ${platform.name}`}
                                            className="inline-flex h-9 items-center gap-2 border border-chalk/10 px-3 font-mono text-[9px] uppercase tracking-[0.12em] text-mist transition-colors hover:border-signal/45 hover:text-signal"
                                        >
                                            <Icon name={platform.icon} className="size-3.5" />
                                            {platform.name}
                                        </a>
                                    ))}
                                </div>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}
