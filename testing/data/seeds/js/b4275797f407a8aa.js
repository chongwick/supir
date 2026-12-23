function storeThenReload(holder, other, x, z) {
  holder.p = x;
  other.p = 1;
  let y = holder.p;
  let v1 = y.v;
  z.v = 99;
  __native_TurbofanStaticAssert(v1 === y.v);
}

function loadThenReload(holder, other, z) {
  let x = holder.p;
  other.p = 1;
  let y = holder.p;
  let v1 = y.v;
  z.v = 99;
  __native_TurbofanStaticAssert(v1 === y.v);
  return x;
}

function storeThroughEliminatedLoad(holder, other, x, z) {
  let v1 = z.v;
  holder.p = x;
  other.p = 1;
  let y = holder.p;
  y.v = 99;
  __native_TurbofanStaticAssert(v1 === z.v);
}

let x = { v: 1 };
x.v = 2;

let holder1 = { p: 1, a: 1 };
holder1.p = x;
holder1.p = 1;
holder1.p = x;

let holder2 = { p: 1, b: 1 };
holder2.p = x;
holder2.p = 1;
holder2.p = x;

let other = { p: 1, c: 1 };
other.p = 2;

let z = { v: 1, d: 1 };
z.v = 2;

__native_PrepareFunctionForOptimization(storeThenReload);
storeThenReload(holder1, other, x, z);
storeThenReload(holder2, other, x, z);
__native_OptimizeFunctionOnNextCall(storeThenReload);
storeThenReload(holder1, other, x, z);

__native_PrepareFunctionForOptimization(loadThenReload);
assertEquals(x, loadThenReload(holder1, other, z));
assertEquals(x, loadThenReload(holder2, other, z));
__native_OptimizeFunctionOnNextCall(loadThenReload);
assertEquals(x, loadThenReload(holder1, other, z));

__native_PrepareFunctionForOptimization(storeThroughEliminatedLoad);
storeThroughEliminatedLoad(holder1, other, x, z);
storeThroughEliminatedLoad(holder2, other, x, z);
__native_OptimizeFunctionOnNextCall(storeThroughEliminatedLoad);
storeThroughEliminatedLoad(holder1, other, x, z);
