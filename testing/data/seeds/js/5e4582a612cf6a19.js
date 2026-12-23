function foo() {
  const r = {e: NaN, g: undefined, c: undefined};
  const u = {__proto__: {}, e: new Set(), g: 0, c: undefined};
  return r;
};
__native_PrepareFunctionForOptimization(foo);
foo();
__native_OptimizeFunctionOnNextCall(foo);
const o = foo();
Object.defineProperty(o, 'c', {value: 42});
