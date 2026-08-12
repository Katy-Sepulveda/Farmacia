# Plan de CSS general para la farmacia

## Objetivo

Construir `src/styles/global.css` con una apariencia de farmacia limpia y confiable, usando tonos celestes y azules. El plan sigue principios de Bootstrap —mobile-first, componentes consistentes, estados claros y una base reutilizable— sin instalar Bootstrap ni cambiar las clases e identificadores existentes.

## Alcance actual

El CSS se basará en los selectores que ya produce el proyecto:

| Selector | Uso actual | Rol visual propuesto |
| --- | --- | --- |
| `#app` | Contenedor raíz | Equivalente a un `.container`: ancho máximo, centrado y espaciado. |
| `#app > h1` | Título desde `main.ts` | Encabezado principal de catálogo. |
| `#app > p` | Descripción desde `main.ts` | Texto introductorio secundario. |
| `#app > ul` | Lista actual de medicamentos | Grilla responsive del catálogo. |
| `#app > ul > li` | Ítem de la lista | Card temporal del medicamento. |
| `.sales-banner` | Banner promocional | Bloque destacado con celeste y azul. |
| `.sales-banner-content` | Contenido del banner | Layout interno responsive. |
| `.buy-button` | Acción del banner | Botón primario de compra. |
| `.button` | Acción de reintento | Botón secundario/primario reutilizable. |
| `.error-view` | Vista de error | Alerta de error legible. |
| `.error-title`, `.error-text` | Contenido del error | Jerarquía de mensaje. |
| `.out-of-stock-view` | Vista sin stock | Alerta informativa. |
| `.out-of-stock-text` | Texto sin stock | Mensaje semántico visible. |

## Principios de implementación

1. Usar `#app` como único contenedor principal y limitar los selectores globales a este contexto.
2. Tratar `.button` y `.buy-button` como una única familia de botones, igual que `.btn` en Bootstrap.
3. Crear estados con pseudo-clases existentes: `:hover`, `:focus-visible`, `:active` y `:disabled`; no inventar clases de estado innecesarias.
4. Usar variables CSS para color, espaciado, bordes y sombras; no repetir valores hardcodeados.
5. Diseñar primero para móvil y dejar que la grilla crezca con `auto-fit`.
6. Mantener el rojo, verde y ámbar solo para estados semánticos, siempre acompañados de texto.

## Etapa 1 — Base y tokens en `global.css`

Definir capas y variables al inicio del archivo:

```css
@layer reset, base, components, utilities;

@layer reset {
  *,
  *::before,
  *::after {
    box-sizing: border-box;
  }

  body {
    margin: 0;
  }
}

@layer base {
  :root {
    --color-bg: #f4faff;
    --color-surface: #ffffff;
    --color-surface-muted: #eaf6ff;
    --color-primary: #0b5cad;
    --color-primary-dark: #063b78;
    --color-text: #102a43;
    --color-text-muted: #486581;
    --color-border: #c9dff0;
    --color-success: #16794a;
    --color-warning: #9a6700;
    --color-danger: #b42318;

    --space-2: 0.5rem;
    --space-3: 0.75rem;
    --space-4: 1rem;
    --space-6: 1.5rem;
    --space-8: 2rem;
    --radius-sm: 0.5rem;
    --radius-md: 0.75rem;
    --radius-lg: 1rem;
    --shadow-sm: 0 1px 3px rgb(16 42 67 / 12%);
  }
}
```

En la misma capa base:

- Aplicar `background: var(--color-bg)` y `color: var(--color-text)` al `body`.
- Usar tipografía de sistema: `ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif`.
- Definir imágenes como bloques responsivos mediante `max-width: 100%` y `display: block`.
- Crear un foco visible azul con `:focus-visible`.
- Respetar `prefers-reduced-motion` para eliminar transiciones no esenciales.

## Etapa 2 — Contenedor y encabezado existentes

Usar exclusivamente los selectores disponibles:

```css
#app {
  width: min(100% - 2rem, 72rem);
  margin-inline: auto;
  padding-block: clamp(1.5rem, 4vw, 3rem);
}

#app > h1 {
  margin: 0;
  color: var(--color-primary-dark);
  font-size: clamp(2rem, 5vw, 3rem);
  line-height: 1.15;
}

#app > p {
  margin: var(--space-2) 0 0;
  color: var(--color-text-muted);
}
```

No aplicar reglas globales a `h1` o `p`: el alcance mediante `#app` evita modificar el banner y las vistas de estado de forma accidental.

## Etapa 3 — Catálogo actual sin agregar clases

Mientras `main.ts` genere un `<ul>` con `<li>`, convertirlo en una grilla de cards usando selectores estructurales acotados:

