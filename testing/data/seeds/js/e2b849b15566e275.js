Object.defineProperty(Object.prototype, "then", {
  get() { return undeclaredVariable; },
  configurable: true,
});

const obj = {};

async function f() {
  for (let i = 0; i < 3; i++) {
    await obj;
  }
}

__native_PrepareFunctionForOptimization(f);
f();
__native_OptimizeFunctionOnNextCall(f);
f();
