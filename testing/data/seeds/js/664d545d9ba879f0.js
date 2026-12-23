var o = {a:1.5};
o.a = 0;
var a = o.a;

function g() {
  return 1;
}

var o2 = {a:{}};

function f() {
  var result = {a: a};
  var literal = {x:g()};
  return [result, literal];
}

__native_PrepareFunctionForOptimization(f);
f();
f();
__native_OptimizeFunctionOnNextCall(f);
assertEquals(1, f()[1].x);
