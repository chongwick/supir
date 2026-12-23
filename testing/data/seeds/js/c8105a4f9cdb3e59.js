function f(o) {
  o.get();
}

let obj = new Map();
__native_PrepareFunctionForOptimization(f);
f(obj);
f(obj);

obj.get = class C {};
assertThrows(() => f(obj), TypeError);
__native_OptimizeFunctionOnNextCall(f);
assertThrows(() => f(obj), TypeError);

// Test calling a closure of a class constructor throws a TypeError.
function g(a) {
  var f;
  f = class {};
  if (a == 1) {
    f = function() {};
  }
  f();
}

__native_PrepareFunctionForOptimization(g);
assertThrows(g, TypeError);
assertThrows(g, TypeError);
__native_OptimizeFunctionOnNextCall(g);
assertThrows(g, TypeError);
