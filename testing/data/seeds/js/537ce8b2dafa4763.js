function set_inner_foo(o) {
  o.inner.foo = {};
}

function makeObj() {
  return {
    inner: {
      ['foo']: 0
    }
  };
}

function round() {
  var o = makeObj();
  set_inner_foo(o);
  __native_OptimizeFunctionOnNextCall(set_inner_foo);
  set_inner_foo(o);
  return o;
}

__native_PrepareFunctionForOptimization(makeObj);
__native_PrepareFunctionForOptimization(set_inner_foo);
round();
gc();
round();
gc();

__native_OptimizeFunctionOnNextCall(makeObj);
round();
