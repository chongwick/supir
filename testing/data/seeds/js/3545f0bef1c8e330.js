const args = new Array(35000).fill('arg');

// Regression test for ReduceJSCreateAsyncFunctionObject.
function outer_async() {
  async function g(replace_me) {}
  __native_PrepareFunctionForOptimization(g);
  __native_OptimizeFunctionOnNextCall(g);
  new Promise(g);
}

const outer_async_many_args = outer_async.toLocaleString().replace('replace_me', args);
eval(outer_async_many_args);
outer_async();

// Regression test for ReduceJSCreateBoundFunction.
function outer_bind(arg) {
  function b() { return 42; };
  return b.bind(null, replace_me);
}

const outer_bind_many_args = outer_bind.toLocaleString().replace('replace_me', args);
eval(outer_bind_many_args);
__native_PrepareFunctionForOptimization(outer_bind);
outer_bind();
__native_OptimizeFunctionOnNextCall(outer_bind);
outer_bind();
