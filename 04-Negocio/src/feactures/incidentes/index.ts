export * from './dtos/incidenteDto.js';
export * from './interfaces/interfaces.js';
export * from './types/incidentes.js';

export interface TicketIncidente {
  id: string;
  nombreUsuario: string;
  opcion: string;
  descripcion: string;
  prioridad: 'Baja' | 'Media' | 'Alta';
  solucion: string;
  tiempoEstimadoMinutos: number;
  fechaCreacion: string;
}

export const opcionesIncidente = [
  'Una computadora no funciona',
  'El internet es lento',
  'Uno de los periféricos no funciona',
  'Otro problema',
];

const solucionesBase: Record<number, string> = {
  1: 'Reinicie la computadora y verifique que el cable de alimentación esté conectado.',
  2: 'Revise el router, reinicie la conexión y confirme la velocidad con el proveedor.',
  3: 'Verifique el cable, el puerto USB o la batería del periférico y vuelva a conectarlo.',
};

const solucionesAleatorias = [
  'Revise los cables y vuelva a iniciar el equipo.',
  'Pruebe otra salida o puerto y confirme la configuración.',
  'Actualice el driver y valide el estado del sistema.',
  'Reinicie los servicios y haga una prueba de conectividad.',
];

const prioridadAleatoria = (): 'Baja' | 'Media' | 'Alta' => {
  const prioridades: Array<'Baja' | 'Media' | 'Alta'> = ['Baja', 'Media', 'Alta'];
  const indice = Math.floor(Math.random() * prioridades.length);
  return prioridades[indice] ?? 'Media';
};

const tiempoAleatorio = (min: number, max: number): number =>
  Math.floor(Math.random() * (max - min + 1)) + min;

export const crearTicket = (nombreUsuario: string, opcion: number, detalle?: string): TicketIncidente => {
  const descripcionBase = opcionesIncidente[opcion - 1] ?? 'Otro problema';
  const descripcion = opcion === 4 && detalle && detalle.trim().length > 0
    ? detalle.trim()
    : descripcionBase;
  const esOtro = opcion === 4;
  const prioridad = esOtro ? prioridadAleatoria() : (opcion === 1 ? 'Alta' : opcion === 2 ? 'Media' : 'Baja');
  const solucionAleatoria = solucionesAleatorias[Math.floor(Math.random() * solucionesAleatorias.length)] ?? 'Se asignará una solución personalizada.';
  const solucion = esOtro
    ? solucionAleatoria
    : solucionesBase[opcion] ?? 'Se asignará una solución personalizada.';
  const tiempoEstimadoMinutos = esOtro ? tiempoAleatorio(10, 45) : (opcion === 1 ? 30 : opcion === 2 ? 25 : 20);

  return {
    id: `TICKET-${Date.now()}`,
    nombreUsuario,
    opcion: descripcion,
    descripcion,
    prioridad,
    solucion,
    tiempoEstimadoMinutos,
    fechaCreacion: new Date().toLocaleString('es-ES'),
  };
};

export const mostrarTicket = (ticket: TicketIncidente): void => {
  console.log('                                            ');
  console.log('           TICKET GENERADO');
  console.log('                                            ');
  console.log(`ID: ${ticket.id}`);
  console.log(`Usuario: ${ticket.nombreUsuario}`);
  console.log(`Incidente: ${ticket.opcion}`);
  console.log(`Prioridad: ${ticket.prioridad}`);
  console.log(`Tiempo estimado: ${ticket.tiempoEstimadoMinutos} minutos`);
  console.log(`Fecha: ${ticket.fechaCreacion}`);
  console.log(`Solución: ${ticket.solucion}`);
  console.log('\nLista de soluciones aleatorias:');
  solucionesAleatorias.forEach((item, index) => {
    console.log(`  ${index + 1}. ${item}`);
  });
  console.log('                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         ```````````\n');
};
