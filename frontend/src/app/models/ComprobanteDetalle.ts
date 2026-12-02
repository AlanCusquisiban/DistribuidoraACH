export interface ComprobanteDetalle {
    idComprobanteDetalle: number,
    orden: number,
    unidadMedida: string,
    cantidad: number,
    codigoProducto: string,
    descripcion: string,
    valorUnitario: number,
    precioUnitario: number,
    tipoAfectacionIgv: string,
    igvItem: number,
    valorVentaItem: number,
    totalItem: number
}