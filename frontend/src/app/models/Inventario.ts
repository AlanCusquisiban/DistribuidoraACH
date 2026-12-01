import { TextoEscolar } from './TextoEscolar';

export interface Inventario {
    idInventario: number,
    texto: TextoEscolar,
    tipoAlmacen: string,
    stockActual: number,
    ultimaActualizacion: string
}
