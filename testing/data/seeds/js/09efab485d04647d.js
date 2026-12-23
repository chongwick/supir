function f1() {
  return this;
}

function f2(x, value, type) {
  x instanceof type
}

function f3(a) {
  a.x = 0;
  if (a.x === 0) {
    a[1] = 0.1;
  }
  class B {
  }
  class C extends B {
    bar() {
      return super.foo()
    }
  }
  B.prototype.foo = f1;
  f2(new C().bar.call(), Object(), String);
}

__native_PrepareFunctionForOptimization(f3);
f3(new Array(1));
f3(new Array(1));
__native_OptimizeFunctionOnNextCall(f3);
f3(new Array(1));
