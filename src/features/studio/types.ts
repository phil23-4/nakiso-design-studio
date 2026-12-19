export interface MaterialSwatch {
    id: string;
    name: string;
    hex: string;
    material: string;
    finish: string;
    role: string;
}

export interface StudioPalette {
    id: string;
    name: string;
    shonaPillar: 'Nakiso' | 'Mhizha' | 'Rugare';
    subtitle: string;
    description: string;
    swatches: MaterialSwatch[];
}