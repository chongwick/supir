function bozo() {};
function MakeClosure() {
  return function f(use_literals) {
    if (use_literals) {
      return [1,2,3,3,4,5,6,7,8,9,bozo];
    } else {
      return 0;
    }
  }
}

// Create two closures that share the same literal boilerplates.
var closure1 = MakeClosure();
__native_PrepareFunctionForOptimization(closure1);
var closure2 = MakeClosure();
__native_PrepareFunctionForOptimization(closure2);
var expected = [1,2,3,3,4,5,6,7,8,9,bozo];

// Make sure we generate optimized code for the first closure after
// warming it up properly so that the literals boilerplate is generated
// and the optimized code uses CreateArrayLiteralShallow runtime call.
__native_PrepareFunctionForOptimization(closure1);
assertEquals(0, closure1(false));
assertEquals(expected, closure1(true));
__native_OptimizeFunctionOnNextCall(closure1);
assertEquals(expected, closure1(true));

// Optimize the second closure, which should reuse the optimized code
// from the first closure with the same literal boilerplates.
__native_PrepareFunctionForOptimization(closure2);
assertEquals(0, closure2(false));
__native_OptimizeFunctionOnNextCall(closure2);
assertEquals(expected, closure2(true));
