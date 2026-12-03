import type { ReactNode } from 'react';

interface Props {
    index: string;
    label: string;
    title: ReactNode;
    description?: string;
    className?: string;
}

export default function SectionHeading({ index, label, title, description, className = '' }: Props) {
    return (
        <div className={className}>
            <div className="flex items-center gap-4">
                <span className="eyebrow text-signal">{index}</span>
                <span className="h-px flex-1 bg-chalk/10" aria-hidden />
                <span className="eyebrow">{label}</span>
            </div>

            <div className="mt-7 grid gap-6 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)] lg:items-end lg:gap-16">
                <h2 className="display text-[clamp(2.65rem,5.8vw,5.4rem)]">{title}</h2>
                {description ? (
                    <p className="max-w-md text-[0.975rem] leading-relaxed text-mist lg:pb-2">{description}</p>
                ) : null}
            </div>
        </div>
    );
}
