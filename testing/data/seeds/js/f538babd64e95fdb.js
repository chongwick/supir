function MakeBase(val) { this.x = val; }
const sentinel = new MakeBase(-1);
function cbTransition(o) { o.y = 42; return 1; }
__native_NeverOptimizeFunction(cbTransition);

function victim(x, y) {
  x.x;
  cbTransition(x);
  y.x;
  x == sentinel; // Will load x's map without a map check.
  y.z = 99;
  return x.y;
}

__native_PrepareFunctionForOptimization(victim);
let xObj = new MakeBase(0);
let yObj = new MakeBase(100);
cbTransition(yObj);
victim(xObj, yObj);

__native_OptimizeFunctionOnNextCall(victim);
let target = new MakeBase(1337);
victim(target, target);
