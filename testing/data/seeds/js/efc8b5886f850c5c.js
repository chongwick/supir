var expected = undefined;

function foo() {
  var a = [0, , {}];
  a.shift();
  assertEquals(expected, a[0]);
};
__native_PrepareFunctionForOptimization(foo);
foo();
foo();
__native_OptimizeFunctionOnNextCall(foo);
foo();

expected = 42;
Array.prototype[0] = 153;
Array.prototype[1] = expected;
foo();

function bar() {
  var a = [0, , {}];
  a.shift();
  assertEquals(expected, a[0]);
};
__native_PrepareFunctionForOptimization(bar);
bar();
bar();
__native_OptimizeFunctionOnNextCall(bar);
bar();
