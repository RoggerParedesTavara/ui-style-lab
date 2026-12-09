export type KitId = 'flat' | 'skeuo' | 'neumo' | 'glass' | 'brutal'

export type Kit = {
  id: KitId
  name: string
  short: string
  descriptor: string
  description: string
  palette: string[]
  form: string
  depth: string
  surface: string
  bestFor: string
  watchOut: string
  accent: string
  className: string
}

export const kits: Kit[] = [
  {
    id: 'flat', name: 'Flat design', short: '01', descriptor: 'Claro y directo',
    description: 'Reduce la interfaz a formas simples, color y jerarquía tipográfica. Cada elemento muestra su función sin imitar objetos del mundo físico.',
    palette: ['#4e6bff', '#dbe3ff', '#18223b'], form: 'Geometría simple', depth: 'Sin relieve', surface: 'Color sólido',
    bestFor: 'Productos que necesitan escanearse rápido y con poco ruido visual.',
    watchOut: 'Sin jerarquía suficiente, las superficies pueden volverse difíciles de distinguir.', accent: '#526bff', className: 'kit-flat',
  },
  {
    id: 'skeuo', name: 'Skeuomorphism', short: '02', descriptor: 'Familiar y táctil',
    description: 'Usa pistas visuales que recuerdan materiales y objetos conocidos: superficies trabajadas, bordes y controles con volumen.',
    palette: ['#388c79', '#c7e4d7', '#244c43'], form: 'Contornos definidos', depth: 'Volumen marcado', surface: 'Material texturado',
    bestFor: 'Acciones nuevas que se benefician de una metáfora reconocible.',
    watchOut: 'El detalle decorativo puede competir con el contenido y elevar el costo de mantenimiento.', accent: '#388c79', className: 'kit-skeuo',
  },
  {
    id: 'neumo', name: 'Neumorphism', short: '03', descriptor: 'Suave y elevado',
    description: 'Hace que los elementos parezcan emerger de la misma superficie a través de sombras suaves y tonos muy cercanos.',
    palette: ['#8064d9', '#ded9f0', '#48405f'], form: 'Curvas amplias', depth: 'Sombras difusas', surface: 'Bajo contraste',
    bestFor: 'Experimentos visuales calmos, con pocos controles y una paleta acotada.',
    watchOut: 'Las sombras suaves pueden borrar límites y reducir la legibilidad de los controles.', accent: '#8064d9', className: 'kit-neumo',
  },
  {
    id: 'glass', name: 'Glassmorphism', short: '04', descriptor: 'Traslúcido y en capas',
    description: 'Superpone paneles translúcidos y difuminados. El fondo participa de la composición y crea una clara sensación de capas.',
    palette: ['#5e78e8', '#dbe6ff', '#343c59'], form: 'Paneles flotantes', depth: 'Capas y blur', surface: 'Translúcida',
    bestFor: 'Escenarios con fondos controlados, color y jerarquía entre capas.',
    watchOut: 'El contraste depende del fondo; cada combinación necesita una revisión propia.', accent: '#647beb', className: 'kit-glass',
  },
  {
    id: 'brutal', name: 'Neobrutalismo', short: '05', descriptor: 'Expresivo y frontal',
    description: 'Combina bloques de color saturado, tipografía fuerte, bordes visibles y sombras duras para una composición deliberada.',
    palette: ['#ee5b35', '#ffe450', '#261b19'], form: 'Bloques geométricos', depth: 'Sombras duras', surface: 'Contraste alto',
    bestFor: 'Marcas y productos con una voz visual expresiva y memorable.',
    watchOut: 'La intensidad necesita ritmo y consistencia para no saturar la tarea principal.', accent: '#ee5b35', className: 'kit-brutal',
  },
]

export const componentNotes: Record<string, { title: string; trait: string; intent: string; risk: string }> = {
  balance: { title: 'Tarjeta de saldo', trait: 'Superficie y profundidad', intent: 'Organiza la cifra principal y su contexto en una sola mirada.', risk: 'El color y el contraste deben mantener legibles los datos secundarios.' },
  button: { title: 'Botón principal', trait: 'Forma y affordance', intent: 'Destaca la acción principal: registrar un gasto ficticio.', risk: 'Su estado de foco debe ser visible además de su estilo en reposo.' },
  field: { title: 'Campo de importe', trait: 'Borde y estado', intent: 'Invita a completar un dato con una etiqueta persistente.', risk: 'El placeholder no debe reemplazar la etiqueta del campo.' },
  category: { title: 'Selector de categoría', trait: 'Control y selección', intent: 'Permite clasificar el movimiento antes de guardarlo.', risk: 'La selección debe comunicarse también sin depender del color.' },
  notice: { title: 'Aviso de presupuesto', trait: 'Color semántico', intent: 'Aporta contexto sobre el presupuesto mensual disponible.', risk: 'Un tono de alerta debe acompañarse de texto claro.' },
  activity: { title: 'Actividad reciente', trait: 'Jerarquía y agrupación', intent: 'Agrupa movimientos por nombre, fecha e importe.', risk: 'Alinear bien los importes facilita comparar valores.' },
}
