import * as readline from 'readline';
import { crearTicket, mostrarTicket, opcionesIncidente } from './feactures/incidentes/index.js';

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
});

const pregunta = (mensaje: string): Promise<string> => {
    return new Promise((resolve) => {
        rl.question(mensaje, (respuesta) => resolve(respuesta.trim()));
    });
};

const mostrarMenu = (): void => {
    console.log('\n    Sistema de soporte técnico    ');
    console.log('1. ' + opcionesIncidente[0]);
    console.log('2. ' + opcionesIncidente[1]);
    console.log('3. ' + opcionesIncidente[2]);
    console.log('4. ' + opcionesIncidente[3]);
    console.log('5. Salir');
};

const iniciar = async (): Promise<void> => {
    const nombre = await pregunta('Ingrese su nombre: ');

    if (!nombre) {
        console.log('El nombre es obligatorio.');
        rl.close();
        return;
    }

    let continuar = true;

    while (continuar) {
        console.clear();
        console.log(`Bienvenido ${nombre} al sistema de soporte técnico.`);
        mostrarMenu();

        const opcionTexto = await pregunta('\nElija una opción: ');
        const opcion = Number.parseInt(opcionTexto, 10);

        if (Number.isNaN(opcion) || opcion < 1 || opcion > 5) {
            console.log('\nOpción no válida. Intente de nuevo.\n');
            await new Promise((resolve) => setTimeout(resolve, 1000));
            continue;
        }

        if (opcion === 5) {
            console.log('\nGracias por usar el sistema.\n');
            break;
        }

        let detalle: string | undefined;

        if (opcion === 4) {
            detalle = await pregunta('Describe el problema para generar el ticket: ');

            if (!detalle.trim()) {
                console.log('\nDebes describir el problema para continuar.\n');
                await new Promise((resolve) => setTimeout(resolve, 3000));
                continue;
            }
        }

        console.clear();
        const ticket = crearTicket(nombre, opcion, detalle);
        mostrarTicket(ticket);
        continuar = true;
        await new Promise((resolve) => setTimeout(resolve, 3000));
    }

    rl.close();
};

void iniciar();
