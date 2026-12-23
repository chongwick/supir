function bar(val) {
  val+val+val+val+val+val+val+val+val; // blocking eager inlining
  return val;
}

function foo(x) {
  let v = false;
  if (x) {
    let r = bar(true);
    let b = !!r; // Inserting a ToBoolean, so that Maglev know that {b} is a
                 // boolean.
    return !b;
  }  else {
    let r = bar(false);
    let b = !!r; // Inserting a ToBoolean, so that Maglev know that {b} is a
                 // boolean.
    return !b;
  }
}

__native_PrepareFunctionForOptimization(foo);
__native_PrepareFunctionForOptimization(bar);
assertEquals(false, foo(true));
assertEquals(true, foo(false));

__native_OptimizeMaglevOnNextCall(foo);
assertEquals(false, foo(true));
assertEquals(true, foo(false));
