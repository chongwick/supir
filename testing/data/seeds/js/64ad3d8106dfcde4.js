function makeArr() { return [3, 1, 2]; }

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

__native_PrepareFunctionForOptimization(makeArr);
__native_PrepareFunctionForOptimization(trigger);
for (let i = 0; i < 10; i++) trigger();
__native_OptimizeMaglevOnNextCall(trigger);
trigger();

// The literal in makeArr must not have been sorted in-place.
assertEquals(3, makeArr()[0]);
assertEquals(1, makeArr()[1]);
assertEquals(2, makeArr()[2]);
