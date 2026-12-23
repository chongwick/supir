function makeArr() { return [3, 1, 2]; }
const g = makeArr();

function poly(x) { return x + 1; }

let before = 0, after = 0;
function split(obj) {
  before = g[0];
  let b = poly(obj);
  after = g[0];
}

__native_PrepareFunctionForOptimization(makeArr);
__native_PrepareFunctionForOptimization(poly);
__native_PrepareFunctionForOptimization(split);
for (let i = 0; i < 100000; i++) split(42);
__native_OptimizeFunctionOnNextCall(split);
split(42);

function trigger() {
  let a = makeArr();
  let first = true;
  a.sort(function(x, y) {
    if (first) {
      first = false;
      for (let i = 0; i < 100; i++) a.push(0);
      for (let i = 0; i < 100; i++) a.pop();
    }
    return x - y;
  });
}

__native_PrepareFunctionForOptimization(trigger);
for (let i = 0; i < 10; i++) trigger();
__native_OptimizeMaglevOnNextCall(trigger);
trigger();

// Deopt split() by passing a non-number. The two g[0] loads in split must
// agree: load elimination must not forward a pre-deopt value across the deopt.
split("x");
assertEquals(before, after);
