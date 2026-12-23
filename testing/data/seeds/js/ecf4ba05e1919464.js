function makeObj() {
  const o = {};
  o.a = 1;
  o.b = 2;
  o.c = 3;
  return o;
}

const obj = makeObj();

function f(o, doOsr) {
  let sum = 0;
  let iter = 0;
  let sink = null;
  for (const k in o) {
    iter++;
    if (doOsr && iter === 1) __native_OptimizeOsr();
    // Let the allocation below trigger a GC between the two keyed loads.
    if (doOsr && iter === 2) __native_SimulateNewspaceFull();
    sum += o[k];
    sink = {a: iter};
    sum += o[k];
  }
  return [sum, sink];
}

__native_PrepareFunctionForOptimization(f);
assertEquals(12, f(obj, false)[0]);
assertEquals(12, f(obj, false)[0]);

// The GC trims the descriptor array shared with this dead child map and
// thereby sets owns_descriptors in the bit_field3 of obj's map.
(function createDeadChildMap() {
  const tmp = makeObj();
  tmp.extra = 999;
})();

assertEquals(12, f(obj, true)[0]);
