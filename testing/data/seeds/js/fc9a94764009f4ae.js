function Thingy() {}
Thingy.prototype = {
  foo: function() { return 42; }
};

const x = new Thingy();

function f(o) {
  return o.foo();
}

__native_PrepareFunctionForOptimization(f);
assertEquals(42, f(x));
__native_OptimizeMaglevOnNextCall(f);
assertEquals(42, f(x));

Thingy.prototype.foo = function() { return 56; }
assertEquals(56, f(x));
