import { Cliente } from './Cliente';
import { Venta } from './Venta';

export interface ComprobanteElectronico {
    idComprobante: number,
    venta?: Venta,
    empresa: any,
    cliente: Cliente,
    tipoComprobante: {
        codigo: string,
        descripcion: string,
        abreviatura: string
    },
    serie: string,
    correlativo: number,
    numeroCompleto: string,
    fechaEmision: string,
    moneda: string,
    opGravada: number,
    opExonerada: number,
    opInafecta: number,
    totalIgv: number,
    importeTotal: number,
    comprobanteReferencia?: ComprobanteElectronico,
    motivoNota?: {
        idMotivo: number,
        tipoComprobante: string,
        codigo: string,
        descripcion: string
    },
    sustentoNota?: string,
    estadoSunat: string,
    codigoRespuestaSunat: string,
    mensajeRespuestaSunat: string,
    hashCpe: string,
    fechaRespuestaSunat: string
}