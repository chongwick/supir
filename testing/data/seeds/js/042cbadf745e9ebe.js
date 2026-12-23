const p = Promise.resolve();
const h_arr = [, 1.5];
function deopt(o) { return o.x; }
var cst = 'a';

function foo(c, v, mode) {
  let x;
  if (v !== undefined) { deopt(1); x = v; }
  for (let i = 0; i < 1; i++) {
    if (!c) { x = undefined; continue; }
    if (v) cst = x; else ~x;
    let phi = x;
    for (let l = 0; l < 1; l++) {
      if (v) return;
      h_arr[1] = phi;
      phi = x;
    }
    const u = phi | i;
    let y = u;
    for (let k = 0; k < 2; k++) { ~y; y = u; }
    if (mode === 0) return p.then(y);
    if (mode === 1) return p.then(undefined, y);
    return p.catch(y);
  }
}

__native_PrepareFunctionForOptimization(foo);
foo(1, 'a');
foo(1, 0, 0);
foo(1, 0, 1);
foo(1, 0, 2);
__native_PrepareFunctionForOptimization(deopt);
__native_OptimizeFunctionOnNextCall(foo);
assertEquals(undefined, foo());
assertTrue(foo(1, undefined, 0) instanceof Promise);
