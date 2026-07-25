# Farmacia Frontend

Proyecto frontend de ejemplo para una farmacia que muestra una lista de compras usando TypeScript y Vite.

## Descripción

Este proyecto es un frontend básico que carga datos de compras en memoria y los prepara para mostrarse en la aplicación. Está pensado como una base para construir una interfaz más completa de farmacia.

## Estructura del proyecto

- `index.html` - Página principal que carga el archivo `src/main.ts`.
- `package.json` - Configuración de scripts y dependencias del proyecto.
- `tsconfig.json` - Configuración de TypeScript.
- `src/main.ts` - Entrada del frontend donde se define y manipula la lista de compras.
- `src/style.css` - Estilos globales del proyecto.
- `src/modelos/compra.ts` - Modelo `Compra` y enum `EstadoCompras`.

## Estructura detallada

```
farmacia-frontend/
├── index.html
├── package.json
├── tsconfig.json
├── public/
├── src/
│   ├── main.ts
│   ├── style.css
│   └── modelos/
│       └── compra.ts
```

## Tecnologías usadas

- TypeScript
- Vite
- HTML
- CSS

## Scripts disponibles

- `npm run dev` - Ejecuta el servidor de desarrollo de Vite.
- `npm run build` - Compila el proyecto con TypeScript y construye el bundle de producción.
- `npm run preview` - Previsualiza el build de producción.

## Instalación y ejecución

1. Abre una terminal en la carpeta del proyecto.
2. Ejecuta:

```bash
npm install
```

3. Inicia el servidor de desarrollo:

```bash
npm run dev
```

4. Abre la URL que indique Vite (por defecto `http://localhost:5173`).

## Contenido principal

- `src/main.ts` contiene la lista de compras de ejemplo (`compraList`) y la lógica para generar el contenido del frontend.
- `src/modelos/compra.ts` define el tipo `Compra` y el enum `EstadoCompras` con estados como `PENDIENTE`, `PAGADO`, `ENVIADO`, `ENTREGADO` y `CANCELADO`.

## Cómo ampliar el proyecto

- Agregar renderizado dinámico al DOM para mostrar `compraList`.
- Crear componentes o funciones para filtrar compras por estado.
- Añadir formularios para crear, editar o eliminar compras.
- Conectar con una API o backend real para persistencia.

