export default class Cl_mJuego {
    jugadores = [];
    procesarJugador(jugador) {
        this.jugadores.push(jugador);
    }
    getJugadores() {
        return this.jugadores.map((j) => ({
            nombre: j.nombre,
            puntuacion: j.calcularPuntuacion(),
        }));
    }
    obtenerGanador() {
        if (this.jugadores.length === 0)
            return "Sin jugadores";
        return this.jugadores
            .reduce((mejor, actual) => actual.calcularPuntuacion() > mejor.calcularPuntuacion()
            ? actual
            : mejor)
            .nombre;
    }
    porcentajeMenorDiez() {
        if (this.jugadores.length === 0)
            return "0.00%";
        const menores = this.jugadores.filter((j) => j.calcularPuntuacion() < 10).length;
        return `${((menores / this.jugadores.length) * 100).toFixed(2)}%`;
    }
    getCantidad() {
        return this.jugadores.length;
    }
    getUltimo() {
        return this.jugadores[this.jugadores.length - 1];
    }
    getNombresSuperioresAlUltimo() {
        if (this.jugadores.length === 0)
            return "Sin jugadores";
        const ultimo = this.getUltimo();
        const puntuacionUltimo = ultimo.calcularPuntuacion();
        const nombres = this.jugadores
            .filter((j) => j.calcularPuntuacion() > puntuacionUltimo)
            .map((j) => j.nombre)
            .join(", ");
        return nombres.length > 0 ? nombres : ultimo.nombre;
    }
}
//# sourceMappingURL=Cl_mJuego.js.map