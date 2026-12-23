class Derived extends Number {}

let active = true;

function foo(mode) {
  if (!active) return;
  let c = undefined;
  let d = -1;
  if (mode) {
    c = Derived;
    d = 1;
  }
  for (let i = 0; i < 1; i++) {
    for (let k = 0; k < 1; k++) {}
    new c();
    new c();
    0 / d;
    c = Derived;
  }
}

function main() {
  return foo();
}

__native_PrepareFunctionForOptimization(Derived);
__native_PrepareFunctionForOptimization(foo);
__native_PrepareFunctionForOptimization(main);

foo(true);
active = false;
main();

__native_OptimizeFunctionOnNextCall(main);
main();
