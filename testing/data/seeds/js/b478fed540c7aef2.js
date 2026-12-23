class A {}

var x = Function;

class B extends A {
  constructor() {
    x = new.target;
    super();
  }
}
function construct() {
  return Reflect.construct(B, [], Function);
}
__native_PrepareFunctionForOptimization(B);
construct();
construct();
__native_OptimizeMaglevOnNextCall(B);
var arr = construct();
console.log(arr.prototype);
