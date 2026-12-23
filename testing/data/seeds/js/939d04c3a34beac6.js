function foo(i, deopt = false, deoptobj = null) {
    if (i == 0) {
        if (deopt) {
            // Trigger a soft deopt.
            deoptobj.bar();
        }
    } else {
        foo(i - 1, deopt, deoptobj);
    }
}

__native_PrepareFunctionForOptimization(foo);
foo(10);
foo(10);
__native_OptimizeFunctionOnNextCall(foo);
foo(10);

assertOptimized(foo);

foo(10, true, { bar: function(){} });

assertUnoptimized(foo);
