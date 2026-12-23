function nop() {}
__native_NeverOptimizeFunction(nop);

function foo(o) {
  o.oh;
  nop();
  o.no;
}

__native_PrepareFunctionForOptimization(foo);
foo({});
foo(1);
__native_OptimizeFunctionOnNextCall(foo);
foo(2);
