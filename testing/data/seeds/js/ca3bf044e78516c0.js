var holder = Object.create({}, {
  holderMethod: {value: function() {}}
});
assertTrue(__native_HasFastProperties(holder));

// We assume dict usage for null prototype.
var holder = Object.create(null, {
  holderMethod: {value: function() {}}
});
assertFalse(__native_HasFastProperties(holder));

// Create a receiver into dictionary mode.
var receiver = Object.create(holder, {
  killMe: {value: 0, configurable: true},
  keepMe: {value: 0, configurable: true}
});
delete receiver.killMe;
assertFalse(__native_HasFastProperties(receiver));

// The actual function to test, triggering the retrieval of the wrong map.
function callConstantFunctionOnPrototype(obj) {
  obj.holderMethod();
}

__native_PrepareFunctionForOptimization(callConstantFunctionOnPrototype);
callConstantFunctionOnPrototype(receiver);
callConstantFunctionOnPrototype(receiver);
__native_OptimizeFunctionOnNextCall(callConstantFunctionOnPrototype);
callConstantFunctionOnPrototype(receiver);

// Make sure that the function is still optimized.
assertOptimized(callConstantFunctionOnPrototype);
