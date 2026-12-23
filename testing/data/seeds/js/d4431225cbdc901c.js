var b = false;
var obj = {f: 1, g: 2};

function setMutability() {
  if (b) Object.freeze(obj);
}
__native_NeverOptimizeFunction(setMutability);

function setAndUseObject() {
  setMutability(obj);
  if (!Object.isFrozen(obj)) {
    var t = obj.f;
    obj.f = t * 2;
  }
  return obj.f;
}

__native_PrepareFunctionForOptimization(setAndUseObject);
assertEquals(setAndUseObject(), 2);
assertEquals(setAndUseObject(), 4);
__native_OptimizeFunctionOnNextCall(setAndUseObject);
b = true;
assertEquals(setAndUseObject(), 4);
