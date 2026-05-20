export interface I_vJugador {
    get nombre(): string;
    get cartas(): number[];

    mostrar(): void;
    ocultar(): void;
    onAceptar(callback: () => void): void;
    onCancelar(callback: () => void): void;
}
