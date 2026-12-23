const test = RegExp.prototype.test;

function optimize(f) {
  __native_PrepareFunctionForOptimization(f);
  f("a");
  f("b");
  __native_OptimizeFunctionOnNextCall(f);
}

function f(s) { return test.call(/a/, s); }
optimize(f);
assertTrue(f("a"));
assertFalse(f("b"));

let calls = 0;
RegExp.prototype.exec = function(s) { calls++; return null; };
assertFalse(f("a"));
assertEquals(1, calls);

optimize(f);
assertFalse(f("a"));
assertEquals(4, calls);
