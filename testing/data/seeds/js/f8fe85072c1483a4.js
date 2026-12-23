function loop(exit, bailout, x) {
  let b = !!x;
  let a = !b;
  let v = ((a === b) === b) === b;
  let obj = {c: v, a, d: false, w: false};
  let c = obj.c;
  let w = false;
  if (bailout) return 0;
  while (true) {
    obj.w = w;
    let tk = c === true;
    obj.d = !tk;
    let t = ((obj.a === b) === b) === b;
    w = t === tk;
    c = t;
    if (obj.d) {
      obj.c;
    } else {
      obj.c;
    }
    if (exit) break;
  }
}

function trigger(bailout, x) {
  return loop(false, bailout, x);
}

__native_PrepareFunctionForOptimization(loop);
__native_PrepareFunctionForOptimization(trigger);
loop(true, false, true);
trigger(true, true);
__native_OptimizeFunctionOnNextCall(trigger);
assertEquals(0, trigger(true, true));
