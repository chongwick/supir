function foo() {
  const proto = [];
  const obj = Object.create(proto);
  obj[1] = "";
  proto[1];
  proto.bla = 42;
};
__native_PrepareFunctionForOptimization(foo);
foo();
__native_OptimizeFunctionOnNextCall(foo);
foo();
