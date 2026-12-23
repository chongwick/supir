function forin (a)
{
  for (var c in a)
  {
    a["b"] = a.b;
    return a[c];
  }
}

let a = {a: 1, b: 2};
let b = {a: 1, b: 2};
let c = {a: 1.1, b: 2};

__native_PrepareFunctionForOptimization(forin);
__native_OptimizeFunctionOnNextCall(forin);
forin(a);

__native_OptimizeFunctionOnNextCall(forin);
forin(a);

var x = forin(b);
assertEquals(1, x);
b["a"] = 1.2;
assertEquals(1, x);
