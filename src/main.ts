import{ Compra, EstadoCompras}from './modelos/compra';


const compra: Compra [] = [
  {
    id: '1',
    estado: EstadoCompras.PENDIENTE,
    fecha: new Date('2026-08-02'),
    total: 100,
    medicamentos: 'Paracetamol',
    cantidadMecamentos: 1,
    },
  {
    id: '2',
    estado: EstadoCompras.PAGADO,
    fecha: new Date('2026-08-03'),
    total: 200,
    medicamentos: 'Ibuprofeno',
    cantidadMecamentos: 2,
  },
];