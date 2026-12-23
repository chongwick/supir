let hf64_arr = [ 1.5, /*hole*/, 3.5 ];
hf64_arr[0] = 3.2; // making sure {hf64_arr} isn't const.

function foo(c, o, idx) {
  let phi = c ? o.x : hf64_arr[idx];
  return phi ^ 4;
}

let o = { x : 42 };
o.x = 25;

__native_PrepareFunctionForOptimization(foo);
assertEquals(29, foo(true, o));
assertEquals(7, foo(false, o, 0));
assertEquals(4, foo(false, o, 1));

__native_OptimizeFunctionOnNextCall(foo);
assertEquals(29, foo(true, o));
assertEquals(7, foo(false, o, 0));
assertEquals(4, foo(false, o, 1));
