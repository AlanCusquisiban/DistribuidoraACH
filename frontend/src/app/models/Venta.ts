import { InstitucionEducativa } from './InstitucionEducativa';
import { Usuario } from './Usuario';

export interface Venta {
    idVenta: number,
    colegio: InstitucionEducativa,
    usuario: Usuario,
    fechaVenta: string,
    montoTotal: number,
    estadoVenta: string
}
