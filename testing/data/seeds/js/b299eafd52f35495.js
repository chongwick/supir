function Foo() {}
Foo.prototype.x = 0;
function foo(f) {
  f.x = 1;
}
__native_PrepareFunctionForOptimization(foo);
foo(new Foo);
foo(new Foo);
__native_OptimizeFunctionOnNextCall(foo);
foo(new Foo);
assertEquals(Foo.prototype.x, 0);
