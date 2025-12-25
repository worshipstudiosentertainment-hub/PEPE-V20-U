import type { MethodologyStep, Testimonial } from './types';
import { getImageUrl } from './placeholder-images';

export const METHODOLOGY: MethodologyStep[] = [
  { 
    id: '1', 
    title: 'Mirada Compasiva', 
    iconName: 'Eye',
    description: 'A través de tus historias, desafiamos al EGO y revelamos las verdades invisibles hasta ahora; con empatía y comprensión.'
  },
  { 
    id: '2', 
    title: 'Soberanía Emocional', 
    iconName: 'Crown',
    description: 'Re significamos el origen del conflicto, desde el único lugar posible: tú mismo. Dejas de ser el resultado de tu pasado para convertirte en el arquitecto de tu futuro.'
  },
  { 
    id: '3', 
    title: 'Integración del Poder', 
    iconName: 'Power',
    description: 'Cuando aceptas los recursos que se mantenían en tu “sombra”, te amplificas como individuo y accedes al equilibrío interno que tanto anhelas.'
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    name: "Rodrigo Vargas",
    role: "Personal Trainer",
    image: getImageUrl("rodrigo-vargas"),
    quote: "No es la típica terapia donde solo hablas. Es una experiencia diferente que no te esperas. Pepe me hizo darme cuenta de patrones inconscientes y entender su origen real. Recomendado ampliamente si buscas mejorar tu vida.",
    impact: "Consciencia Inmediata"
  },
  {
    id: 2,
    name: "Gabriela D.",
    role: "Interiorista",
    image: getImageUrl("gabriela-d"),
    quote: "Pepe me ayudó a ver que forzaba un camino ajeno. Al redirigir mi energía hacia mi felicidad, las oportunidades reales aparecieron. Hoy soy remunerada por lo que amo hacer.",
    impact: "Propósito Real"
  },
  {
    id: 3,
    name: "Martha Parra",
    role: "Diseñadora Gráfica",
    image: getImageUrl("martha-parra"),
    quote: "Pasé por un duelo largo y a pesar de haber tomado terapia aún entraba en depresión constantemente, finalmente Pepe me ayudó a abrazar mi dolor, aprender de él y dejarlo ir. Hoy me siento plena y estoy muy agradecida.",
    impact: "Plenitud Interior"
  },
  {
      id: 4,
      name: "J.P. Rojo",
      role: "Empresario",
      image: getImageUrl("jp-rojo"),
      quote: "Pepe creó el ángulo correcto para ver lo que antes me dolía. Con esa nueva perspectiva, transformé el conflicto en herramientas para mejorar mi vida. Poco a poco, trabajo para expandir esta nueva visión.",
      impact: "Visión Expandida"
  },
  {
      id: 5,
      name: "Diana A.",
      role: "Consultante",
      image: getImageUrl("diana-a"),
      quote: "Entré sin saber qué esperar y salí con una claridad increíble. Me sentí escuchada y contenida. Pepe te ayuda a mirar tu historia desde otra perspectiva y soltar lo que ya no corresponde cargar. Definitivamente sí te transforma.",
      impact: "Claridad Reveladora"
  }
];
