function f(r) {
  let pos;
  while ('a'.startsWith('b', pos)) { do { pos = 1; } while (pos); }
  if (r) r.push(pos);
}

__native_PrepareFunctionForOptimization(f);
let a = [{}];
assertEquals(undefined, f(a));
assertEquals([{}, undefined], a);
let b = [1];
assertEquals(undefined, f(b));
assertEquals([1, undefined], b);

__native_OptimizeMaglevOnNextCall(f);
let c = [1];
assertEquals(undefined, f(c));
assertEquals([1, undefined], c);
