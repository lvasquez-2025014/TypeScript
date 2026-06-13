import type { Incidente } from "../interfaces/interfaces.js";

export type CreateIncidenteDTO = Omit<Incidente, 'id' | 'fechaCreacion'>;


export type UpdateIncidenteDTO = Partial<CreateIncidenteDTO>;