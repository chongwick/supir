function getX(o) {
  let s = 0;
  s += o.y; s += o.y; s += o.y; s += o.y; s += o.y; s += o.y;
  s += o.y; s += o.y; s += o.y; s += o.y; s += o.y; s += o.y;
  return o.x;
}

function maxSame(o) {
  const x = getX(o);
  return Math.max(x, x) + x;
}

function minSame(o) {
  const x = getX(o);
  return Math.min(x, x) + x;
}

function max3(o) {
  const x = getX(o);
  return Math.max(x, x, x) + x;
}

function NonNumber(x) {
  this.y = 0;
  this.x = x;
}
new NonNumber('a');
new NonNumber({});

function Smi(x) {
  this.y = 0;
  this.x = x;
}

for (const f of [maxSame, minSame, max3]) {
  // Deopt in the Math.max/min call to disable speculation there.
  __native_ClearFunctionFeedback(getX);
  __native_PrepareFunctionForOptimization(getX);
  __native_PrepareFunctionForOptimization(f);
  for (let i = 0; i < 10; i++) f(new NonNumber('1'));
  __native_OptimizeFunctionOnNextCall(f);
  f(new NonNumber('1'));
  f(new NonNumber({}));

  __native_ClearFunctionFeedback(getX);
  __native_PrepareFunctionForOptimization(getX);
  __native_PrepareFunctionForOptimization(f);
  for (let i = 0; i < 10; i++) getX(new Smi(1));
  __native_OptimizeFunctionOnNextCall(f);
  assertEquals(10, f(new Smi(5)));
  assertEquals(-6, f(new Smi(-3)));
}
