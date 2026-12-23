async function f1(x) {
  for (let i = 0; i < 1; i++) {
    try { i[i](23n, 12); } catch {}
  }
  try {
    await "-4294967296";
  } catch {}
  try {
    Object.defineProperty(this,  'x', {
      set: function (value) {x;}
    });
  } catch {}
}
__native_PrepareFunctionForOptimization(f1);
try {f1()} catch {};
__native_OptimizeFunctionOnNextCall(f1);
try {f1()} catch {};
