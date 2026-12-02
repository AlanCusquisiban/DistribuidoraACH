export interface TextoEscolar {
    idTexto: number,
    codigoProducto?: string,
    codigoSunat?: string,
    titulo: string,
    editorial: string,
    nivel: string,
    unidadMedida?: string,
    precioBase: number,
    tipoAfectacionIgv?: string,
    estado: number
}