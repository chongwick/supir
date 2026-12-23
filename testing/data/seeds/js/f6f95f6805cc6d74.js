function bar() {}

function foo(b) {
  const a = [4.2];  // Object id = 0,
                    // double elements array is object id = 1
  function inner() {
    const o1 = {}    // Object id = 0 (again)
    const o2 = {}    // Object id = 1 (again)
    if (b) {
      bar();         // Deopt
    }
    return o2.d; // it should be undefined
                 // but if materialization is wrong, it can
                 // crash or return something else.
  }
  return inner(a);
}

__native_PrepareFunctionForOptimization(foo);
foo(false);
foo(false);
__native_OptimizeMaglevOnNextCall(foo);
foo(true);
