function f() {
  function resolve(result) {
    result();
    throw new Error();
  }
  function reject(error) {
  }
  const v8 = new Promise(resolve, reject);
}
function g() {
  const p = [].values().__proto__;
  p.return = f;
  try {
    new WeakSet([1]);
  } catch(e) {
  }
}
__native_PrepareFunctionForOptimization(f);
g();
__native_OptimizeFunctionOnNextCall(f);
g();
