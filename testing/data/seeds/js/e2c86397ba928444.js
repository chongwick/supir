function foo() {
  return undefined;
}

function opt(){
  let a = 4096;
  let b = 13;
  for (let i = 0; i < 10; i++) {
    try {
      let f = foo()
      ++b;
      let c = '' ** b;
      a = i >>> c;
      f();
    } catch {
    }
  }
  return a;
}

__native_PrepareFunctionForOptimization(opt);
assertEquals(9, opt());
__native_OptimizeMaglevOnNextCall(opt);
assertEquals(9, opt());
