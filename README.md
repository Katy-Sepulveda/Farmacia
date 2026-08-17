# Farmacia Frontend

Frontend de una farmacia que muestra un catálogo de medicamentos, ofertas destacadas y un formulario para alertas de promociones.

## Descripción

Este proyecto está desarrollado con TypeScript y Vite para simular una tienda farmacéutica moderna. Carga medicamentos desde un archivo JSON, renderiza tarjetas con información del producto, muestra un banner de oferta y permite enviar un formulario de solicitud de información por correo.

## Funcionalidades

- Catálogo de medicamentos con imagen, precio, disponibilidad y detalle.
- Banner promocional con producto destacado.
- Formulario de alerta de ofertas.
- Validación de nombre y correo electrónico.
- Mensaje de éxito tras enviar el formulario.
- Estilo visual con enfoque farmacéutico usando Tailwind CSS y CSS propio.

## Estructura del proyecto

```text
farmacia-frontend/
├── index.html
├── package.json
├── tsconfig.json
├── public/
│   └── data/
│       └── medications.json
├── src/
│   ├── components/
│   │   ├── LoadingSkeleton/
│   │   ├── MedicationsCard/
│   │   ├── OfferAlert/
│   │   ├── SalesBanner/
│   │   └── StateViews/
│   ├── config/
│   │   └── app.config.ts
│   ├── models/
│   │   ├── Purchase.models.ts
│   │   └── index.ts
│   ├── services/
│   │   └── medication.service.ts
│   ├── styles/
│   │   └── global.css
│   ├── utils/
│   ├── views/
│   │   └── MedicationBoard.view.ts
│   └── main.ts
├── tests/
├── README.md
└── vite.config.*
```

## Tecnologías usadas

- TypeScript
- Vite
- HTML
- CSS
- Tailwind CSS
- Bootstrap Icons
- Bootstrap

## Scripts disponibles

```bash
npm install
npm run dev
npm run build
npm run preview
```

## Cómo ejecutar

1. Instala las dependencias:

```bash
npm install
```

2. Inicia el entorno de desarrollo:

```bash
npm run dev
```

3. Abre la URL indicada por Vite, normalmente:

```text
http://localhost:5173
```

## Datos del proyecto

Los medicamentos se cargan desde:

- `public/data/medications.json`

El servicio responsable de consultar la información está en:

- `src/services/medication.service.ts`

## Modelo principal

El modelo de medicamentos se define en:

- `src/models/Purchase.models.ts`

Incluye propiedades como:

- nombre del medicamento
- principio activo
- dosis
- presentación
- precio
- disponibilidad
- fecha de expiración
- estado de compra

## Observaciones

El proyecto está pensado como una base visual y funcional para una farmacia online, con posibilidad de ampliarse con:

- carrito de compras
- filtros por categoría o precio
- búsqueda por medicamento
- backend real
- autenticación de usuarios

