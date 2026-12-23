class C {
  method() {
    undefinedFunction();
  }
}

function foo(o) {
  try { o.method([]); } catch (e) {}
}
let c = new C();

__native_PrepareFunctionForOptimization(foo);
foo(c);
foo({});

__native_OptimizeFunctionOnNextCall(foo);
foo(c);
