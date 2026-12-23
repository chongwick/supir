let glob = 0;

function* foo() {
  glob++;
}

__native_PrepareFunctionForOptimization(foo);
let gen = foo();
gen.next();

__native_OptimizeFunctionOnNextCall(foo);
gen = foo();
gen.next();
