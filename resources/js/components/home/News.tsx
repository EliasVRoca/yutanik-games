import { featuredNews, news } from '../../data/news';
import Reveal from '../ui/Reveal';
import SectionHeading from '../ui/SectionHeading';

export default function News() {
    return (
        <section
            id="noticias"
            className="relative scroll-mt-24 border-t border-chalk/10 bg-void py-24 sm:py-28 lg:py-36"
        >
            <div className="shell">
                <Reveal>
                    <SectionHeading
                        index="03"
                        label="Noticias"
                        title="Últimos lanzamientos"
                        description="Parches, expansiones y la vida interna del estudio. Todo lo que sale de nuestros pasillos, rumbo a la órbita."
                    />
                </Reveal>

                <Reveal delay={60}>
                    <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-chalk/10 pt-4">
                        <span className="font-mono text-[0.6rem] tracking-[0.22em] text-mist uppercase">
                            Transmisiones recientes
                        </span>
                        <span className="inline-flex items-center gap-2 font-mono text-[0.62rem] tracking-[0.18em] text-mist uppercase">
                            Archivo 2026 · 04 notas
                            <span className="size-1 bg-signal/70" aria-hidden />
                        </span>
                    </div>
                </Reveal>

                <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:items-stretch lg:gap-6 xl:gap-8">
                    <Reveal delay={120} className="lg:col-span-7">
                        <article className="group relative flex h-full flex-col overflow-hidden border border-chalk/10 bg-abyss transition-colors duration-500 hover:border-signal/40 lg:min-h-[31rem]">
                            <div className="relative aspect-[16/10] shrink-0 overflow-hidden lg:absolute lg:inset-0 lg:aspect-auto lg:h-full">
                                <img
                                    src={featuredNews.image}
                                    alt={`Imagen de portada de la nota: ${featuredNews.title}`}
                                    loading="lazy"
                                    decoding="async"
                                    className="h-full w-full object-cover transition-transform duration-700 ease-out-expo group-hover:scale-[1.04]"
                                />
                                <span
                                    aria-hidden
                                    className="absolute inset-0 bg-[linear-gradient(180deg,rgba(5,6,10,0.5)_0%,rgba(5,6,10,0.08)_24%,rgba(5,6,10,0.62)_44%,rgba(5,6,10,0.96)_100%)]"
                                />
                                <span className="absolute top-5 left-5 inline-flex items-center gap-2 border border-signal/30 bg-void/70 px-2.5 py-1 font-mono text-[0.58rem] uppercase tracking-[0.18em] text-signal backdrop-blur-sm">
                                    <span className="size-1 rounded-full bg-signal" aria-hidden />
                                    {featuredNews.category}
                                </span>
                                <span className="absolute top-5 right-5 hidden font-mono text-[0.55rem] uppercase tracking-[0.22em] text-chalk/60 sm:block">
                                    Destacado
                                </span>
                            </div>

                            <div className="relative z-10 flex flex-1 flex-col p-6 sm:p-7 lg:justify-end lg:p-8">
                                <div className="flex flex-wrap items-center gap-3 font-mono text-[0.6rem] uppercase tracking-[0.18em] text-chalk/70">
                                    <time dateTime={featuredNews.isoDate}>{featuredNews.date}</time>
                                    <span className="h-px w-4 bg-chalk/20" aria-hidden />
                                    <span>{featuredNews.readTime}</span>
                                </div>
                                <h3 className="mt-4 max-w-[22ch] font-display text-[clamp(1.65rem,2.7vw,2.5rem)] font-semibold leading-[1.02] tracking-[-0.035em] text-chalk">
                                    {featuredNews.title}
                                </h3>
                                <p className="mt-4 line-clamp-3 max-w-xl text-[0.92rem] leading-relaxed text-mist">
                                    {featuredNews.excerpt}
                                </p>
                                <span className="mt-6 inline-flex w-fit items-center gap-2 font-mono text-[0.62rem] font-medium uppercase tracking-[0.18em] text-signal">
                                    <span className="size-1 bg-signal" aria-hidden />
                                    Nota destacada
                                </span>
                            </div>

                            <span
                                aria-hidden
                                className="corner-bracket pointer-events-none absolute inset-0 z-20 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                            />
                        </article>
                    </Reveal>

                    <Reveal delay={180} className="lg:col-span-5">
                        <div className="flex h-full flex-col">
                            <div className="flex items-center justify-between pb-4">
                                <span className="font-mono text-[0.6rem] uppercase tracking-[0.22em] text-mist">
                                    En el radar
                                </span>
                                <span className="font-mono text-[0.62rem] tracking-[0.18em] text-signal/80">
                                    {news.length.toString().padStart(2, '0')}
                                </span>
                            </div>

                            <div className="flex flex-1 flex-col border-t border-chalk/10">
                                {news.map((item, index) => (
                                    <Reveal key={item.id} delay={240 + index * 70} className="flex-1">
                                        <article className="group flex h-full items-center gap-4 border-b border-chalk/10 py-5 transition-colors duration-500 hover:border-signal/30 sm:gap-5">
                                            <span className="relative aspect-[4/3] w-24 shrink-0 overflow-hidden border border-chalk/10 bg-steel/30 transition-colors duration-500 group-hover:border-signal/25 sm:w-28">
                                                <img
                                                    src={item.image}
                                                    alt={`Imagen de la nota: ${item.title}`}
                                                    loading="lazy"
                                                    decoding="async"
                                                    className="h-full w-full object-cover transition-transform duration-700 ease-out-expo group-hover:scale-[1.05]"
                                                />
                                            </span>

                                            <div className="min-w-0 flex-1">
                                                <span className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-[0.56rem] uppercase tracking-[0.16em]">
                                                    <span className="text-signal/85">{item.category}</span>
                                                    <span className="h-px w-2.5 bg-chalk/20" aria-hidden />
                                                    <time dateTime={item.isoDate} className="text-mist">
                                                        {item.date}
                                                    </time>
                                                </span>
                                                <h3 className="mt-2 font-display text-[1rem] font-medium leading-[1.28] tracking-[-0.01em] text-chalk transition-transform duration-500 ease-out-expo group-hover:translate-x-1 sm:text-[1.08rem]">
                                                    {item.title}
                                                </h3>
                                                <span className="mt-2 hidden text-[0.8rem] leading-relaxed text-mist/85 sm:line-clamp-2">
                                                    {item.excerpt}
                                                </span>
                                            </div>
                                        </article>
                                    </Reveal>
                                ))}
                            </div>
                        </div>
                    </Reveal>
                </div>
            </div>
        </section>
    );
}
