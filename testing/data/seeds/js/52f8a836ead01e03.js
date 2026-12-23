function foo() {
  return {}.__defineGetter__();
}

__native_PrepareFunctionForOptimization(foo);
try { foo() } catch (e) {}
__native_OptimizeFunctionOnNextCall(foo);
try { foo() } catch (e) {}
