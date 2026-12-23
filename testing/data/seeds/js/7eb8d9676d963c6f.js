function f(x) {
  return x.a;
}

function Foo(a) {
  this.a = a;
}

function Goo(a) {
  this.a = a;
}

__native_PrepareFunctionForOptimization(f);

var o1 = new Foo(42);
var o2 = new Goo(4.2);

assertEquals(f(o1), 42);
assertEquals(f(o2), 4.2);

__native_OptimizeMaglevOnNextCall(f);

assertEquals(f(o1), 42);
assertEquals(f(o2), 4.2);
