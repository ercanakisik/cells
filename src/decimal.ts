/*********************************************************************
(+)(-)  result scale is not changed (scale of operands should be same)
(*)     result scale is the sum of scales of operands
(/)     result scale is the difference of scales of operands
(%)     result scale is the scale of the first operand
(**)    result scale is scale of base * power (should be zero scale)
(√)     result scale is scale of base / root  (should be zero scale)
**********************************************************************/

export const ZERO = "0";

export function abs(decimal: bigint): bigint {
  return decimal < 0n ? -decimal : decimal;
}

export function sqrt(decimal: bigint, n = 2n) {
  let o = 0n;
  let x = decimal;

  while (x ** n !== n && x !== o) {
    o = x;
    x = ((n - 1n) * x + decimal / x ** (n - 1n)) / n;
    if ((x - o) ** 2n == 1n) break;
  }

  if ((decimal - (x - 1n) ** n) ** 2n < (decimal - x ** n) ** 2n) x = x - 1n;
  if ((decimal - (x + 1n) ** n) ** 2n < (decimal - x ** n) ** 2n) x = x + 1n;

  return x;
}

export function enscale(decimal: bigint, scale = 2): bigint {
  return decimal * 10n ** BigInt(scale);
}

export function descale(decimal: bigint, scale = 2): bigint {
  const exp = enscale(1n, scale);
  return (decimal + (decimal % exp)) / exp;
}

export function parseNumeric(value: string): string {
  return (
    value
      .replace(/(?:^-|([^0-9.,])+)/g, (m, c) => (c ? "" : m))
      .split(/[.,]+/, 2)
      .join(".") || ZERO
  );
}

export function Decimal(numeric: string, scale = 2): bigint {
  const [a, b] = numeric.split(/\./, 2);
  return BigInt((a || ZERO) + (b || "").padEnd(scale, ZERO).slice(0, scale));
}

export function Numeric(decimal: bigint, scale = 2): string {
  const exp = 10n ** BigInt(scale);
  const remainder = (abs(decimal) % exp)
    .toString()
    .padStart(scale, "0")
    .replace(/0+$/, "");
  return (
    (decimal < 0n ? "-" : "") +
    (abs(decimal) / exp).toString() +
    (remainder ? "." + remainder : "")
  );
}

export function format(numeric: string, format: Intl.NumberFormat): string {
  const [a, b] = numeric.split(/\./, 2);
  const va = BigInt(a || ZERO);
  const pa = format.formatToParts(va);
  const pb = format.formatToParts(parseFloat("-0." + (b || ZERO)));

  return (va === 0n ? pb : pa).reduce(
    (res, { type, value }) =>
      (res +=
        type === "fraction"
          ? pa.some(({ type }) => type === "compact")
            ? value
            : pb.reduce(
                (res, { type, value }) =>
                  type === "fraction" ? (res = value) : res,
                ""
              )
          : type === "minusSign"
          ? numeric.startsWith("-")
            ? value
            : ""
          : value),
    ""
  );
}

export function calc(expression: string, scale = 2): bigint {
  let ch = "";
  let dc = "";
  let oa, ob: bigint;
  let stack: bigint[] = [];

  function push() {
    if (dc) {
      stack.push(Decimal(parseNumeric(dc), scale));
      dc = "";
    }
  }

  for (let i = 0; i < expression.length; i++) {
    ch = expression.charAt(i);
    switch (ch) {
      case " ":
      case ";":
        push();
        break;
      case "-":
        push();
        dc += ch;
        break;
      case "%":
        push();
        oa = stack.pop() || 0n;
        stack.push(oa / 100n);
        break;
      case "+":
        push();
        oa = stack.pop() || 0n;
        ob = stack.pop() || 0n;
        stack.push(ob + oa);
        break;
      case "*":
        push();
        oa = stack.pop() || 0n;
        ob = stack.pop() || 0n;
        stack.push(descale(ob * oa, scale));
        break;
      case ":":
      case "/":
        push();
        oa = stack.pop() || 0n;
        ob = stack.pop() || 0n;
        stack.push(oa && descale(enscale(ob, scale * 2) / oa, scale));
        break;
      default:
        dc += ch;
        break;
    }
  }
  push();
  if (stack.length > 1) {
    stack = [stack.reduce((sum, value) => (sum += value), 0n)];
  }
  return stack.pop() || 0n;
}
