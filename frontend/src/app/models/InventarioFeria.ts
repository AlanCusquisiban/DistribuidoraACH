import { FeriaEscolar } from './FeriaEscolar';
import { TextoEscolar } from './TextoEscolar';

export interface InventarioFeria {
    idInventarioFeria: number,
    feria: FeriaEscolar,
    texto: TextoEscolar,
    stockActual: number
}
