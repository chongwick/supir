function f() {
  let r = [];
  let o1 = { x: 5 };
  let o2 = { y: 5, inner: { n: 5 } };
  r.push(o1);
  r.push(o2);
  return r;
}

__native_PrepareFunctionForOptimization(f);
{
  let r = f();
  f();

  // Deprecate all the maps.
  r[0].x = 5.5;
  r[1].y = 5.5;
  r[1].inner.n = 5.5;
}
// We will optimize despite deprecated maps in the boilerplates.
// until code finalization.
__native_OptimizeFunctionOnNextCall(f);
f();
assertOptimized(f);
