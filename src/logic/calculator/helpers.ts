import type { Operator } from "./types";

// Converte string do visor para number (com fallback seguro)
export function toNumber(display: string): number {
    const number = Number(display);
    return Number.isFinite(number) ? number : 0;
}

export function formatDisplay(num: number): string {
    // Evita "Infinity" e bagunças
    if (!Number.isFinite(num)) return "Erro";
    
    // Remove .0 quando for inteiro
    if (Number.isInteger(num)) return String(num);
    return String(num);
}

export function compute(a: number, b: number, op: Operator): number {
    switch (op) {
        case "+": return a + b;
        case "-": return a - b;
        case "*": return a * b;
        case "/": return b === 0 ? Number.NaN : a / b;
    }
}