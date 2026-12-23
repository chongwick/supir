function bar(a) {
  function in_bar(a, b) {
    a % b; // This emit a generic mod that can throw.
    return a;
  }
  __native_PrepareFunctionForOptimization(in_bar);
  in_bar({});
  if (a) {
    throw_before_this_function_is_not_defined();
  }
}

function foo() {
  try {
    function const_42() {
      return 42;
    }
    __native_PrepareFunctionForOptimization(const_42);
    const_42();
    bar(true);
  } catch {
  }
}

__native_PrepareFunctionForOptimization(bar);
__native_PrepareFunctionForOptimization(foo);
foo();

__native_OptimizeMaglevOnNextCall(foo);
foo();
