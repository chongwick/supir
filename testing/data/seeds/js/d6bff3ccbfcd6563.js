function baz(deopt) {
  if (deopt) {
    bar.arguments[0].x = 17;
  }
}
__native_NeverOptimizeFunction(baz);

function bar(o, deopt) {
  o.x = 12;
  baz(deopt);
}

function foo(arg, deopt) {
  let o = { x : arg };
  bar(o, deopt);
  return o;
}

__native_PrepareFunctionForOptimization(bar);
__native_PrepareFunctionForOptimization(foo);
assertEquals({ x : 12 }, foo(42, false));
assertEquals({ x : 12 }, foo(42, false));

__native_OptimizeFunctionOnNextCall(foo);
assertEquals({ x : 12 }, foo(42, false));
assertOptimized(foo);

// No deopt this time!
assertEquals({ x : 17 }, foo(42, true));
assertOptimized(foo);
