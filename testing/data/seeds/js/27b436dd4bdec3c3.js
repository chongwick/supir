function wrap(f) {
    return f();
}

let glob = [1.5, undefined, 0.0, 0.0];

function foo(x, y) {
  let a = wrap(() => y[x]);
  wrap(() => y ? a : 4);
}

__native_PrepareFunctionForOptimization(foo);
foo(0, glob);
foo(2, glob);
foo(2, glob);
foo(2, glob);
foo(3, glob);
foo(0, glob);
foo(1, glob);
foo(8, glob);
foo(3, glob);
foo(3, glob);

__native_OptimizeFunctionOnNextCall(foo);
foo(3, glob);
