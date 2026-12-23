function factory() {
  var v = 0;
  function inner(hh, o) {
    v = o;
    hh();
    return v;
  }
  function outer(fn, marker) {
    const h = () => { v = 1.1; };
    return fn(h, marker);
  }
  return { inner, outer };
}

const keep = [];
for (let i = 0; i < 5; i++) {
  const f = factory();
  __native_PrepareFunctionForOptimization(f.inner);
  for (let j = 0; j < 5; j++) f.inner(() => {}, 0);
  keep.push(f);
}

const { inner, outer } = factory();
__native_PrepareFunctionForOptimization(inner);
__native_PrepareFunctionForOptimization(outer);

const marker = { x: 42 };
for (let i = 0; i < 30; i++) assertEquals(1.1, outer(inner, marker));

__native_OptimizeMaglevOnNextCall(outer);
assertEquals(1.1, outer(inner, marker));
