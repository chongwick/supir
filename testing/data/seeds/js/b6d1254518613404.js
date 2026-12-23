function sideEffect() {}
__native_NeverOptimizeFunction(sideEffect);

function f(n, holder) {
  let x = 0;
  holder.fn = function setX(v) {
    x = v;
  };
  sideEffect();
  let a = x;
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < 2; j++) {
      holder.fn(j + 1);
    }
    a += x;
  }
  return [a, x];
}

const holder = {fn: null};
__native_PrepareFunctionForOptimization(f);
for (let k = 0; k < 20; k++) {
  assertEquals([4, 2], f(2, holder));
}
__native_OptimizeFunctionOnNextCall(f);
assertEquals([4, 2], f(2, holder));
assertEquals([0, 0], f(0, holder));
