function constructor() {}
const obj = Object.create(constructor.prototype);

for (let i = 0; i < 1020; ++i) {
  constructor.prototype["x" + i] = 42;
}

function foo() {
  return obj instanceof constructor;
};
__native_PrepareFunctionForOptimization(foo);
assertTrue(foo());
assertTrue(foo());
__native_OptimizeFunctionOnNextCall(foo);
assertTrue(foo());
