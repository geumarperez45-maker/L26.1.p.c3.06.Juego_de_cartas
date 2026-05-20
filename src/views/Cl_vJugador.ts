import { I_vJugador } from "../interfaces/I_vJugador.js";

export default class Cl_vJugador implements I_vJugador {
    private inNombre: HTMLInputElement;
    private inCarta1: HTMLInputElement;
    private inCarta2: HTMLInputElement;
    private inCarta3: HTMLInputElement;
    private btAceptar: HTMLButtonElement;
    private btCancelar: HTMLButtonElement;
    private vista: HTMLElement;

    constructor() {
        this.vista = document.getElementById("jugador") as HTMLElement;

        this.inNombre = document.getElementById(
            "jugador_inNombre"
        ) as HTMLInputElement;

        this.inCarta1 = document.getElementById(
            "jugador_inCarta1"
        ) as HTMLInputElement;

        this.inCarta2 = document.getElementById(
            "jugador_inCarta2"
        ) as HTMLInputElement;

        this.inCarta3 = document.getElementById(
            "jugador_inCarta3"
        ) as HTMLInputElement;

        this.btAceptar = document.getElementById(
            "jugador_btAceptar"
        ) as HTMLButtonElement;

        this.btCancelar = document.getElementById(
            "jugador_btCancelar"
        ) as HTMLButtonElement;
    }

    get nombre(): string {
        return this.inNombre.value.trim();
    }

    // Retorna array con las 3 cartas como números
    get cartas(): number[] {
        return [
            Number(this.inCarta1.value),
            Number(this.inCarta2.value),
            Number(this.inCarta3.value),
        ];
    }

    onAceptar(callback: () => void): void {
        this.btAceptar.onclick = callback;
    }

    onCancelar(callback: () => void): void {
        this.btCancelar.onclick = callback;
    }

    mostrar(): void {
        if (this.vista === null) return;
        // Limpiar campos al mostrar
        this.inNombre.value = "";
        this.inCarta1.value = "";
        this.inCarta2.value = "";
        this.inCarta3.value = "";
        this.vista.hidden = false;
    }

    ocultar(): void {
        if (this.vista === null) return;
        this.vista.hidden = true;
    }
}
