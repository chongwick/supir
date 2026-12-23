function testReflectApplyBasic() {
  function f(x, y) { return x + y; }
  return Reflect.apply(f, null, [1, 2]);
}

__native_PrepareFunctionForOptimization(testReflectApplyBasic);
assertEquals(3, testReflectApplyBasic());
__native_OptimizeFunctionOnNextCall(testReflectApplyBasic);
assertEquals(3, testReflectApplyBasic());


function testReflectApplyArguments() {
  function f(x, y) { return x + y; }
  function g() {
    return Reflect.apply(f, null, arguments);
  }
  return g(10, 20);
}

__native_PrepareFunctionForOptimization(testReflectApplyArguments);
assertEquals(30, testReflectApplyArguments());
__native_OptimizeFunctionOnNextCall(testReflectApplyArguments);
assertEquals(30, testReflectApplyArguments());


function testReflectApplyExtraArgs() {
  function f(x, y) { return x + y; }
  return Reflect.apply(f, null, [1, 2], "extra");
}

__native_PrepareFunctionForOptimization(testReflectApplyExtraArgs);
assertEquals(3, testReflectApplyExtraArgs());
__native_OptimizeFunctionOnNextCall(testReflectApplyExtraArgs);
assertEquals(3, testReflectApplyExtraArgs());


function testReflectApplyMissingArgs() {
  function f() { return arguments.length; }
  return Reflect.apply(f); // should pad with undefined, so target=undefined, this=undefined, list=undefined
}

__native_PrepareFunctionForOptimization(testReflectApplyMissingArgs);
assertThrows(() => testReflectApplyMissingArgs(), TypeError); // undefined is not a function
__native_OptimizeFunctionOnNextCall(testReflectApplyMissingArgs);
assertThrows(() => testReflectApplyMissingArgs(), TypeError);


function testReflectApplyNonCallable() {
  return Reflect.apply(42, null, []);
}

__native_PrepareFunctionForOptimization(testReflectApplyNonCallable);
assertThrows(() => testReflectApplyNonCallable(), TypeError);
__native_OptimizeFunctionOnNextCall(testReflectApplyNonCallable);
assertThrows(() => testReflectApplyNonCallable(), TypeError);


function testReflectApplyNonArrayLike() {
  function f() {}
  return Reflect.apply(f, null, 42);
}

__native_PrepareFunctionForOptimization(testReflectApplyNonArrayLike);
assertThrows(() => testReflectApplyNonArrayLike(), TypeError);
__native_OptimizeFunctionOnNextCall(testReflectApplyNonArrayLike);
assertThrows(() => testReflectApplyNonArrayLike(), TypeError);
