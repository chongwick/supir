function pf() {}
__native_PrepareFunctionForOptimization(pf);
function tt() { throw "bla"; }
__native_PrepareFunctionForOptimization(tt);
async function f(f) {
  for (let i13 = 0; pf();) {
    await 1;
    tt();
  }
  const x = 1;
  function g() { return x };
  return g();
}

(async function() {
__native_PrepareFunctionForOptimization(f);
for (let i = 0; i < 9;i++) await f();
__native_OptimizeFunctionOnNextCall(f);
await f();
})();
