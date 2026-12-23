function foo(o, arr) {
  let v1 = +o.x;

  for (let i = 0; i < o.x; i++) {
    __native_TurbofanStaticAssert(v1 == o.x);
    arr[i] = 42;
  }

  __native_TurbofanStaticAssert(v1 == o.x);
}

let arr = [1, 2, 3, 4, 5, 6];
arr[0] = 42; // Making {arr} non-const and non-COW.
let o = { x : 5 };
o.x++; // Making o.x non-const.

__native_PrepareFunctionForOptimization(foo);
foo(o, arr);
foo(o, arr);

__native_OptimizeFunctionOnNextCall(foo);
foo(o, arr);
