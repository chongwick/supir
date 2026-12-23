function foo(a, c){
  for(var f in c) {
    if ("object" === typeof c[f]) {
      a[f] = c[f];
      foo(a[f], c[f]);
    }
  }
};
__native_PrepareFunctionForOptimization(foo);

c = {
  "one" : { x : 1},
  "two" : { x : 2},
  "thr" : { x : 3, z : 4},
};

foo({}, c);
foo({}, c);
__native_OptimizeFunctionOnNextCall(foo);
foo({}, c);
