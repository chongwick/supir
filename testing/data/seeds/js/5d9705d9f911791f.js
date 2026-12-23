let obj = { y: 19.5 };
let arr = [, 2.5];
function foo(limit) {
  let val = arr[0];

  for (let i = 0; i < limit; i += 1) {
      i += val;
      val = 40;
  }

  try { val.meh(); } catch (e) {}

  obj.y = val;
}

__native_PrepareFunctionForOptimization(foo);
foo(1);

__native_OptimizeMaglevOnNextCall(foo);
foo(0);
// {foo} should have deopted right after being optimized.
assertUnoptimized(foo);
assertEquals(undefined, obj.y);


__native_OptimizeMaglevOnNextCall(foo);
foo(0);
// {foo} should remain optimized now.
assertOptimized(foo);
assertEquals(undefined, obj.y);
