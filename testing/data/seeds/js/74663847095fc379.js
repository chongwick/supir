const N = 33000;
let params = [];
for (let i = 0; i < N; i++) params.push("p" + i.toString(36));

const src =
  "function bigargs(" + params.join(",") + "){ return arguments[0]; }" +
  " function caller(){ return bigargs(1); }";
(0, eval)(src);

__native_PrepareFunctionForOptimization(bigargs);
bigargs(1);
bigargs(1);

__native_PrepareFunctionForOptimization(caller);
caller();
caller();
__native_OptimizeFunctionOnNextCall(caller);
caller();
