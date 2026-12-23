let change_elements = false

function maybe_change_elements(a) {
  if (change_elements) {
    let old = a[1];
    // Transition a to DOUBLE_ELEMENTS
    a[1] = 0.5;
    a[1] = old;
  }
}

function foo(a, f) {
  let sum = 0;
  a.forEach(v=>{
    sum += v;
    maybe_change_elements(a);
  })
  return sum;
}

__native_NeverOptimizeFunction(maybe_change_elements);
__native_PrepareFunctionForOptimization(foo);
assertEquals(3, foo([0,1,2]));
assertEquals(3, foo([0,1,2]));
__native_OptimizeMaglevOnNextCall(foo);
assertEquals(3, foo([0,1,2]));
change_elements = true;
foo([0,1,2]);
