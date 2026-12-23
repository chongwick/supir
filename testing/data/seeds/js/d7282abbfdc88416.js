let x = 100;
function f(osr) {
  try { let x; ()=>x; throw "bla" } catch(e) {};
  let y;
  for (let i = 0; i < 10; i++) {
    if (osr) __native_OptimizeOsr();
    osr = false;
    y = x;
  }
  return y;
}

__native_PrepareFunctionForOptimization(f);
f(false);
f(false);
f(false);
f(false);
assertEquals(100, f(true));
