const a = {toString: () => {
  console.log("print arguments", print.arguments);
}};

function g(x) {
  print(x);
}

__native_PrepareFunctionForOptimization(g);
g(a);
g(a);
__native_OptimizeFunctionOnNextCall(g);
g(a);
