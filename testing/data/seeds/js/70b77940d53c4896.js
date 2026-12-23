const arr = [0.5, 1.5];

function* foo(n) {
  __native_OptimizeOsr();

  for (let i = 0; i < 5; i++) { }

  for (let j = 0; j < 5; j++) {
    function inner() { }
    yield 1;
  }

  arr.at(n);
}

__native_PrepareFunctionForOptimization(foo);
const x = foo(0);
x.includes();
foo(0).next();
