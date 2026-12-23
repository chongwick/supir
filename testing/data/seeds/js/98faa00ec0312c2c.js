let should_throw = false;
function inner(x, b) {
  if (should_throw) throw 1;
  let c = x + 1;
  return (c + b) | 0;
}

__native_PrepareFunctionForOptimization(inner);
inner(0x100000000, 0x100000000);

function outer(x) {
  return inner(x, 0.5);
}

__native_PrepareFunctionForOptimization(outer);
should_throw = true;
try { outer(10); } catch {}
should_throw = false;

__native_OptimizeFunctionOnNextCall(outer);
assertEquals(11, outer(10));
assertEquals(-2147483648, outer(-2147483650));
