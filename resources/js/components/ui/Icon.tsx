import { brandIcons, type BrandIconName } from './brand-icons';
import { isBrandIcon, uiIcons, type IconName } from './icons';

interface Props {
    name: IconName;
    className?: string;
    strokeWidth?: number;
    label?: string;
}

const brandNames = new Set(Object.keys(brandIcons));

export default function Icon({ name, className = 'size-5', strokeWidth = 1.5, label }: Props) {
    const accessibility = label ? { role: 'img', 'aria-label': label } : { 'aria-hidden': true as const };

    if (isBrandIcon(name) && brandNames.has(name)) {
        const icon = brandIcons[name as BrandIconName];

        return (
            <svg viewBox={icon.viewBox} className={className} fill="currentColor" {...accessibility}>
                {icon.paths.map((path) => (
                    <path key={path.slice(0, 24)} d={path} />
                ))}
            </svg>
        );
    }

    const paths = uiIcons[name] ?? [];

    return (
        <svg
            viewBox="0 0 24 24"
            className={className}
            fill="none"
            stroke="currentColor"
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeLinejoin="round"
            {...accessibility}
        >
            {paths.map((path) => (
                <path key={path} d={path} />
            ))}
        </svg>
    );
}
