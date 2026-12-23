let cst = 11;

let o = { x : 17 };
o.x = 25;

function foo(c) {
  for (let i = 0; i < 42; i++) {
    if (i == 11) {
      cst = i; // Will insert a CheckValueEqualsInt32
      o.x = i; // Will not insert a CheckSmi because CheckValueEqualsInt32
               // registers an Smi-sized Int32 constant alternative.
    }
  }
}

__native_PrepareFunctionForOptimization(foo);
foo(true);
foo(true);

o.x = 42;

__native_OptimizeMaglevOnNextCall(foo);
foo(true);

assertEquals(11, cst);
assertEquals(11, o.x);