```css
#app > ul {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(16rem, 1fr));
  gap: var(--space-6);
  margin: var(--space-8) 0 0;
  padding: 0;
  list-style: none;
}

#app > ul > li {
  min-width: 0;
  padding: var(--space-4);
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-sm);
  color: var(--color-text);
}
```

Esto permite que la lista actual tenga una presentación tipo card. Hay una limitación importante: hoy la URL de la imagen se imprime como texto en cada `<li>`. CSS no puede convertir ese texto en una imagen; cuando `MedicationsCard.ts` genere un `<img>`, se podrán aplicar estilos de imagen reales.

## Etapa 4 — Banner de venta

Estilizar el banner con los selectores existentes:

```css
.sales-banner {
  margin-block: var(--space-8);
  padding: clamp(1rem, 3vw, 2rem);
  background: var(--color-surface-muted);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
}

.sales-banner-content {
  display: grid;
  gap: var(--space-4);
  align-items: center;
}

.sales-banner-content img {
  width: min(100%, 16rem);
  max-height: 14rem;
  margin-inline: auto;
  object-fit: contain;
}

@media (min-width: 48rem) {
  .sales-banner-content {
    grid-template-columns: 1fr auto;
  }
}
```

El banner debe resaltar una oferta sin competir con el catálogo: fondo celeste, texto azul oscuro y botón principal azul.

## Etapa 5 — Botones reutilizando `.button` y `.buy-button`

Aplicar reglas compartidas a las dos clases existentes:

```css
.button,
.buy-button {
  min-height: 2.75rem;
  padding: 0.75rem 1rem;
  border: 0;
  border-radius: var(--radius-sm);
  background: var(--color-primary);
  color: #ffffff;
  font: inherit;
  font-weight: 700;
  cursor: pointer;
  transition: background-color 160ms ease, transform 160ms ease;
}

.button:hover,
.buy-button:hover {
  background: var(--color-primary-dark);
}

.button:focus-visible,
.buy-button:focus-visible {
  outline: 3px solid var(--color-primary);
  outline-offset: 3px;
}

.button:disabled,
.buy-button:disabled {
  background: #dce8f2;
  color: var(--color-text-muted);
  cursor: not-allowed;
}
```

El tamaño mínimo de 44 px ayuda a que las acciones sean cómodas en pantallas táctiles.

## Etapa 6 — Vistas de error y stock

| Componente | Estilo propuesto |
| --- | --- |
| `.error-view` | Panel blanco con borde sutil rojo, radio medio y espaciado interno. |
| `.error-title` | Título en rojo oscuro, claro y conciso. |
| `.error-text` | Texto secundario, con contraste suficiente. |
| `.out-of-stock-view` | Panel o badge de fondo suave, no una pantalla roja dominante. |
| `.out-of-stock-text` | Texto visible con color de error; conserva el `role="alert"` existente. |

La comunicación debe ser directa: “Producto agotado” o “No se pudo cargar el carrito”. El color complementa el mensaje, pero no lo sustituye.

## Etapa 7 — Responsive y accesibilidad

- Mantener una columna en móvil y dejar que `auto-fit` cree más columnas al aumentar el ancho.
- Evitar anchos y alturas fijos en el contenido textual.
- Dejar que los botones ocupen el ancho disponible en móvil si es necesario.
- No ocultar el foco de teclado.
- Verificar contraste, navegación con teclado y zoom al 200 %.
- Comprobar que las animaciones no se reproduzcan para usuarios con reducción de movimiento.

## Evolución prevista de `MedicationsCard`

`src/components/MedicationsCard/MedicationsCard.ts` todavía no genera HTML ni clases. La lista actual se puede estilizar con `#app > ul > li`, pero una tarjeta completa requerirá una clase raíz propia, por ejemplo `.medication-card`, para no depender de selectores estructurales de forma permanente.

La migración recomendada es gradual:

1. Aplicar este CSS general a los selectores existentes.
2. Implementar el componente de tarjeta con estructura semántica e imagen real.
3. Mover los estilos de tarjeta a `MedicationsCard.css`.
4. Conservar `#app`, `.button`, `.buy-button`, `.sales-banner` y las vistas de estado como fundamentos compartidos.

## Criterios de aceptación

- No se agregan dependencias ni se instala Bootstrap.
- El CSS funciona con las clases e identificadores actuales.
- El fondo general es celeste suave y las acciones son azules.
- La lista actual se visualiza como una grilla responsive de superficies blancas.
- Botones, errores y avisos de stock comparten una jerarquía visual consistente.
- Los estados siguen siendo comprensibles sin depender exclusivamente del color.
