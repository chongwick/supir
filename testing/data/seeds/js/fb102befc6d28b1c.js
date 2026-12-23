function inlinedCallee(x) {
  // Deopts on a non-Smi input while `this` is still unmaterialized.
  return x + 1;
}

function callerWithVirtualReceiver(x) {
  // Escape-analyzed object passed as `this` to the inlined callee so the
  // deoptimized callee frame temporarily holds `arguments_marker` as receiver.
  let virtualReceiver = { a: 1, b: 2 };
  return inlinedCallee.call(virtualReceiver, x);
}

__native_PrepareFunctionForOptimization(inlinedCallee);
__native_PrepareFunctionForOptimization(callerWithVirtualReceiver);
callerWithVirtualReceiver(1);
callerWithVirtualReceiver(2);
__native_OptimizeFunctionOnNextCall(callerWithVirtualReceiver);
callerWithVirtualReceiver(3);
callerWithVirtualReceiver("deopt");

function callerWithVirtualClosure(x) {
  // Capturing `x` creates an escape-analyzed closure that is inlined into the
  // loop; deopting inside it leaves `arguments_marker` in the frame's function
  // slot while MaterializeHeapObjects allocates the closure and its context.
  let captured = x;
  let virtualClosure = (v) => v + captured;
  let sum = 0;
  for (let i = 0; i < 20; i++) {
    sum += virtualClosure(x);
  }
  return sum;
}

__native_PrepareFunctionForOptimization(callerWithVirtualClosure);
callerWithVirtualClosure(1);
callerWithVirtualClosure(2);
__native_OptimizeFunctionOnNextCall(callerWithVirtualClosure);
callerWithVirtualClosure(3);
callerWithVirtualClosure("deopt");
