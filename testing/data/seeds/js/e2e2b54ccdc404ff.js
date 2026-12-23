Object.prototype["10"] = "unreachable";
function foo() {
  return new Int32Array().__proto__["10"];
}

__native_PrepareFunctionForOptimization(foo);
assertEquals("unreachable", foo());
assertEquals("unreachable", foo());

__native_OptimizeFunctionOnNextCall(foo);
assertEquals("unreachable", foo());
