import { community, communitySpaces } from '../../data/community';
import ActionLink from '../ui/ActionLink';
import Icon from '../ui/Icon';
import Reveal from '../ui/Reveal';
import SectionHeading from '../ui/SectionHeading';

function externalLink(href: string): { target?: '_blank'; rel?: 'noreferrer' } {
    return href.startsWith('http') ? { target: '_blank', rel: 'noreferrer' } : {};
}

export default function Community() {
    return (
        <section
            id="comunidad"
            className="relative isolate scroll-mt-24 overflow-hidden border-t border-chalk/10 bg-abyss py-24 sm:py-28 lg:py-36"
        >
            <div
                aria-hidden
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(65%_50%_at_50%_0%,rgba(111,243,255,0.075),transparent_72%)]"
            />

            <div className="shell relative">
                <Reveal>
                    <SectionHeading index="04" label="Comunidad" title={community.title} description={community.body} />
                </Reveal>

                <div className="mt-14 grid gap-5 lg:grid-cols-12 lg:gap-6 xl:gap-8">
                    <Reveal delay={100} className="lg:col-span-5">
                        <div className="relative flex h-full flex-col overflow-hidden border border-chalk/10 bg-ink p-6 sm:p-7 lg:p-8">
                            <span
                                aria-hidden
                                className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-signal/40 to-transparent"
                            />
                            <span aria-hidden className="corner-bracket pointer-events-none absolute inset-0" />

                            <div className="flex items-center justify-between gap-4">
                                <span className="font-mono text-[0.58rem] uppercase tracking-[0.22em] text-mist">
                                    Yutanik / Discord
                                </span>
                                <span className="flex items-center gap-2 font-mono text-[0.56rem] uppercase tracking-[0.18em] text-signal">
                                    <span className="relative flex size-2 items-center justify-center" aria-hidden>
                                        <span className="absolute inset-0 animate-[pulse-ring_2.4s_ease-out_infinite] rounded-full bg-signal/70" />
                                        <span className="size-1.5 rounded-full bg-signal" />
                                    </span>
                                    En línea
                                </span>
                            </div>

                            <div className="relative my-4 flex flex-1 items-center justify-center" aria-hidden>
                                <div className="relative flex h-44 w-44 items-center justify-center sm:h-52 sm:w-52">
                                    <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle,rgba(111,243,255,0.13),transparent_65%)]" />
                                    <div className="absolute inset-2 rounded-full border border-chalk/10" />
                                    <div className="absolute inset-0 animate-[spin-slow_38s_linear_infinite] rounded-full border border-dashed border-chalk/15">
                                        <span className="absolute top-0 left-1/2 size-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-signal/80" />
                                        <span className="absolute right-[13%] bottom-[13%] size-1 rounded-full bg-chalk/40" />
                                    </div>
                                    <div className="absolute inset-7 animate-[spin-slow_26s_linear_infinite_reverse] rounded-full border border-signal/15">
                                        <span className="absolute bottom-0 left-1/2 size-1 -translate-x-1/2 translate-y-1/2 rounded-full bg-chalk/50" />
                                    </div>
                                    <div className="absolute inset-14 rounded-full border border-chalk/10" />
                                    <span className="absolute h-px w-3/4 bg-gradient-to-r from-transparent via-chalk/10 to-transparent" />
                                    <span className="absolute h-3/4 w-px bg-gradient-to-b from-transparent via-chalk/10 to-transparent" />
                                    <span className="absolute top-1/2 left-0 size-1 -translate-x-1/2 -translate-y-1/2 rounded-full bg-chalk/30" />
                                    <span className="absolute top-1/2 right-0 size-1 -translate-y-1/2 translate-x-1/2 rounded-full bg-chalk/30" />
                                    <span className="absolute top-0 left-1/2 size-1 -translate-x-1/2 -translate-y-1/2 rounded-full bg-chalk/30" />
                                    <span className="absolute bottom-0 left-1/2 size-1 -translate-x-1/2 translate-y-1/2 rounded-full bg-chalk/30" />

                                    <span className="relative z-10 flex size-14 items-center justify-center border border-signal/25 bg-void/80 text-signal">
                                        <span className="absolute inset-[-45%] animate-[pulse-ring_3.6s_ease-out_infinite] rounded-full border border-signal/20" />
                                        <Icon name="discord" className="size-6" />
                                    </span>
                                </div>
                            </div>

                            <h3 className="mt-2 font-display text-[1.4rem] font-semibold leading-none uppercase tracking-[-0.03em] text-chalk">
                                Tripulación Yutanik
                            </h3>

                            <div className="mt-5 grid grid-cols-2 divide-x divide-chalk/10 border border-chalk/10">
                                <div className="px-4 py-3.5">
                                    <div className="font-mono text-xl leading-none tracking-[-0.02em] text-chalk sm:text-2xl">
                                        {community.discord.members}
                                    </div>
                                    <div className="mt-2 font-mono text-[0.54rem] uppercase tracking-[0.2em] text-mist/80">
                                        miembros
                                    </div>
                                </div>
                                <div className="px-4 py-3.5">
                                    <div className="font-mono text-xl leading-none tracking-[-0.02em] text-chalk sm:text-2xl">
                                        {community.discord.online}
                                    </div>
                                    <div className="mt-2 font-mono text-[0.54rem] uppercase tracking-[0.2em] text-signal/80">
                                        en línea
                                    </div>
                                </div>
                            </div>

                            <div className="mt-6">
                                <ActionLink
                                    href={community.discord.href}
                                    variant="primary"
                                    external={community.discord.href.startsWith('http')}
                                    className="w-full"
                                    ariaLabel="Entrar al Discord de Yutanik Games en una pestaña nueva"
                                >
                                    Entrar al Discord
                                </ActionLink>
                            </div>
                        </div>
                    </Reveal>

                    <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
                        {communitySpaces.map((space, index) => {
                            const cta = space.platform === 'Discord' ? 'Unirse' : 'Abrir comunidad';

                            return (
                                <Reveal key={space.id} delay={160 + index * 80} className="h-full">
                                    <a
                                        href={space.href}
                                        {...externalLink(space.href)}
                                        className="group relative flex h-full flex-col overflow-hidden border border-chalk/10 bg-void/50 p-5 transition-colors duration-500 hover:border-signal/40 hover:bg-ink/80 focus-visible:border-signal/50 sm:p-6"
                                    >
                                        <span
                                            aria-hidden
                                            className="absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-signal/60 transition-transform duration-500 group-hover:scale-x-100"
                                        />

                                        <div className="flex items-start justify-between gap-4">
                                            <span className="flex size-11 shrink-0 items-center justify-center border border-chalk/10 bg-chalk/[0.02] text-mist transition-colors duration-500 group-hover:border-signal/30 group-hover:text-signal">
                                                <Icon name={space.icon} className="size-5" />
                                            </span>
                                            <span className="pt-1 font-mono text-[0.55rem] uppercase tracking-[0.2em] text-mist">
                                                {space.platform}
                                            </span>
                                        </div>

                                        <h3 className="mt-6 font-display text-[1.15rem] font-semibold leading-tight tracking-[-0.02em] text-chalk sm:text-[1.25rem]">
                                            {space.game}
                                        </h3>
                                        <p className="mt-2 font-mono text-[0.6rem] uppercase tracking-[0.16em] text-signal/80">
                                            {space.members}
                                        </p>
                                        <p className="mt-3 text-[0.85rem] leading-relaxed text-mist">
                                            {space.description}
                                        </p>

                                        <div className="mt-auto pt-6">
                                            <div className="flex items-center justify-between border-t border-chalk/10 pt-4">
                                                <span className="font-mono text-[0.6rem] uppercase tracking-[0.18em] text-chalk transition-colors duration-300 group-hover:text-signal">
                                                    {cta}
                                                </span>
                                                <Icon
                                                    name="arrowUpRight"
                                                    className="size-4 text-mist/60 transition-all duration-500 ease-out-expo group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-signal"
                                                />
                                            </div>
                                        </div>
                                    </a>
                                </Reveal>
                            );
                        })}
                    </div>
                </div>
            </div>
        </section>
    );
}
