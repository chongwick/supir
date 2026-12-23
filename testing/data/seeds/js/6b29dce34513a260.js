function foo() {
  Error();
}

class A {}
class B extends A {
    constructor() {
        glb = new.target;        // -> new target is constant
        super();                 // -> call BuildInlinedAllocation
        foo();                   // -> trigger CHECK statement
        return 1;                // -> remove all uses of `this`
    }
}
var glb = B;
__native_PrepareFunctionForOptimization(B);
__native_PrepareFunctionForOptimization(foo);
assertThrows(()=>new B());
__native_OptimizeMaglevOnNextCall(B);
assertThrows(()=>new B());
