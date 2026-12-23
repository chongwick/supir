function setA(o, val) {
  o.a = val;
}

function Foo() {
  this.a = 0;
}

var foo = new Foo();

__native_PrepareFunctionForOptimization(setA);

setA(foo, 1);
assertEquals(foo.a, 1);
setA(foo, 2);
assertEquals(foo.a, 2);

__native_OptimizeMaglevOnNextCall(setA);

setA(foo, 42);
assertEquals(foo.a, 42);
