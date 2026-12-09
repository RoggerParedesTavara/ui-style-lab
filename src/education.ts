import type { KitId } from './kits'

export type Source = {
  id: string
  title: string
  author: string
  year: string
  kind: string
  note: string
  url: string
}

export const sources: Source[] = [
  { id: 'flat-nng', title: 'Flat Design: Its Origins, Its Problems, and Why Flat 2.0 Is Better for Users', author: 'Nielsen Norman Group', year: '2017', kind: 'Artículo de práctica UX', note: 'Repasa pistas de interacción en interfaces planas y advierte sobre controles con señales visuales débiles.', url: 'https://www.nngroup.com/articles/flat-design/' },
  { id: 'skeuo-study', title: 'A Comparative Study of Skeuomorphic and Flat Design from a UX Perspective', author: 'K. Spiliotopoulos, M. Rigou y S. Sirmakessis', year: '2018', kind: 'Estudio comparativo revisado por pares', note: 'Compara alternativas funcionalmente equivalentes; sus resultados corresponden a las tareas y participantes estudiados.', url: 'https://www.mdpi.com/2414-4088/2/2/31' },
  { id: 'neumo-ixdf', title: 'What Is Neumorphism?', author: 'Interaction Design Foundation', year: 'Actualización continua', kind: 'Recurso educativo', note: 'Describe superficies suaves, sombras cercanas y el riesgo de bajo contraste asociado al estilo.', url: 'https://ixdf.org/literature/topics/neumorphism' },
  { id: 'glass-study', title: 'A Fundamental Study on the Optimization of Graphical User Interface Design Using Glassmorphism', author: 'Mana Ohashi y Hiroto Inoue', year: '2026', kind: 'Short paper / informe técnico IEICE', note: 'Estudia blur, opacidad y frecuencia espacial del fondo; el efecto percibido depende de la combinación de esos factores.', url: 'https://ken.ieice.org/ken/paper/20260316NcsO/eng/' },
  { id: 'glass-ixdf', title: 'Glassmorphism', author: 'Interaction Design Foundation', year: 'Actualización continua', kind: 'Recurso educativo', note: 'Resume transparencia, bordes claros y capas; recomienda cuidar la legibilidad sobre el fondo.', url: 'https://ixdf.org/literature/topics/glassmorphism' },
  { id: 'brutal-nng', title: 'Neobrutalism: Definition and Best Practices', author: 'Hayat Sheikh, Nielsen Norman Group', year: '2025', kind: 'Artículo de práctica UX', note: 'Describe bloques, colores fuertes y bordes gruesos; sugiere equilibrar el estilo con legibilidad y accesibilidad.', url: 'https://www.nngroup.com/articles/neobrutalism/' },
  { id: 'wcag-contrast', title: 'Understanding Success Criterion 1.4.3: Contrast (Minimum)', author: 'W3C Web Accessibility Initiative', year: 'WCAG 2.2', kind: 'Guía normativa explicativa', note: 'Referencia para evaluar contraste de texto: 4.5:1 para texto común y 3:1 para texto grande.', url: 'https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html' },
]

export const sourcesByKit: Record<KitId, string[]> = {
  flat: ['flat-nng', 'skeuo-study', 'wcag-contrast'],
  skeuo: ['skeuo-study', 'flat-nng', 'wcag-contrast'],
  neumo: ['neumo-ixdf', 'wcag-contrast'],
  glass: ['glass-ixdf', 'glass-study', 'wcag-contrast'],
  brutal: ['brutal-nng', 'wcag-contrast'],
}

export const sourcesByComponent: Record<string, string[]> = {
  balance: ['wcag-contrast'],
  button: ['flat-nng', 'wcag-contrast'],
  field: ['wcag-contrast'],
  category: ['wcag-contrast'],
  notice: ['wcag-contrast'],
  activity: ['flat-nng'],
}
