/**
 * 6. JUEGO DE CARTAS
 *
 * Hardcode del enunciado:
 *   Juan  → [1, 3, 4] → 8  pts
 *   José  → [5, 4, 5] → 14 pts
 *   Rosa  → [9, 9, 9] → 27 pts
 *
 * Reporte ORIGINAL:
 *   a) Puntuación de cada participante
 *   b) Nombre del ganador
 *   c) Porcentaje de jugadores con menos de 10 puntos
 *
 * Reporte ADICIONAL:
 *   > Cantidad de registros procesados: N
 *   > El último jugador es: XXXX
 *   > Nombres con puntuación superior al último: YYY1, YYY2, ...
 *   > Métodos de ARRAYS usados: forEach, map, filter, reduce, join
 */

import Cl_mJuego   from "../models/Cl_mJuego.js";
import Cl_mJugador from "../models/Cl_mJugador.js";
import { I_vJuego } from "../interfaces/I_vJuego.js";
import Cl_cJugador from "./Cl_cJugador.js";

export default class Cl_cJuego {
    private mJuego:  Cl_mJuego = new Cl_mJuego();
    private vJuego:  I_vJuego;
    private cJugador: Cl_cJugador;

    constructor(vistaJuego: I_vJuego, controladorJugador: Cl_cJugador) {
        this.vJuego   = vistaJuego;
        this.cJugador = controladorJugador;

        this.vJuego.onNuevoJugador(() => this.procesarJugador());

        // Carga hardcoded y reporta todo de una vez
        this.cargarHardcode();
    }

    // ── HARDCODED ──────────────────────────────────────────────────────────────
    private cargarHardcode(): void {
        const registros: { nombre: string; cartas: number[] }[] = [
            { nombre: "Juan", cartas: [1, 3, 4] },   // puntuación: 8
            { nombre: "José", cartas: [5, 4, 5] },   // puntuación: 14
            { nombre: "Rosa", cartas: [9, 9, 9] },   // puntuación: 27  ← último
        ];

        // forEach + arrow function para poblar el modelo
        registros.forEach((datos) =>
            this.mJuego.procesarJugador(new Cl_mJugador(datos))
        );

        this.actualizarVista();
    }

    // ── FLUJO INTERACTIVO (botón "Agregar jugador") ────────────────────────────
    private procesarJugador(): void {
        this.cJugador.solicitarJugador((jugador) => {
            if (jugador !== null) {
                this.mJuego.procesarJugador(jugador);
                this.actualizarVista();
            }
        });
    }

    // ── REPORTE COMPLETO (original + adicional) ────────────────────────────────
    private actualizarVista(): void {
        // a) Puntuación de cada participante: map + join
        const puntuaciones = this.mJuego
            .getJugadores()
            .map(
                (j) =>
                    `El participante <strong>${j.nombre}</strong> tiene una puntuación de ${j.puntuacion}`
            )
            .join("<br>");

        const ultimo = this.mJuego.getUltimo();

        this.vJuego.reportar({
            // ── Originales ──
            puntuaciones,
            ganador:             this.mJuego.obtenerGanador(),
            porcentajeMenorDiez: this.mJuego.porcentajeMenorDiez(),
            // ── Adicionales ──
            cantidad:            this.mJuego.getCantidad(),
            ultimo:              `${ultimo.nombre} (${ultimo.calcularPuntuacion()} pts)`,
            superioresAlUltimo:  this.mJuego.getNombresSuperioresAlUltimo(),
            metodosUsados:       "forEach, map, filter, reduce, join",
        });
    }
}
