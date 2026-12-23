function* gen(x) {
  /1/.test(x);
  for (let i = 0; i < x.length; ++i) {
    for (let j = 0; j < 1; j++) {
      x--;
    }
  }
  yield x;
}
__native_PrepareFunctionForOptimization(gen);

let g = gen(1);
assertEquals({value: 1, done: false}, g.next());

__native_OptimizeMaglevOnNextCall(gen);
let g2 = gen(1);
assertOptimized(gen);
assertEquals({value: 1, done: false}, g2.next());
assertEquals({value: undefined, done: true}, g2.next());
