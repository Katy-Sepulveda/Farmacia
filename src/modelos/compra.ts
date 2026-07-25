export enum EstadoCompras{
    PENDIENTE = "PENDIENTE",
    PAGADO = "PAGADO",
    ENVIADO = "ENVIADO",
    ENTREGADO = "ENTREGADO",
    CANCELADO = "CANCELADO",
}


export interface Compra {
    id: string;
    estado: EstadoCompras;
    fecha: Date;
    time?: string;
    total: number;
    medicamentos: string;
    cantidadMecamentos: number;
}
