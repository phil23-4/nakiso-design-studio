export interface NavItem {
    label: string;
    to: string;
}

export const PRIMARY_NAV_ITEMS: NavItem[] = [
    { label: 'Our Story', to: '/story' },
    { label: 'Studio', to: '/studio' },
    { label: 'Portfolio', to: '/portfolio' },
    { label: 'Process', to: '/#process' },
    { label: 'Consultation', to: '/consult' },
];