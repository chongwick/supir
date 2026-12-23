function FloorAfterCeil(x) {
  return Math.floor(Math.ceil(x));
}

function RoundAfterFloor(x) {
  return Math.round(Math.floor(x));
}

function TruncAfterRound(x) {
  return Math.trunc(Math.round(x));
}

function Truncate(x) {
  return Math.trunc(x);
}

function CeilAfterTrunc(x) {
  return Math.ceil(Truncate(x));
}

const inputs = [
  1.25, -1.25, 0.5, -0.5, Number.MIN_VALUE, -Number.MIN_VALUE, 0, -0,
  2 ** 53, -(2 ** 53), Infinity, -Infinity, NaN,
];

__native_DisableEagerInlining(Truncate);
__native_PrepareFunctionForOptimization(Truncate);
for (const [f, inner] of [
  [FloorAfterCeil, Math.ceil],
  [RoundAfterFloor, Math.floor],
  [TruncAfterRound, Math.round],
  [CeilAfterTrunc, Math.trunc],
]) {
  __native_PrepareFunctionForOptimization(f);
  for (const x of inputs) assertSame(inner(x), f(x));
  __native_OptimizeFunctionOnNextCall(f);
  for (const x of inputs) assertSame(inner(x), f(x));
  assertOptimized(f);
}
