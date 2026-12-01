import { InstitucionEducativa } from './InstitucionEducativa';

export interface FeriaEscolar {
    idFeria: number,
    colegio: InstitucionEducativa,
    nombreFeria: string,
    fechaInicio: string,
    fechaFin: string,
    estado: string
}
