function alt(x) {
  return Math.imul(x, 3);
}

const obj = { b: 123 };

function f(flag, y, obj) {
  const x = flag ? true : 123;
  const a = alt(x);
  const b = x | y;
  obj.b = x;
  return b + a;
}

__native_PrepareFunctionForOptimization(alt);
__native_PrepareFunctionForOptimization(f);
f(false, 0.125, obj);
__native_OptimizeFunctionOnNextCall(f);
assertEquals(123 + 369, f(false, 0.125, obj));
assertOptimized(f);

assertEquals(1 + 3, f(true, 0.125, obj));
assertUnoptimized(f);
assertEquals(true, obj.b);
__native_HeapObjectVerify(obj);
