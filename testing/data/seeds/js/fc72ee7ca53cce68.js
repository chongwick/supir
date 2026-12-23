function* myGen() {
  yield 1;
  throw new Error("myerror");
}

function test(g) {
  let sum = 0;
  for (let x of g) sum += x;
  return sum;
}
__native_PrepareFunctionForOptimization(test);

assertThrows(() => test(myGen()), Error, "myerror");
assertThrows(() => test(myGen()), Error, "myerror");

__native_OptimizeMaglevOnNextCall(test);
assertThrows(() => test(myGen()), Error, "myerror");
assertOptimized(test);
