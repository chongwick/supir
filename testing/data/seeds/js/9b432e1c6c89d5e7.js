function foo(m) {
  let it = m.entries();
  let res = it.next().value;
  return res[0];
}

let m = new Map();
m.set(1, 2);

__native_PrepareFunctionForOptimization(foo);
foo(m);
foo(m);

__native_OptimizeFunctionOnNextCall(foo);
foo(m);
