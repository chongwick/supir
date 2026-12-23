var o = {a: undefined};

function store(o, v) {
  o.a = v;
}

store(o, undefined);
store(o, undefined);

function f(bool) {
  var o = {a: undefined};
  if (bool) {
    store(o, 1);
  }
  return o;
};
__native_PrepareFunctionForOptimization(f);
f(false);
f(false);
__native_OptimizeFunctionOnNextCall(f);
f(true);
