export interface I_vJuego {

    onNuevoJugador(handler: () => void): void;

    reportar({
        puntuaciones,
        ganador,
        porcentajeMenorDiez,
        cantidad,
        ultimo,
        superioresAlUltimo,
        metodosUsados,
    }: {
        puntuaciones:        string;
        ganador:             string;
        porcentajeMenorDiez: string;
        cantidad:            number;
        ultimo:              string;
        superioresAlUltimo:  string;
        metodosUsados:       string;
    }): void;
}
