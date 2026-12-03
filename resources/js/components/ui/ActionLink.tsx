import type { ReactNode } from 'react';

import Icon from './Icon';
import type { IconName } from './icons';

interface Props {
    href: string;
    children: ReactNode;
    variant?: 'primary' | 'ghost';
    icon?: IconName;
    className?: string;
    small?: boolean;
    external?: boolean;
    ariaLabel?: string;
}

export default function ActionLink({
    href,
    children,
    variant = 'ghost',
    icon = 'arrowUpRight',
    className = '',
    small = false,
    external = false,
    ariaLabel,
}: Props) {
    const externalProps = external ? { target: '_blank', rel: 'noreferrer' } : {};

    return (
        <a
            href={href}
            aria-label={ariaLabel}
            className={`btn ${variant === 'primary' ? 'btn-primary' : 'btn-ghost'} ${small ? 'btn-small' : ''} ${className}`}
            {...externalProps}
        >
            <span>{children}</span>
            <Icon name={icon} className={small ? 'size-3.5' : 'size-4'} />
        </a>
    );
}
