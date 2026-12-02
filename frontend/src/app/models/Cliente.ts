export interface SunatTipoDocumento {
    codigo: string,
    descripcion: string,
    abreviatura: string,
    longitud: number,
    estado: number
}

export interface Cliente {
    idCliente: number,
    tipoDocumento: SunatTipoDocumento,
    numeroDocumento: string,
    nombreRazonSocial: string,
    direccion: string,
    ubigeo: string,
    correo: string,
    telefono: string,
    estado: number
}