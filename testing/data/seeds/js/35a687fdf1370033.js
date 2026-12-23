function incAroundAllocation(ta, n) {
  let keep = null;
  for (let i = 0; i < n; i++) {
    ta[0]++;
    keep = [i];
    ta[1]++;
  }
  return keep;
}

// A loop back edge between the two accesses: the access before the loop
// dominates the one in the loop body, and the allocation follows the latter.
function incAcrossBackEdge(ta, n) {
  let keep = null;
  ta[0] += n;
  for (let i = 0; i < n; i++) {
    ta[1]++;
    keep = [i];
  }
  return keep;
}

// Each call allocates more than half of the new space, so that most calls see
// a scavenge while their typed array is still young.
const kIterations = 20000;

function test(inc) {
  __native_PrepareFunctionForOptimization(inc);
  inc(new Uint32Array(8), 10);
  __native_OptimizeFunctionOnNextCall(inc);
  for (let k = 0; k < 20; k++) {
    const ta = new Uint32Array(8);
    inc(ta, kIterations);
    assertEquals(kIterations, ta[0]);
    assertEquals(kIterations, ta[1]);
  }
  assertOptimized(inc);
}

test(incAroundAllocation);
test(incAcrossBackEdge);
