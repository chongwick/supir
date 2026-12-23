function baz(deopt) {
  if (deopt) {
    bar.arguments[0].y.x = 17;
  }
}
__native_NeverOptimizeFunction(baz);

function bar(o, deopt) {
  o.y.x = 12;
  baz(deopt);
}

function foo(arg, deopt) {
  let o1 = { x : arg };
  let o2 = { y : o1 };
  bar(o2, deopt);
  return o2;
}

__native_PrepareFunctionForOptimization(bar);
__native_PrepareFunctionForOptimization(foo);
assertEquals({y : { x : 12 } }, foo(42, false));
assertEquals({y : { x : 12 } }, foo(42, false));

__native_OptimizeFunctionOnNextCall(foo);
assertEquals({y : { x : 12 } }, foo(42, false));
assertOptimized(foo);

assertEquals({y : { x : 17 } }, foo(42, true));
assertOptimized(foo);
