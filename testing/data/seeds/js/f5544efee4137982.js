const C = 0x40101000;
const TK = -0x40101000;

function f(route, stop) {
  let n = +(route ? TK : undefined);
  if (stop) return 0;
  return (n + C) | 0;
}

__native_PrepareFunctionForOptimization(f);
// Warm the ToNumber with undefined once, returning before the add so the add
// only ever sees in-range integers and keeps its additive-safe-integer type.
f(false, true);
for (let i = 0; i < 200; i++) f(true, false);
__native_OptimizeFunctionOnNextCall(f);

// undefined now flows into the add: the result must be 0, not a forged integer.
assertEquals(0, f(false, false));

// Same invariant for the sibling JSToNumber lowering: an effectful ToNumber
// (object with valueOf) that yields NaN must keep the safe-integer check too.
let vv = TK;
const obj = { valueOf() { return vv; } };

function g(route, stop) {
  let n = +(route ? TK : obj);
  if (stop) return 0;
  return (n + C) | 0;
}

__native_PrepareFunctionForOptimization(g);
g(false, true);
for (let i = 0; i < 200; i++) g(true, false);
__native_OptimizeFunctionOnNextCall(g);

vv = NaN;
assertEquals(0, g(false, false));
