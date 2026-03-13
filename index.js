"use strict";

const words = Object.assign(Object.create(null), {
  zero: 0, one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9,
  ten: 10, eleven: 11, twelve: 12, thirteen: 13, fourteen: 14, fifteen: 15, sixteen: 16,
  seventeen: 17, eighteen: 18, nineteen: 19, twenty: 20, thirty: 30, forty: 40, fifty: 50,
  sixty: 60, seventy: 70, eighty: 80, ninety: 90, hundred: 100, thousand: 1e3, million: 1e6,
  billion: 1e9, trillion: 1e12, quadrillion: 1e15
});

function parseWord(s) {
  const parts = s.toLowerCase().replace(/-/g, " ").split(/\s+/).filter(Boolean);
  let n = 0, stack = 0;
  for (const p of parts) {
    const w = words[p];
    if (w === undefined) return NaN;
    if (w >= 100) {
      stack = (stack || 1) * w;
      if (w >= 1000) { n += stack; stack = 0; }
    } else stack += w;
  }
  return n + stack;
}

function toNumber(input) {
  if (typeof input === "number" && Number.isInteger(input) && !Number.isNaN(input)) return input;
  const s = String(input).trim();
  if (/^\d+$/.test(s)) return Number(s);
  return parseWord(s);
}

function isEven(input) {
  if (typeof input === "string" && input.trim().toLowerCase() === "even") return true;
  const n = toNumber(input);
  return Number.isInteger(n) && !Number.isNaN(n) && n % 2 === 0;
}

module.exports = isEven;
