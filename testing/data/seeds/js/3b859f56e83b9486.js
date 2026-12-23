function f(b) { if (b) throw "help" }
function g(e,b) {
  for (const x of e) {
    try {} finally {}
    f(b);
  }
}

function h() {
  try {
    g([[1,2],[3,4]], true);
  } catch (e) {}
}

__native_NeverOptimizeFunction(f);
__native_PrepareFunctionForOptimization(g);
h();
h();
h();
h();
h();
__native_OptimizeMaglevOnNextCall(g);
h();
