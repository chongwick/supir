function foo(g) {
    var obj = {};
    obj.prop0 = function () {
      try {
        if(g) __call_nonexisting_function();
        return 3.1;
      } catch (e) {}
    }();

    return obj;
}

__native_PrepareFunctionForOptimization(foo);
foo(false);
foo(false);
__native_OptimizeMaglevOnNextCall(foo);
foo(false);
assertOptimized(foo);
foo(true);
// foo needs to trigger a deopt because we see an undefined for the HeapNumber
// field.
assertUnoptimized(foo);
