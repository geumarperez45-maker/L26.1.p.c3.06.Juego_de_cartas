import Cl_mJugador from "./Cl_mJugador.js";

export default class Cl_mJuego {
    private jugadores: Cl_mJugador[] = [];

    procesarJugador(jugador: Cl_mJugador): void {
        this.jugadores.push(jugador);
    }

    
    getJugadores(): { nombre: string; puntuacion: number }[] {
        return this.jugadores.map((j) => ({
            nombre:     j.nombre,
            puntuacion: j.calcularPuntuacion(),
        }));
    }

  
    obtenerGanador(): string {
        if (this.jugadores.length === 0) return "Sin jugadores";
        return this.jugadores
            .reduce((mejor, actual) =>
                actual.calcularPuntuacion() > mejor.calcularPuntuacion()
                    ? actual
                    : mejor
            )
            .nombre;
    }

  
    porcentajeMenorDiez(): string {
        if (this.jugadores.length === 0) return "0.00%";
        const menores = this.jugadores.filter(
            (j) => j.calcularPuntuacion() < 10
        ).length;
        return `${((menores / this.jugadores.length) * 100).toFixed(2)}%`;
    }

  

     getCantidad(): number {
        return this.jugadores.length;
    }


    getUltimo(): Cl_mJugador {
        return this.jugadores[this.jugadores.length - 1];
    }

    getNombresSuperioresAlUltimo(): string {
        if (this.jugadores.length === 0) return "Sin jugadores";
        const ultimo = this.getUltimo();
        const puntuacionUltimo = ultimo.calcularPuntuacion();
        const nombres = this.jugadores
            .filter((j) => j.calcularPuntuacion() > puntuacionUltimo)
            .map((j) => j.nombre)
            .join(", ");
        return nombres.length > 0 ? nombres : ultimo.nombre;
    }
}
