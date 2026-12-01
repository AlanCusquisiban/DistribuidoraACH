import { InstitucionEducativa } from './InstitucionEducativa';
import { TextoEscolar } from './TextoEscolar';

export interface ConvenioPrecio {
    idConvenio: number,
    colegio: InstitucionEducativa,
    texto: TextoEscolar,
    precioAcordado: number
}
