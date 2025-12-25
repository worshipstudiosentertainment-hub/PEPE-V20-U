export enum Section {
  HERO = 'hero',
  DECODIFICADOR = 'decodificador',
  METODOLOGIA = 'metodologia',
  TESTIMONIOS = 'testimonios',
  SOBRE_MI = 'sobre-mi',
  CONTACTO = 'contacto',
}

export interface MethodologyStep {
  id: string;
  title: string;
  iconName: 'Eye' | 'Crown' | 'Power';
  description: string;
}

export interface Testimonial {
    id: number;
    name: string;
    role: string;
    image: string;
    quote: string;
    impact: string;
}
