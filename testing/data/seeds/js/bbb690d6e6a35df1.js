class C {}
class D extends C { constructor() { super(...unresolved, 75) } }
D.__proto__ = null;

__native_PrepareFunctionForOptimization(D);
// ReferenceError because argument evaluation happens before calling the super
// constructor.
assertThrows(() => new D(), ReferenceError);
assertThrows(() => new D(), ReferenceError);
__native_OptimizeFunctionOnNextCall(D);
assertThrows(() => new D(), ReferenceError);
