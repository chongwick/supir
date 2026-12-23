class superClass {
  constructor() {}
}

class subClass extends superClass {
  constructor() {
    super();
  }
}

function f() {
  new subClass();
};
__native_PrepareFunctionForOptimization(f);
f(); // We need this to collect feedback, so that subClass gets inlined in f.
__native_OptimizeFunctionOnNextCall(f);
f();
