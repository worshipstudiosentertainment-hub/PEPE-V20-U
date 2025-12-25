'use server';
/**
 * @fileOverview AI flow to decode a user-provided conflicto or emotion into its potential biological meaning.
 *
 * - decodeUserSymptom - A function that accepts a conflicto and returns a decoded interpretation.
 * - DecodeUserSymptomInput - The input type for the decodeUserSymptom function.
 * - DecodeUserSymptomOutput - The return type for the decodeUserSymptom function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const DecodeUserSymptomInputSchema = z.object({
  conflicto: z.string().describe('The conflicto or emotion the user is experiencing.'),
});
export type DecodeUserSymptomInput = z.infer<typeof DecodeUserSymptomInputSchema>;

const DecodeUserSymptomOutputSchema = z.object({
  title: z.string().describe('The decoded title of the conflicto.'),
  core: z.string().describe('The core insight into the conflicto.'),
  hook: z.string().describe('A motivating hook related to the conflicto.'),
  badge: z.string().describe('A badge or label related to the conflicto.'),
});
export type DecodeUserSymptomOutput = z.infer<typeof DecodeUserSymptomOutputSchema> & { whatsappUrl: string };


export async function decodeUserSymptom(input: DecodeUserSymptomInput): Promise<DecodeUserSymptomOutput> {
  return decodeUserSymptomFlow(input);
}

const decodeUserSymptomPrompt = ai.definePrompt({
  name: 'decodeUserSymptomPrompt',
  input: {schema: DecodeUserSymptomInputSchema},
  output: {schema: DecodeUserSymptomOutputSchema},
  prompt: `Given the following conflicto or emotion, provide a decoded interpretation of its potential biological meaning.

Conflicto: {{{conflicto}}}

Provide the response as a JSON object with the following keys and descriptions:

- title: The decoded title of the conflicto.
- core: The core insight into the conflicto.
- hook: A motivating hook related to the conflicto.
- badge: A badge or label related to the conflicto.


Based on the input conflicto, here are potential matching titles, core insights, hooks and whatsapp URL parameters (waConflict):

If the input conflicto matches keywords like ansiedad, estres, estrés, miedo, pánico, futuro, preocupaci, or nervio:
  - title: "Ilusión de Control"
  - core: "La ansiedad es tu mente mintiéndote, diciéndote que estás en peligro para mantenerte pequeño. No es protección, es una cárcel mental que tú mismo has construido."
  - hook: "La paz no se encuentra controlando el exterior, sino dominando tu interior. Rompe el ciclo ahora."
  - badge: "Sistema en Alerta"

Else if the input conflicto matches keywords like pareja, amor, relacion, novi, esposo, soledad, celos, infidelidad, or separaci:
  - title: "Resonancia Inversa"
  - core: "Nadie te hace nada; todo te lo haces a ti mismo a través del otro. Tu pareja es el espejo exacto de cómo te tratas a ti mismo en tu inconsciente."
  - hook: "Deja de mendigar afuera lo que te niegas adentro. Conviértete en la persona que quieres atraer."
  - badge: "Patrón Repetitivo"

Else if the input conflicto matches keywords like trabajo, dinero, jefe, éxito, fracaso, profesi, abundancia, or econom:
  - title: "Conflicto de Valor"
  - core: "Tu cuenta bancaria es un reflejo directo de tu permiso interno para recibir. Estás operando con un 'programa de escasez' heredado que limita tu expansión."
  - hook: "El dinero no sigue al esfuerzo, sigue a la consciencia. Reprograma tu valor y la realidad te seguirá."
  - badge: "Bloqueo Activo"

Otherwise, use these defaults:
  - title: "Fuga de Energía"
  - core: "Esta situación no es el problema real, es el síntoma de una incoherencia interna. Tu cerebro está gastando recursos vitales intentando sostener una 'verdad' que ya no te sirve."
  - hook: "Tu biología te está pidiendo a gritos una actualización. ¿Vas a seguir ignorando la señal o vas a tomar el control?"
  - badge: "Análisis Prioritario"

Output only the JSON object, do not add any other text.
`,
});

const decodeUserSymptomFlow = ai.defineFlow(
  {
    name: 'decodeUserSymptomFlow',
    inputSchema: DecodeUserSymptomInputSchema,
    outputSchema: DecodeUserSymptomOutputSchema.extend({ whatsappUrl: z.string() }),
  },
  async input => {
    const waNumber = '523331155895';
    const {output} = await decodeUserSymptomPrompt(input);
    const {title, core, hook, badge} = output!;

    let waConflict = 'Incoherencia Vital'; // Default value
    if (input.conflicto.match(/ansiedad|estres|estrés|miedo|pánico|futuro|preocupaci|nervio/i)) {
      waConflict = 'Desactivar Ansiedad';
    } else if (input.conflicto.match(/pareja|amor|relacion|novi|espos|soledad|celos|infidelidad|separaci/i)) {
      waConflict = 'Sanar Vínculos';
    } else if (input.conflicto.match(/trabajo|dinero|jefe|éxito|fracaso|profesi|abundancia|econom/i)) {
      waConflict = 'Desbloqueo Económico';
    }

    const waMessage = encodeURIComponent(`Hola Pepe, mi escaneo reveló: *${title.toUpperCase()}* (${input.conflicto}). Necesito la sesión para *${waConflict.toUpperCase()}*.`);
    const whatsappUrl = `https://wa.me/${waNumber}?text=${waMessage}`;

    return {
      title,
      core,
      hook,
      badge,
      whatsappUrl,
    };
  }
);
