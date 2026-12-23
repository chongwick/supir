let sink = 0;
function* gen() {
  try { unknown_global; } catch {}
  let x = 0;
  for (;;) {
    if (x === 0) {
      sink = 1;
    } else {
      sink = 2;
    }
    const is_zero = x === 0 ? true : false;
    x = (yield is_zero).length;
  }
}

__native_PrepareFunctionForOptimization(gen);
const g = gen();
g.next();     // x = 0
g.next("a");  // x = 1
g.next("");   // x = 0

__native_OptimizeFunctionOnNextCall(gen);
assertEquals(false, g.next("hello").value);
