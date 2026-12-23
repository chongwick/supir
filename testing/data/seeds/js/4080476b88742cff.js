class SomeError {}

function prettyPrinted(value) {
  function prettyPrint() {
    switch (typeof value) {}
  }
  return typeof value;
}

function fail(name_opt) {
  throw new SomeError(() =>   name_opt);
}

function bar(expected) {
  fail(expected + " +- " + prettyPrinted());
}

function foo() {
  for (let i = 0; i < 10; i++) {
    let x = i / 1257;

    try { bar(0); } catch (e) {}
  }
}

__native_PrepareFunctionForOptimization(bar);
__native_PrepareFunctionForOptimization(foo);
foo();

__native_OptimizeFunctionOnNextCall(foo);
foo();
