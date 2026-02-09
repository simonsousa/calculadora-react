import type { CalcAction, CalcState } from "./types";
import { compute, formatDisplay, toNumber } from "./helpers";

export function calcReducer(state: CalcState, action: CalcAction): CalcState {
    switch (action.type) {
        case "CLEAR":
            return { display: "0", acc: null, op: null, overwrite: true };
        
        case "DIGIT": {
            const digit = action.payload;
            
            // Se deu erro antes, começar novo número
            if (state.display === "Erro") {
                return { ...state, display: digit, overwrite: false, acc: null, op: null };
            }

            // Se overwrite=true, o dígito substitui o display
            if (state.overwrite) {
                return { ...state, display: digit, overwrite: false };
            }

            // Evitar zeros à esquerda: "0" + "5" => "5"
            if (state.display === "0") {
                return { ...state, display: digit };
            }

            return { ...state, display: state.display + digit };
        }

        case "DOT": {
            if (state.display === "Erro") {
                return { ...state, display: "0.", overwrite: false, acc: null, op: null };
            }

            if (state.overwrite) {
                return { ...state, display: "0.", overwrite: false };
            }

            // Não deixar dois pontos
            if (state.display.includes(".")) return state;

            return { ...state, display: state.display + "." };
        }

        case "BACKSPACE": {
            if (state.display === "Erro") return { ...state, display: "0", overwrite: true };

            if (state.overwrite) return state;

            if (state.display.length <= 1) return { ...state, display: "0", overwrite: true };

            return { ...state, display: state.display.slice(0, -1) };
        }

        case "PERCENT": {
            if (state.display === "Erro") return state;

            const current = toNumber(state.display);
            const result = current / 100;
            return { ...state, display: formatDisplay(result), overwrite: true };
        }

        case "OP": {
            if (state.display === "Erro") return state;

            const current = toNumber(state.display);

            // Se ainda não tem acumulador, guarda o current como acc
            if (state.acc === null) {
                return { ...state, acc: current, op: action.payload, overwrite: true };
            }

            // Se já tem acc e op, e o usuário apertou outro operador:
            // -> calcula acc (op) current, salva no display e atualiza o operador
            if (state.op) {
                const result = compute(state.acc, current, state.op);
                return {
                    display: formatDisplay(result),
                    acc: Number.isFinite(result) ? result : null,
                    op: action.payload,
                    overwrite: true,
                };
            }

            return { ...state, op: action.payload, overwrite: true };
        }

        case "EQUALS": {
            if (state.display === "Erro") return state;
            if (state.acc === null || state.op === null) return { ...state, overwrite: true };

            const current = toNumber(state.display);
            const result = compute(state.acc, current, state.op);

            return {
                display: formatDisplay(result),
                acc: null,
                op: null,
                overwrite: true,
            };
        }

        default: 
            return state;
    }    
}