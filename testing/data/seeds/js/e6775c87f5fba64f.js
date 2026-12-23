function foo(arg, out_obj) {
  let o = { x : arg };
  out_obj.y = o;
  return 42;
}

let o = {};

__native_PrepareFunctionForOptimization(foo);
foo(42, o);
assertEquals({ y : { x : 42 } }, o);
o = {};

foo(42, o);
assertEquals({ y : { x : 42 } }, o);
o = {};


__native_OptimizeFunctionOnNextCall(foo);
foo(42, o);
assertEquals({ y : { x : 42 } }, o);
assertOptimized(foo);
