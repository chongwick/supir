function f(o1, o2, n) {
  if (n) {
    let w = o1;
    w.p;
  } else {
    let w = o1;
    w.p;
  }

  let x = o1.p;
  let b = o2;
  let total = 0;
  for (let i = 0; i < 10; i++) {
    b.p = i;
    total += o1.p;
    if (i === 2) {
      o1.q = 5;
      b = o1;
    }
  }
  return total + x;
}

__native_PrepareFunctionForOptimization(f);
f({p: 7}, {p: 7, r: 1}, 0);
f({p: 7}, {p: 7, r: 1}, 1);
__native_OptimizeFunctionOnNextCall(f);

let res = f({p: 7}, {p: 7, r: 1}, 0);
assertEquals(70, res);
assertOptimized(f);
