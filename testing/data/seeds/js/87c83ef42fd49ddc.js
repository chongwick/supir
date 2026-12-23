var caught = 0;
var N = 2000

function bar(x) {
  return x === parseInt();
}

function foo(x) {
  if (x === undefined || x === null) return false;
  return DoestExist.call();
}

__native_PrepareFunctionForOptimization(bar);
__native_PrepareFunctionForOptimization(foo);

for (let i = 0; i < N; i++) {
  try {
    foo(!bar());
  } catch (e) {
    caught++;
  }
}
assertEquals(caught, N);
