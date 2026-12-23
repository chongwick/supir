function extend_backing_store() {
  let o = { a: 1, b: 2, c: 3, d: 4 };
  let o2 = o;
  let o3 = o;
  o.p1 = 1;
  o2.p2 = 2;
  o2.p3 = 3;
  o2.p4 = 4;
  o2.p5 = 5;
  o2.p6 = 6;
  __native_MajorGCForCompilerTesting();
  o3.p7 = 7;
  return o;
}

__native_PrepareFunctionForOptimization(extend_backing_store);
extend_backing_store();
extend_backing_store();
__native_OptimizeFunctionOnNextCall(extend_backing_store);
assertEquals(7, extend_backing_store().p7);
