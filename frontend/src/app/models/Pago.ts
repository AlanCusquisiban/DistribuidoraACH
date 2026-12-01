import { Venta } from './Venta';

export interface Pago {
    idPago: number,
    venta: Venta,
    metodoPago: string,
    codigoOperacion: string,
    monto: number,
    estadoPago: string
}
