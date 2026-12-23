function foo() {
  throw "Error";
  return 1 > 5;
};

__native_PrepareFunctionForOptimization(foo);
try { foo() } catch(e) {}
try { foo() } catch(e) {}
__native_OptimizeFunctionOnNextCall(foo);
try { foo() } catch(e) {}
