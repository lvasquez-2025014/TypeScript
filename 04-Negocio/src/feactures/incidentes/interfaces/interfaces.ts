import type { Prioridad, EstadoIncidente } from "../types/incidentes.js";

export interface Incidente{
    readonly id: string;
    titulo: string;
    descripcion: string,
    reportadoPor: string,
    prioridad: Prioridad,
    estado: EstadoIncidente,
    fechaCreacion: Date;
}

