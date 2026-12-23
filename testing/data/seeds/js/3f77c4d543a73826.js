const v9 = new Int16Array(122);

function f20() {}
const prom = new Promise(f20);

function test(x) {
  new prom.constructor(x);
}

function foo(x) {
  __native_PrepareFunctionForOptimization(test);
  test(x);
  __native_OptimizeFunctionOnNextCall(test);
  return foo;
}

const c = foo(foo);
assertThrows(() => v9.find(c, {}), TypeError, "Promise resolver 0 is not a function");
