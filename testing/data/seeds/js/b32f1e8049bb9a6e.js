let saved_array;
function tagged_function(a) {
  saved_array = a;
  return "something";
}

function foo(b) {
  let a = tagged_function`hello ${b}`;
  return a + " " + b;
}

__native_PrepareFunctionForOptimization(foo);
foo();
foo();
__native_OptimizeFunctionOnNextCall(foo);
foo();

// Case Two: the template hasn't been initialized at the point we
// do optimized compile.
function bar(b) {
  if (b) {
    let a = tagged_function`initialized late ${b}`;
    b = a;
  }
  return b;
}

__native_PrepareFunctionForOptimization(bar);
bar();
bar();
__native_OptimizeFunctionOnNextCall(bar);
bar(true);

let saved_array_from_optimized_call = saved_array;

// Finally, ensure that if the function is deoptimized, the tagged-template
// code still runs. This is useful to test because TurboFan doesn't cache
// the tagged template in the feedback vector if it has to create it.
__native_DeoptimizeFunction(bar);
bar(true);

// Furthermore, we want to ensure that the JSArray passed to the function
// is the same.
assertSame(saved_array_from_optimized_call, saved_array);
