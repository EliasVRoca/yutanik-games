interface Props {
    className?: string;
}

export default function Logo({ className = 'size-9' }: Props) {
    return (
        <svg viewBox="0 0 40 44" className={className} fill="none" aria-hidden xmlns="http://www.w3.org/2000/svg">
            <path d="M2.5 4.5 20 32.8 37.5 4.5h-8.3L20 20.3 10.8 4.5H2.5Z" fill="currentColor" />
            <path d="M20 33v5.4" stroke="#6ff3ff" strokeWidth="1.6" />
            <circle cx="20" cy="40.2" r="1.7" fill="#6ff3ff" />
        </svg>
    );
}
