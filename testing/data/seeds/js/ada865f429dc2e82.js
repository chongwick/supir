function bar(b) {
  if (b) {
    throw_before_this_function_is_not_defined();
  }
}

function foo(a, b) {
  let r = a >>> b;
  try {
    bar();
    r = 45;
    const o = {
      get g() {
        return r;
      },
    };
    bar(true);
  } catch(e) {
    return r + 1;
  }
}

__native_PrepareFunctionForOptimization(foo);
foo();
foo();
__native_OptimizeFunctionOnNextCall(foo);
foo();
