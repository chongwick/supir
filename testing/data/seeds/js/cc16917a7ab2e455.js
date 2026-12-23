function foo() {
  switch ([]) {
    default:
      const v12 = typeof 10;
      const v15 = v12 === "object" > v12;
      [-65536].indexOf( ...arguments);
      break;
    case {}:
      for (let i = 0; i < 5; i++) {
        function bar() { eval(); }
      }
  }
}
__native_PrepareFunctionForOptimization(foo);
foo();
foo();
__native_OptimizeMaglevOnNextCall(foo);
foo();
