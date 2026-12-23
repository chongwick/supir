Uint8ClampedArray.setFromHex = {};

function foo() {
  for (let i = 0; i < 5; i++) {
    __native_OptimizeOsr();
    const receiver = i || Uint8ClampedArray;
    try { receiver.sumPrecise(receiver); } catch (e) {}
    try { receiver.setFromHex(); } catch (e) {}
  }
}

__native_PrepareFunctionForOptimization(foo);
foo();
