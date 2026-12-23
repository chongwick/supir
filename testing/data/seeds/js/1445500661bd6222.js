function bar(x) {
  const len = x.length;
  return len ^ 2;
}

const Constr = {}.constructor;

function foo() {
  const obj = Constr("getOwnPropertyDescriptors");

  bar("p");
  bar(obj);
}

__native_PrepareFunctionForOptimization(foo);
__native_PrepareFunctionForOptimization(bar);
foo();

__native_OptimizeFunctionOnNextCall(foo);
foo();
