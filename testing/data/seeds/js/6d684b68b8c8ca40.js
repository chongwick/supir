function foo() {
  const the_array = [0, 0];
  function callback(element, index, array) {
    // Right-trim the array on each iteration, so that the second iteration
    // fails.
    array.shift();
    assertEquals(0, element);
  }
  the_array.forEach(callback);
}

__native_PrepareFunctionForOptimization(foo);
foo();
foo();
__native_OptimizeFunctionOnNextCall(foo);
foo();
