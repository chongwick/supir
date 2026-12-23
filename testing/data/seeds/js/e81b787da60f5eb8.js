class A {}

var origA = A;

function create() {
  return new A();
}

__native_PrepareFunctionForOptimization(create);
create();

__native_OptimizeFunctionOnNextCall(create);
var o1 = create();
assertOptimized(create);
assertTrue(o1 instanceof A);

// Change what A is.
var newACalled = false;
A = function() { newACalled = true; }

assertUnoptimized(create);
var o2 = create();
assertFalse(o2 instanceof origA);
assertTrue(o2 instanceof A);
assertTrue(newACalled);
