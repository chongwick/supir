class C { constructor(x) { this.a = x; } };
class D { constructor(x) { this.a = x; } };

function foo(){
  var x = new C(7);
  var y = new D(x);
  var z = y.a;
  __native_DeoptimizeNow();
  assertEquals(7, z.a);
}

__native_PrepareFunctionForOptimization(foo);
foo();
foo();
foo();
foo();
__native_OptimizeFunctionOnNextCall(foo)
foo();
