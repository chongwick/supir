function makeBrokenPromise() {
  const p = Promise.resolve();
  Object.defineProperty(p, "constructor", {
    get() { throw new Error("broken"); }
  });
  return p;
}

async function f() {
  await makeBrokenPromise();
}

__native_PrepareFunctionForOptimization(f);
f().catch(() => {});
f().catch(() => {});
__native_OptimizeFunctionOnNextCall(f);

// Must not throw synchronously; must return a rejected promise.
let threw = false;
let result;
try {
  result = f();
} catch (e) {
  threw = true;
}
assertFalse(threw);
assertInstanceof(result, Promise);

let rejection;
result.then(
    () => assertUnreachable(),
    e => { rejection = e; });
__native_PerformMicrotaskCheckpoint();
assertInstanceof(rejection, Error);
assertEquals("broken", rejection.message);
