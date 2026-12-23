function fn(a) {
  var [b] = a;
  return b;
}

__native_PrepareFunctionForOptimization(fn);
fn('a');
fn('a');
__native_OptimizeFunctionOnNextCall(fn);

fn('a');
