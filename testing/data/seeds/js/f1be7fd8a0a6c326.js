function transition_backing_store() {
  let o = { a: 1, b: 2, c: 3, d: 4 };
  // Use a separate local alias (`o2`) so `o2.e = 25` gets its own monomorphic
  // feedback slot instead of sharing a polymorphic transition+store slot with
  // `o.e = 42`.
  let o2 = o;
  o.e = 42;
  __native_MajorGCForCompilerTesting();
  o2.e = 25;
  return o;
}

__native_PrepareFunctionForOptimization(transition_backing_store);
transition_backing_store();
transition_backing_store();
__native_OptimizeFunctionOnNextCall(transition_backing_store);
assertEquals(25, transition_backing_store().e);
