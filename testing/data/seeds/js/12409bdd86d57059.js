function foo(arg) {
  if (arg.f)
    return true;
  else
    return false;
}

let o = {f: __native_GetUndetectable()};

__native_PrepareFunctionForOptimization(foo);
assertFalse(foo(o));
assertFalse(foo(o));
__native_OptimizeMaglevOnNextCall(foo);
assertFalse(foo(o));
