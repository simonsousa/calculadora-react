import { useReducer } from "react";
import { calcReducer } from "../../logic/calculator/reducer";
import { initialState } from "../../logic/calculator/types";
import type { Operator } from "../../logic/calculator/types";

import "./Calculator.css";

type Key =
  | { kind: "digit"; label: string; value: string }
  | { kind: "dot"; label: string }
  | { kind: "op"; label: string; value: Operator }
  | { kind: "action"; label: string; value: "CLEAR" | "BACKSPACE" | "EQUALS" | "PERCENT" }
  | { kind: "wide"; label: string; value: string };

const KEYS: Key[] = [
  { kind: "action", label: "C", value: "CLEAR" },
  { kind: "action", label: "⌫", value: "BACKSPACE" },
  { kind: "action", label: "%", value: "PERCENT" },
  { kind: "op", label: "÷", value: "/" },

  { kind: "digit", label: "7", value: "7" },
  { kind: "digit", label: "8", value: "8" },
  { kind: "digit", label: "9", value: "9" },
  { kind: "op", label: "×", value: "*" },

  { kind: "digit", label: "4", value: "4" },
  { kind: "digit", label: "5", value: "5" },
  { kind: "digit", label: "6", value: "6" },
  { kind: "op", label: "−", value: "-" },

  { kind: "digit", label: "1", value: "1" },
  { kind: "digit", label: "2", value: "2" },
  { kind: "digit", label: "3", value: "3" },
  { kind: "op", label: "+", value: "+" },

  // aqui você decide se o 0 é wide ou se o "=" é wide (não os dois)
  { kind: "digit", label: "0", value: "0" },
  { kind: "dot", label: "." },
  { kind: "action", label: "=", value: "EQUALS" },
];

export function Calculator() {
  const [state, dispatch] = useReducer(calcReducer, initialState);

  function onKey(k: Key) {
    switch (k.kind) {
      case "digit":
        dispatch({ type: "DIGIT", payload: k.value });
        return;
      case "dot":
        dispatch({ type: "DOT" });
        return;
      case "op":
        dispatch({ type: "OP", payload: k.value });
        return;
      case "action":
        if (k.value === "CLEAR") dispatch({ type: "CLEAR" });
        if (k.value === "BACKSPACE") dispatch({ type: "BACKSPACE" });
        if (k.value === "EQUALS") dispatch({ type: "EQUALS" });
        if (k.value === "PERCENT") dispatch({ type: "PERCENT" });
        return;
      default:
        return;
    }
  }

  return (
    <div className="calc">
      <div className="calc__display">
        <div className="calc__main">{state.display}</div>
      </div>

      <div className="calc__keys">
        {KEYS.map((k) => {
          const isEquals = k.kind === "action" && k.value === "EQUALS";

          return (
            <button
              key={`${k.label}`}
              className={`calc__key ${isEquals ? "calc__key--equals" : ""}`}
              type="button"
              onClick={() => onKey(k)}
            >
              {k.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
