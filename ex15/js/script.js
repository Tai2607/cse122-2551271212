/**
 * EX15 — Interactive script (CSE122 Web Programming)
 */
"use strict";

const expressionEl = document.getElementById("calc-expression");
const resultEl = document.getElementById("calc-result");
const keypad = document.getElementById("calc-keypad");

let expression = "12 + 8 × 3";
let justEvaluated = true;

const OPERATORS = new Set(["+", "−", "×", "÷"]);

function tokenize(expr) {
  const normalized = expr.replace(/×/g, "*").replace(/÷/g, "/").replace(/−/g, "-").replace(/\s+/g, "");
  const tokens = [];
  let i = 0;

  while (i < normalized.length) {
    const ch = normalized[i];

    if (/[0-9.]/.test(ch)) {
      let numStr = "";
      let dotCount = 0;
      while (i < normalized.length && /[0-9.]/.test(normalized[i])) {
        if (normalized[i] === ".") {
          dotCount += 1;
          if (dotCount > 1) {
            throw new Error("Số thập phân không hợp lệ");
          }
        }
        numStr += normalized[i];
        i += 1;
      }
      tokens.push({ type: "number", value: Number.parseFloat(numStr) });
      continue;
    }

    if (ch === "%") {
      tokens.push({ type: "percent" });
      i += 1;
      continue;
    }

    if (ch === "(" || ch === ")") {
      tokens.push({ type: "paren", value: ch });
      i += 1;
      continue;
    }

    if (["+", "-", "*", "/"].includes(ch)) {
      const prev = tokens[tokens.length - 1];
      if (ch === "-" && (!prev || prev.type === "op" || (prev.type === "paren" && prev.value === "("))) {
        tokens.push({ type: "number", value: 0 });
      }
      tokens.push({ type: "op", value: ch });
      i += 1;
      continue;
    }

    throw new Error("Ký tự không hợp lệ");
  }

  return tokens;
}

function evaluateExpression(expr) {
  const tokens = tokenize(expr);
  const output = [];
  const ops = [];
  const precedence = { "+": 1, "-": 1, "*": 2, "/": 2 };

  for (const token of tokens) {
    if (token.type === "number") {
      output.push(token.value);
    } else if (token.type === "percent") {
      if (output.length === 0) {
        throw new Error("Lỗi cú pháp");
      }
      output.push(output.pop() / 100);
    } else if (token.type === "op") {
      while (
        ops.length > 0 &&
        ops[ops.length - 1].type === "op" &&
        precedence[ops[ops.length - 1].value] >= precedence[token.value]
      ) {
        output.push(ops.pop());
      }
      ops.push(token);
    } else if (token.type === "paren" && token.value === "(") {
      ops.push(token);
    } else if (token.type === "paren" && token.value === ")") {
      while (ops.length > 0 && !(ops[ops.length - 1].type === "paren" && ops[ops.length - 1].value === "(")) {
        output.push(ops.pop());
      }
      if (ops.length === 0) {
        throw new Error("Thiếu ngoặc mở");
      }
      ops.pop();
    }
  }

  while (ops.length > 0) {
    const top = ops.pop();
    if (top.type === "paren") {
      throw new Error("Thiếu ngoặc đóng");
    }
    output.push(top);
  }

  const stack = [];
  for (const item of output) {
    if (typeof item === "number") {
      stack.push(item);
    } else {
      const b = stack.pop();
      const a = stack.pop();
      if (a === undefined || b === undefined) {
        throw new Error("Biểu thức chưa hoàn chỉnh");
      }
      if (item.value === "+") stack.push(a + b);
      if (item.value === "-") stack.push(a - b);
      if (item.value === "*") stack.push(a * b);
      if (item.value === "/") {
        if (b === 0) throw new Error("Không thể chia cho 0");
        stack.push(a / b);
      }
    }
  }

  if (stack.length !== 1 || !Number.isFinite(stack[0])) {
    throw new Error("Lỗi phép tính");
  }

  return Number(stack[0].toFixed(10));
}

function updateDisplay(resultText) {
  expressionEl.textContent = expression || "0";
  if (resultText !== undefined) {
    resultEl.textContent = resultText;
  }
}

function appendValue(value) {
  const trimmed = expression.trim();
  const lastChar = trimmed.slice(-1);

  if (justEvaluated) {
    if (OPERATORS.has(value)) {
      const currentRes = resultEl.textContent;
      expression = currentRes !== "Lỗi" ? `${currentRes} ${value} ` : `0 ${value} `;
    } else {
      expression = value === "." ? "0." : value;
    }
    justEvaluated = false;
    updateDisplay(expression);
    return;
  }

  if (OPERATORS.has(value)) {
    if (!trimmed) {
      if (value === "−") {
        expression = "−";
      }
    } else if (OPERATORS.has(lastChar)) {
      expression = `${trimmed.slice(0, -1).trim()} ${value} `;
    } else {
      expression = `${trimmed} ${value} `;
    }
  } else {
    expression += value;
  }

  updateDisplay(expression);
}

function insertParenthesis() {
  if (justEvaluated) {
    expression = "(";
    justEvaluated = false;
    updateDisplay(expression);
    return;
  }

  const openCount = (expression.match(/\(/g) || []).length;
  const closeCount = (expression.match(/\)/g) || []).length;
  const trimmed = expression.trim();
  const lastChar = trimmed.slice(-1);

  if (openCount > closeCount && /[0-9)%]/.test(lastChar)) {
    expression += ")";
  } else if (/[0-9)%]/.test(lastChar)) {
    expression += " × (";
  } else {
    expression += "(";
  }

  updateDisplay(expression);
}

function insertPercent() {
  if (justEvaluated) {
    const current = Number.parseFloat(resultEl.textContent);
    if (!Number.isNaN(current)) {
      const val = Number((current / 100).toFixed(10));
      expression = `${current}%`;
      updateDisplay(String(val));
    }
    return;
  }

  const trimmed = expression.trim();
  if (trimmed && /[0-9)]/.test(trimmed.slice(-1))) {
    expression += "%";
    updateDisplay(expression);
  }
}

function clearAll() {
  expression = "";
  justEvaluated = false;
  expressionEl.textContent = "";
  resultEl.textContent = "0";
}

function calculate() {
  if (!expression.trim()) return;
  try {
    const answer = evaluateExpression(expression);
    justEvaluated = true;
    updateDisplay(String(answer));
  } catch {
    justEvaluated = true;
    updateDisplay("Lỗi");
  }
}

keypad.addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button) return;

  const { action, value } = button.dataset;
  if (action === "clear") {
    clearAll();
  } else if (action === "paren") {
    insertParenthesis();
  } else if (action === "percent") {
    insertPercent();
  } else if (action === "equals") {
    calculate();
  } else if (value !== undefined) {
    appendValue(value);
  }
});

document.addEventListener("keydown", (event) => {
  const key = event.key;
  if (/^[0-9.]$/.test(key)) {
    appendValue(key);
  } else if (key === "+") {
    appendValue("+");
  } else if (key === "-") {
    appendValue("−");
  } else if (key === "*") {
    appendValue("×");
  } else if (key === "/") {
    event.preventDefault();
    appendValue("÷");
  } else if (key === "%") {
    insertPercent();
  } else if (key === "(" || key === ")") {
    insertParenthesis();
  } else if (key === "Enter" || key === "=") {
    event.preventDefault();
    calculate();
  } else if (key === "Escape" || key.toLowerCase() === "c") {
    clearAll();
  } else if (key === "Backspace" && !justEvaluated) {
    expression = expression.trimEnd().slice(0, -1);
    updateDisplay(expression || "0");
  }
});
