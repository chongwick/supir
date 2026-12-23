var forceDeopt = {x: 0};

var objectWithGetterProperty = function(value) {
  var obj = {};
  Object.defineProperty(obj, 'getterProperty', {
    get: function foo() {
      forceDeopt.x;
      return value;
    }
  });

  return obj;
}('bad');

function test() {
  var iAmContextAllocated = "good";
  objectWithGetterProperty.getterProperty;
  return iAmContextAllocated;

  // Make sure that the local variable is context allocated.
  function unused() {
    iAmContextAllocated;
  }
};
__native_PrepareFunctionForOptimization(test);
assertEquals("good", test());
assertEquals("good", test());
__native_OptimizeFunctionOnNextCall(test);
assertEquals("good", test());

// At this point, foo should have been inlined into test. Let's deopt...
delete forceDeopt.x;
assertEquals("good", test());
