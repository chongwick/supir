var t = {foo: function() {}};

var f = function bar() {
  t.foo();
  assertEquals('function', typeof bar);
};
;
__native_PrepareFunctionForOptimization(f);
for (var i = 0; i < 10; i++) f();
__native_OptimizeFunctionOnNextCall(f);
t.number = 2;
f();
