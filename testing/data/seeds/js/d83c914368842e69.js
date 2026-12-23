let caught;

async function f() {
  let x = undefined;
  try {
    for (let i = 0; i < 5; i++) {
      for await (const v of 0) {
      }
    }
  } catch (e) {
    caught = x;
  }
  [x];
}

__native_PrepareFunctionForOptimization(f);
f();
f();
__native_OptimizeMaglevOnNextCall(f);
caught = 42;
f();
assertEquals(undefined, caught);
