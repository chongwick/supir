class C2 extends Object {
  constructor() {
    for (let i5 = 100;
         this;
         (() => {
           new Map(this);
         })()) {
         }
  }
}
class C9 extends C2 {
  constructor() {
    super();
  }
}

__native_PrepareFunctionForOptimization(C2);
__native_PrepareFunctionForOptimization(C9);
assertThrows(() => new C9(), ReferenceError,
             "Must call super constructor in derived class before accessing 'this' or returning from derived constructor");

__native_OptimizeFunctionOnNextCall(C9);
assertThrows(() => new C9(), ReferenceError,
             "Must call super constructor in derived class before accessing 'this' or returning from derived constructor");
