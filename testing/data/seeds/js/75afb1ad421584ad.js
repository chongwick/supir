function myString() {
  return { value: "abc" + "def" };
}

let x = myString().value;
function foo() {
  x = x;
}

__native_PrepareFunctionForOptimization(foo);
foo();
foo();
__native_OptimizeFunctionOnNextCall(foo);
foo();
