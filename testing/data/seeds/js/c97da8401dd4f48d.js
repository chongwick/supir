function wrap(f, permissive = true) {
  try { return f(); } catch (e) {}
}
const x = wrap(() => []);
function foo() {
  let [_] = wrap(() => x);
}
__native_PrepareFunctionForOptimization(foo);
const O = wrap(() => class extends foo {});
new O();
Object.defineProperty(x, undefined, {});
__native_OptimizeFunctionOnNextCall(foo);
foo();
