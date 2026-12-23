function RecObj() {
  this.a = this;
}

function baz() {}
__native_NeverOptimizeFunction(baz);

function foo() {
  // Creating a recursive object.
  const o = new RecObj();

  // Non-inlined function call, which will require a DeoptFrame, which will have
  // {o} as input.
  baz();

  // Keeping {o} alive so that it's in the DeoptFrame for the call above, but
  // making sure that it doesn't escape so that it can be elided.
  return o.e;
}

__native_PrepareFunctionForOptimization(foo);
__native_PrepareFunctionForOptimization(RecObj);
foo();
foo();

__native_OptimizeFunctionOnNextCall(foo);
foo();
