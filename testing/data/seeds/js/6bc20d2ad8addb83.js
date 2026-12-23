function soft_deopt() {}

function foo(b) {
    var x;
    if (!b) return 0;
    // We call a function here that will create a soft deopt
    // point and kill all nodes from this point on. This entails
    // that the function context will have no use, so we can elide
    // its allocation.
    soft_deopt();
    let bar  = function() {
        x = 42;
    }
    bar();
    return x;
}

__native_PrepareFunctionForOptimization(foo);
assertEquals(0, foo(false));

__native_OptimizeMaglevOnNextCall(foo);
assertEquals(0, foo(false));
assertTrue(isOptimized(foo));

// This will deopt and the context will be materialized during
// deoptimization.
assertEquals(42, foo(true));
assertFalse(isOptimized(foo));
