import { Usuario } from './Usuario';

export interface CajaDiaria {
    idCaja: number,
    usuario: Usuario,
    fechaCierre: string,
    totalEfectivoDeclarado: number,
    totalDigitalCalculado: number,
    totalGeneral: number,
    descuadre: number,
    estadoCaja: string
}
