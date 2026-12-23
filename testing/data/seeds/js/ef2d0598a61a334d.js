function nop() {}
__native_NeverOptimizeFunction(nop);

// Merging two distinct collapsed off-graph Identity phis in CreateSnapshotFor
// must unwrap aliases before checking value representations (otherwise both
// report ValueRepresentation::kNone and create a kNone Phi).
function foo(cond) {
  const obj = { x: 1, y: 3, z: 1 };
  let sum = 0;
  for (let i = 0; i < 2; i++) {
    let saved_x = obj.x;
    let saved_z = obj.z;
    if (cond) {
      let j = 0;
      do {
        nop();
        obj.y = obj.x;
        obj.x = saved_x;
      } while (++j < 2);
    } else {
      let k = 0;
      do {
        nop();
        obj.y = obj.z;
        obj.z = saved_z;
      } while (++k < 2);
    }
    sum += obj.y;
    obj.y = 1;
    obj.x = 2;
    obj.z = 2;
  }
  __native_AssertEscapeAnalysisElided(obj);
  return sum + obj.x + obj.y + obj.z;
}

__native_PrepareFunctionForOptimization(foo);
assertEquals(8, foo(true));
assertEquals(8, foo(false));

__native_OptimizeFunctionOnNextCall(foo);
assertEquals(8, foo(true));
assertEquals(8, foo(false));
assertOptimized(foo);
