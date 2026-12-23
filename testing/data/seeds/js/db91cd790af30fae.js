var v = 0;
function foo(a) {
  v = a;
}
this.x = 0;
delete x;

__native_PrepareFunctionForOptimization(foo);
foo();
foo();
__native_OptimizeFunctionOnNextCall(foo);
foo();
assertEquals(undefined, v);

Object.freeze(this);

__native_PrepareFunctionForOptimization(foo);
foo(4);
foo(5);
__native_OptimizeFunctionOnNextCall(foo);
foo(6);
assertEquals(undefined, v);
