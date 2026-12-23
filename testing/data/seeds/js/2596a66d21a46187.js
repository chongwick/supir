function* myGen() { yield 1; }

function test(g) {
  let sum = 0;
  for (let x of g) sum += x;
  return sum;
}
__native_PrepareFunctionForOptimization(test);

let g = myGen();
let fake = {
  [Symbol.iterator]() {
    return {
      next: g.next
    };
  }
};

assertEquals(1, test(myGen()));
assertEquals(1, test(myGen()));

__native_OptimizeMaglevOnNextCall(test);
assertThrows(() => test(fake), TypeError);
assertUnoptimized(test);
