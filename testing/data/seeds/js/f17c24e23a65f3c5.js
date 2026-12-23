function bar(x) {
  x+x+x+x+x+x+x+x+x+x+x+x+x; // preventing eager inlining
  return false;
}

function foo() {
  let phi;
  if (bar()) {
    phi = 42;
  } else {
    phi = 17;
  }
  phi += 2;
  __native_TurbofanStaticAssert(phi == 19);
}

__native_PrepareFunctionForOptimization(bar);
__native_PrepareFunctionForOptimization(foo);
foo();
foo();

__native_OptimizeFunctionOnNextCall(foo);
foo();
