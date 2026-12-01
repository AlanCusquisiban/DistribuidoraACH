import { TextoEscolar } from './TextoEscolar';
import { Venta } from './Venta';

export interface DetalleVenta {
    idDetalle: number,
    venta: Venta,
    texto: TextoEscolar,
    cantidad: number,
    precioUnitario: number,
    subtotal: number
}
