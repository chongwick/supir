const kDepth = 100;
let body = 'return obj.y;';
for (let i = 0; i < kDepth; i++) body = `arr.forEach(() => { ${body} });`;
const target = new Function(
    'arr', 'obj', 'deopt', `const x = obj.x; if (!deopt) return x; ${body}`);

const arr = [1];
const good = {x: 1, y: 1};
const bad = {x: 1};  // Different map: `obj.y` deopts eagerly.

__native_PrepareFunctionForOptimization(target);
target(arr, good, true);
target(arr, bad, false);
target(arr, good, true);
__native_OptimizeMaglevOnNextCall(target);
target(arr, good, true);

// Recurse until overflow, then on the way back up try to enter `target` at
// every depth. The deepest successful entry sits right at the prologue stack
// check, where an under-estimated deopt frame size makes the deoptimizer
// exceed the stack limit.
let entered = false;
function probe() {
  try {
    probe();
  } catch (e) {
  }
  if (entered) return;
  try {
    target(arr, bad, true);
    entered = true;
  } catch (e) {
  }
}
__native_NeverOptimizeFunction(probe);
probe();
assertTrue(entered);
