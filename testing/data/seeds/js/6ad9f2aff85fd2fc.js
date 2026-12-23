function bar(a) {
  let ret;
  for (let i = 0; i < 2; i++) ret = a[i];
  return [ret];
}

const arr = [0.0, , 14.14];

__native_PrepareFunctionForOptimization(bar);
bar(arr);
__native_OptimizeFunctionOnNextCall(bar);

const result = bar(arr);
const withoutHoles = result.filter(x => true);
assertEquals(1, withoutHoles.length);
assertEquals(undefined, withoutHoles[0]);
