let sink = 0;
const arr = [1.1, 2.2];
const victim = [3.3];

function* gen() {
  try { unknown_global; } catch {}
  let x = 0;
  for (;;) {
    if (x === 0) {
      sink = 1;
    } else {
      sink = 2;
    }
    if (arr.length <= 0) return;
    arr[x] = 1.5;
    x = (yield).length;
  }
}

__native_PrepareFunctionForOptimization(gen);
const g = gen();
g.next();     // x = 0
g.next("a");  // x = 1
g.next("");   // x = 0

__native_OptimizeFunctionOnNextCall(gen);
g.next("abcdef");
assertEquals(3.3, victim[0]);
assertEquals(7, arr.length);
