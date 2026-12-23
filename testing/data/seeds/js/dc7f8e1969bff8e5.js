function f(x) {
  // TODO(v8:11457) If v8_dict_prototypes is enabled, then the prototype of |x|
  // in |main| is a dictionary mode object, and we cannot inline the storing of
  // x.foo, yet.
  if (!__native_IsDictPrototypesEnabled()) {
    __native_TurbofanStaticAssert(x.foo === 42);
  }
  return __native_IsBeingInterpreted();
}

function main(b, ret) {
  const x = new Object();
  const y = x;
  if (b) {
    return ret;
  } else {
    x.foo = 42;
    out = x;  // Prevent x's new map from dying too early.
    return f(y);
  }
}


__native_PrepareFunctionForOptimization(f);
__native_PrepareFunctionForOptimization(main);

f({a: 1});
f({b: 1});
f({c: 1});
f({d: 1});

assertTrue(main(true, true));
assertTrue(main(true, true));
assertTrue(main(false, true));
assertTrue(main(false, true));
__native_OptimizeFunctionOnNextCall(main);
assertFalse(main(false));
