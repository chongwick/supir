const obj = {};

async function f() { await obj; }

// Install a .then getter on Object.prototype. This invalidates the
// PromiseThenProtector, forcing the AsyncFunctionAwait slow path in TF.
// The getter deoptimizes f, triggering lazy deoptimization of the compiled
// frame at the AsyncFunctionAwait call site.
Object.defineProperty(Object.prototype, "then", {
  get() { __native_DeoptimizeFunction(f); return undefined; },
  configurable: true,
});

__native_PrepareFunctionForOptimization(f);
f();
__native_OptimizeFunctionOnNextCall(f);
f();
