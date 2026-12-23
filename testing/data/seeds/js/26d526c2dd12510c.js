let obj = { a: 42 }

function foo() {
  // Force GC on the next allocation to trigger heap verification.
  __native_SimulateNewspaceFull();

  // Transitioning store. Must not be eliminated.
  this.f = obj;

  this.f = {
    a: 43
  };
}

__native_PrepareFunctionForOptimization(foo);
var a;
a = new foo();
a = new foo();
__native_OptimizeFunctionOnNextCall(foo);
a = new foo();
assertEquals(43, a.f.a);
