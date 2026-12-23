function onFinally() {
  leakedFinally = onFinally.caller;
}
function attachFinally(promise) {
  return promise.finally(onFinally);
}
async function trigger() {
  __native_PrepareFunctionForOptimization(attachFinally);
  attachFinally(Promise.resolve());
  __native_OptimizeFunctionOnNextCall(attachFinally);
  attachFinally(Promise.resolve());
  await Promise.resolve();
  const objectResult = {field: 0x41414141};
  let returnPrimitive = false;
  Promise.prototype.then = function() {
    return returnPrimitive ? 1 : objectResult;
  };
  function readConstructedField() {
    new leakedFinally().field;
  }
  __native_PrepareFunctionForOptimization(readConstructedField);
  readConstructedField();
  __native_OptimizeFunctionOnNextCall(readConstructedField);
  returnPrimitive = true;
  readConstructedField();
}

assertThrowsAsync(trigger(), TypeError);
