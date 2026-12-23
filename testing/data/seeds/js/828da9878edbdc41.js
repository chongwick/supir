function forin(o) {
  let s = 0;
  for (let i in o) {
    s += o[i];
  }
  return s;
}

let o = { x : 42, y : 19, z: 5 };

__native_PrepareFunctionForOptimization(forin);
assertEquals(66, forin(o));
__native_OptimizeFunctionOnNextCall(forin);
assertEquals(66, forin(o));
assertOptimized(forin);
