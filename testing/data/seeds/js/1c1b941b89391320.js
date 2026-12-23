function getter() {
  "use strict";
  return (this + "world") + ("!" + this);
}

Object.defineProperty(String.prototype, "foo", { get: getter });
Object.defineProperty(Number.prototype, "foo", { value: 42 });

function id(v) {
  return v;
}

function helper(v) {
  return id(v).foo;
}

// Case 1: TypeGuard[String] wrapping a HeapConstant<String>.
function outerString() {
  return helper("hello");
}

// Case 2: TypeGuard[String] wrapping a NumberConstant (in the dead String
// branch of the polymorphic dispatch).
function outerNumber() {
  return helper(1.5);
}

__native_PrepareFunctionForOptimization(getter);
__native_PrepareFunctionForOptimization(id);
__native_PrepareFunctionForOptimization(helper);
__native_PrepareFunctionForOptimization(outerString);
__native_PrepareFunctionForOptimization(outerNumber);

helper("hello");
helper(1.5);
assertEquals("helloworld!hello", outerString());
assertEquals(42, outerNumber());

__native_OptimizeFunctionOnNextCall(outerString);
assertEquals("helloworld!hello", outerString());

__native_OptimizeFunctionOnNextCall(outerNumber);
assertEquals(42, outerNumber());
