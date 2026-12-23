function foo() {}
foo.__defineGetter__(undefined, function() {});

function bar() {}
function baz(x) {
  return x instanceof bar;
};
__native_PrepareFunctionForOptimization(baz);
;
__native_OptimizeFunctionOnNextCall(baz);
baz();
Object.setPrototypeOf(bar, null);
bar[Symbol.hasInstance] = function() {
  return true;
};
assertTrue(baz());
