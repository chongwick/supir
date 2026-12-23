function prettyPrint(str) {
  print(str);
}

function foo(f) {
  try {
    __getRandomProperty(); // Throws
  } catch (e) {
    prettyPrint();
  }

  try {
    f();
    f();
  } catch (e) {
  }
  prettyPrint(prettyPrint());
}

function bar() {
  foo();
}

foo(bar);

let arr = [0.5];

function test(undf) {
  undf + 0.5;
  arr[0] = undf;
  prettyPrint(arr);
}

__native_PrepareFunctionForOptimization(test);
test();
__native_OptimizeMaglevOnNextCall(test);
test();
