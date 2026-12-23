const dv = new DataView(new ArrayBuffer(8));

function bar() {}
__native_NeverOptimizeFunction(bar);

function foo(dv) {
  const o = {x: {}};
  o.x = -0;
  bar();
  const x = o.x;
  dv.getUint8(x);
  return 1 / (x + -0);
}

__native_PrepareFunctionForOptimization(foo);
for (let i = 0; i < 5; i++) {
  assertEquals(-Infinity, foo(dv));
}
__native_OptimizeFunctionOnNextCall(foo);
assertEquals(-Infinity, foo(dv));
