function f10(a) {
  // The param is either the string (this will throw) or the ArrayIterator.
  a.next();
}
__native_PrepareFunctionForOptimization(f10);

function foo() {
  const v5 = [-26843545];
  const v7 = v5.keys();
  let f8 = 0;
  const v9 = `dateStyle${f8}formatRange`; // Cons string
  try { f10(v9); } catch (e) { }
  f10(v7);
}
__native_PrepareFunctionForOptimization(foo);

foo();

__native_OptimizeMaglevOnNextCall(foo);

foo();
