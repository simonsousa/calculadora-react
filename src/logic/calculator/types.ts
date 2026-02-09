export type Operator = "+" | "-" | "*" | "/";

export type CalcState = {
    display: string;      // visor
    acc: number | null;   // acumulador (número anterior)
    op: Operator | null;  // operador selecionado
    overwrite: boolean;   // se o proximo digito substitui o display
};

export type CalcAction = 
    | { type: "DIGIT"; payload: string } // "0".."9"
    | { type: "DOT" }                    // "."   
    | { type: "OP"; payload: Operator }  // + - * /
    | { type: "EQUALS" }                 // =
    | { type: "CLEAR"}                   // CC
    | { type: "BACKSPACE" }              // ⌫
    | { type: "PERCENT"};                // %

export const initialState: CalcState = {
    display: "0",
    acc: null,
    op: null,
    overwrite: true,
}