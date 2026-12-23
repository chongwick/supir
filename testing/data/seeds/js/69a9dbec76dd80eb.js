let target;
function* g() {
  // Trigger a lazy deopt while we are inside the inlined
  // Generator.prototype.next call, so that on return we land in the
  // generator-next lazy-deopt continuation with an in-flight exception.
  __native_DeoptimizeFunction(target);
  throw new Error("boom");
}

function caller() {
  return g().next();
}
target = caller;

__native_PrepareFunctionForOptimization(caller);
try { caller(); } catch (e) {}
try { caller(); } catch (e) {}
__native_OptimizeFunctionOnNextCall(caller);

assertThrows(caller, Error, "boom");
