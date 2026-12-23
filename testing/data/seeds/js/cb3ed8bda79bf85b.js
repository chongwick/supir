const obj = new class C extends async function () {}.constructor {}();
delete obj.name;

Number.prototype.__proto__ = obj;
function foo() {
  return obj.bind();
}

__native_PrepareFunctionForOptimization(foo);
foo();
obj[undefined] = Map, gc();
__native_OptimizeFunctionOnNextCall(foo);
foo();
