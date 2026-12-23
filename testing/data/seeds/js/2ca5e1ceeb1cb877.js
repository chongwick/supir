function mkBound(depth) {
  function C() {}
  let g = C;
  for (let i = 0; i < depth; ++i) g = g.bind();
  return g;
}

// Constant callable.
const kDeep = mkBound(50000);
function constant_callable(o) {
  try {
    return o instanceof kDeep;
  } catch (e) {
    return 'threw';
  }
}
__native_PrepareFunctionForOptimization(constant_callable);
constant_callable({});
__native_OptimizeFunctionOnNextCall(constant_callable);
constant_callable({});

// Callable from instanceof feedback.
function feedback_callable(o, callable) {
  try {
    return o instanceof callable;
  } catch (e) {
    return 'threw';
  }
}
__native_PrepareFunctionForOptimization(feedback_callable);
feedback_callable({}, kDeep);
__native_OptimizeFunctionOnNextCall(feedback_callable);
feedback_callable({}, kDeep);

// Shallow bound chains still reduce correctly.
function C() {}
const bound = C.bind().bind();
function shallow(o) {
  return o instanceof bound;
}
__native_PrepareFunctionForOptimization(shallow);
assertTrue(shallow(new C()));
assertFalse(shallow({}));
__native_OptimizeFunctionOnNextCall(shallow);
assertTrue(shallow(new C()));
assertFalse(shallow({}));
