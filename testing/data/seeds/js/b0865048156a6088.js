let o = { x : "abc" };
o.x = []; // Making non-string, non-const, but still HeapObject

let string_wrapper = new String("abc");

function foo(c) {
  let phi1 = c ? 42 : 0x40000000;
  phi1 + 1; // inserting smi check

  let phi2 = c ? string_wrapper : phi1;
  o.x = phi2;

  return "" + phi2;
}

__native_PrepareFunctionForOptimization(foo);
assertEquals("abc", foo(true));

__native_OptimizeMaglevOnNextCall(foo);
assertEquals("abc", foo(true));

assertEquals(""+0x40000000, foo(false));
