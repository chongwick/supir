let sum = 0;
let deopt = false;
deopt = true; // breaking constness
deopt = false;

function baz(arg_deopt) {
  if (arg_deopt && deopt) {
    inner.arguments[0].x += 17;
  }
}
__native_NeverOptimizeFunction(baz);

function inner(o) {
  baz(o.x == 3);
}

function bar(e) {
  let o = { x : e };
  inner(o);
  o.x += 3;
  __native_AssertEscapeAnalysisElided(o);
  sum += o.x;
}

function foo(arr, v, arg_deopt) {
  let outer_obj = { x : v };
  arr.forEach(bar);
  deopt = arg_deopt;
  inner(outer_obj);
  __native_AssertEscapeAnalysisElided(outer_obj);
  return outer_obj.x;
}

__native_PrepareFunctionForOptimization(inner);
__native_PrepareFunctionForOptimization(bar);
__native_PrepareFunctionForOptimization(foo);
sum = 0;
assertEquals(9, foo([1, 2, 3, 4], 9, false));
assertEquals(22, sum);
sum = 0;
assertEquals(9, foo([1, 2, 3, 4], 9, false));
assertEquals(22, sum);


__native_OptimizeFunctionOnNextCall(foo);
sum = 0;
assertEquals(9, foo([1, 2, 3, 4], 9, false));
assertEquals(22, sum);
assertOptimized(foo);

deopt = true;
assertOptimized(foo); // No constness-dependency related deopt
sum = 0;
assertEquals(9, foo([1, 2, 3, 4], 9, false));
assertEquals(39, sum);
assertUnoptimized(foo);

// Reopting using this known deopt loop: we'll still do the same escape analysis
// optimization when reopting.
deopt = false;
__native_OptimizeFunctionOnNextCall(foo);
sum = 0;
assertEquals(20, foo([1, 2, 3, 4], 3, true));
assertEquals(22, sum);
assertUnoptimized(foo);
