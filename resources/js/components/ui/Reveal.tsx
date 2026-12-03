import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';

interface Props {
    children: ReactNode;
    className?: string;
    delay?: number;
}

export default function Reveal({ children, className = '', delay = 0 }: Props) {
    const element = useRef<HTMLDivElement>(null);
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const node = element.current;
        if (!node) return;

        if (typeof IntersectionObserver === 'undefined') {
            setVisible(true);
            return;
        }

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (!entry.isIntersecting) return;
                setVisible(true);
                observer.disconnect();
            },
            { rootMargin: '0px 0px -12% 0px', threshold: 0.08 },
        );

        observer.observe(node);

        return () => observer.disconnect();
    }, []);

    return (
        <div
            ref={element}
            className={`reveal ${className}`}
            data-visible={visible}
            style={{ '--reveal-delay': `${delay}ms` } as CSSProperties}
        >
            {children}
        </div>
    );
}
