const obj = new class A extends async function
() {}
.constructor {}
();
delete obj.name;
Number.prototype.__proto__ = obj;
function foo() {
  return obj.bind();
};
__native_PrepareFunctionForOptimization(foo);
foo();
foo();
__native_OptimizeFunctionOnNextCall(foo);
foo();
