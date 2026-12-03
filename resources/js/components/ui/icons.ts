export type IconName =
    | 'steam'
    | 'playstation'
    | 'xbox'
    | 'nintendoSwitch'
    | 'epic'
    | 'discord'
    | 'x'
    | 'instagram'
    | 'youtube'
    | 'twitch'
    | 'linkedin'
    | 'reddit'
    | 'arrowUpRight'
    | 'arrowRight'
    | 'arrowDown'
    | 'chevronRight'
    | 'check'
    | 'copy'
    | 'mail'
    | 'menu'
    | 'close'
    | 'plus'
    | 'minus'
    | 'play'
    | 'pause'
    | 'pin'
    | 'clock'
    | 'external'
    | 'spark'
    | 'globe'
    | 'shield'
    | 'headset';

export const isBrandIcon = (name: IconName): boolean =>
    [
        'steam',
        'playstation',
        'xbox',
        'nintendoSwitch',
        'epic',
        'discord',
        'x',
        'instagram',
        'youtube',
        'twitch',
        'linkedin',
        'reddit',
    ].includes(name);

/** Stroke icons drawn on a 24×24 grid. Brand icons live in brand-icons.ts. */
export const uiIcons: Partial<Record<IconName, string[]>> = {
    arrowUpRight: ['M7 17 17 7', 'M8 7h9v9'],
    arrowRight: ['M4 12h15', 'm13 6 6 6-6 6'],
    arrowDown: ['M12 5v14', 'm6 13 6 6 6-6'],
    chevronRight: ['m9 18 6-6-6-6'],
    check: ['m5 12.5 4.5 4.5L19 7.5'],
    copy: ['M9 9h10v10H9z', 'M15 5H5v10'],
    mail: ['M3.5 6.5h17v11h-17z', 'm4 7 8 6 8-6'],
    menu: ['M4 7h16', 'M4 12h16', 'M4 17h16'],
    close: ['m6 6 12 12', 'M18 6 6 18'],
    plus: ['M12 5v14', 'M5 12h14'],
    minus: ['M5 12h14'],
    play: ['M8.5 5.5v13l10-6.5z'],
    pause: ['M9 5v14', 'M15 5v14'],
    pin: ['M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11Z', 'M12 10a2 2 0 1 0 0 4 2 2 0 0 0 0-4Z'],
    clock: ['M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Z', 'M12 7v5l3 2'],
    external: ['M14 4h6v6', 'M20 4 11 13', 'M20 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h5'],
    spark: [
        'M12 3v4',
        'M12 17v4',
        'M3 12h4',
        'M17 12h4',
        'm6 6 2.5 2.5',
        'm15.5 15.5 2.5 2.5',
        'm18 6-2.5 2.5',
        'm8.5 15.5-2.5 2.5',
    ],
    globe: ['M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Z', 'M3 12h18', 'M12 3a14 14 0 0 1 0 18', 'M12 3a14 14 0 0 0 0 18'],
    shield: ['M12 3.5 20 6v6c0 4.7-3.6 7.8-8 8.8-4.4-1-8-4.1-8-8.8V6l8-2.5Z', 'm9 12 2 2 4-4'],
    headset: [
        'M4 14v-2a8 8 0 0 1 16 0v2',
        'M4 14h3v6H5.5A1.5 1.5 0 0 1 4 18.5V14Z',
        'M20 14h-3v6h1.5a1.5 1.5 0 0 0 1.5-1.5V14Z',
    ],
};
