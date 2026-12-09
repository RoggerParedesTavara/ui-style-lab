# Forma — UI Style Lab

Aplicación educativa para explorar cómo cambia una misma interfaz al aplicar distintos lenguajes visuales. La demo financiera usa datos ficticios y no se conecta a cuentas ni servicios externos.

## Ejecutar en local

```sh
npm install
npm run dev
```

Para generar la versión de producción:

```sh
npm run build
npm run preview
```

## GitHub Pages

El workflow `.github/workflows/deploy.yml` compila y despliega el sitio al hacer push a `main` o al iniciarlo manualmente desde GitHub Actions. En el repositorio, configurá **Settings → Pages → Build and deployment → Source → GitHub Actions**. El sitio se publica bajo `/ui-style-lab/`; `GITHUB_PAGES_BASE` se establece solo durante el build de Actions.

## Recorrido disponible

- Cambiar entre flat design, skeuomorphism, neumorphism, glassmorphism y neobrutalismo sin recargar la aplicación.
- Agregar movimientos ficticios con importe, categoría y concepto.
- Seleccionar componentes de la demo para leer su rasgo visual, intención y un punto de accesibilidad o legibilidad para revisar.
- Consultar la ficha del estilo activo, con principios, posibles usos y limitaciones.
- Usar el diseño en pantallas amplias y móviles; la navegación se puede recorrer con teclado y respeta `prefers-reduced-motion`.

## Estructura

- `src/App.tsx`: shell compartido, selector, tarea financiera ficticia, estado e interacciones.
- `src/kits/contract.tsx`: contrato React compartido para botones, campos, selectores, tarjetas, avisos, estados y navegación.
- `src/kits/flat.tsx`: primer kit de referencia, implementado como componentes propios que cumplen ese contrato.
- `src/kits/{skeuo,neumo,glass,brutal}.tsx`: implementaciones de los demás kits; `src/kits/registry.ts` conecta cada estilo con su módulo.
- `src/kits.ts`: datos descriptivos de cada concepto y notas educativas por componente.
- `src/styles.css`: estilos comunes y tratamientos visuales propios por kit.

Los cinco kits comparten la semántica, las acciones y los estados de la tarea. El contenido de estilo y las notas se mantienen separados de esa lógica para facilitar nuevas variantes.
