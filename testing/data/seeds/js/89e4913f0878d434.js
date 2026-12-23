let g_undef = undefined;
let g_true = true;
let g_obj = { b: 1 };
let holey_double_arr = [1.1, , 2.2];

function getInt32(a, b) {
  let c1 = 1, c2 = 2, c3 = 3, c4 = 4, c5 = 5, c6 = 6, c7 = 7, c8 = 8;
  let d1 = 1, d2 = 2, d3 = 3, d4 = 4, d5 = 5, d6 = 6, d7 = 7, d8 = 8;
  return (a + b) | 0;
}

function abortFn(mode) {
  let a = 1, b = 2, c = 3, d = 4, e = 5, f = 6, g = 7, h = 8, i = 9;
  g_obj = mode ? g_obj : 1;
}

function storeBoth(mode, x, y) {
  if (mode) return;
  holey_double_arr[0] = x;
  holey_double_arr[1] = y;
}

let run_foo = true;
function foo(mode, cond, a, b) {
  if (!run_foo) return;
  let r = getInt32(a, b);
  if (mode) r = cond ? g_undef : g_true;
  let p = r;
  if (cond) {
    g_undef = r;
  } else {
    g_true = r;
    p = g_true;
    abortFn(mode);
  }
  storeBoth(mode, r, p);
}

function main(cond, a, b) {
  return foo(0, cond, a, b);
}

__native_PrepareFunctionForOptimization(getInt32);
__native_PrepareFunctionForOptimization(abortFn);
__native_PrepareFunctionForOptimization(storeBoth);
__native_PrepareFunctionForOptimization(foo);
__native_PrepareFunctionForOptimization(main);

storeBoth(0, 1.1, 2.2);
storeBoth(0, 1.1, 2.2);

foo(1, 1, 1, 2);
for (let i = 0; i < 60; i++) {
  foo(1, 0, i, i + 1);
}
run_foo = false;
main(0, 1, 2);
main(1, 1, 2);

__native_OptimizeFunctionOnNextCall(main);
main(0, 1, 2);

function addOddball(cond) {
  let v = cond ? undefined : true;
  return v + 1.5;
}
__native_PrepareFunctionForOptimization(addOddball);
assertTrue(Number.isNaN(addOddball(true)));
assertEquals(2.5, addOddball(false));
__native_OptimizeFunctionOnNextCall(addOddball);
assertTrue(Number.isNaN(addOddball(true)));
assertEquals(2.5, addOddball(false));

function cmpBoolean(cond) {
  let v = cond ? undefined : true;
  return v < 1.5;
}
__native_PrepareFunctionForOptimization(cmpBoolean);
assertTrue(cmpBoolean(false));
__native_OptimizeFunctionOnNextCall(cmpBoolean);
assertTrue(cmpBoolean(false));
assertFalse(cmpBoolean(true));

function storeHoley(cond) {
  let v = cond ? undefined : true;
  holey_double_arr[0] = v;
  holey_double_arr[1] = v;
}
__native_PrepareFunctionForOptimization(storeHoley);
storeHoley(true);
__native_OptimizeFunctionOnNextCall(storeHoley);
storeHoley(true);
assertEquals(undefined, holey_double_arr[0]);
assertEquals(undefined, holey_double_arr[1]);
