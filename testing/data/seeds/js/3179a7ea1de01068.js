let privateSymbol = __native_CreatePrivateSymbol("private");
let privateName = __native_CreatePrivateNameSymbol("privateName");

function test() {
  "use strict";

  // These computed properties are translated into
  // JSDefineKeyedOwnPropertyInLiteral ops,
  // and AccessInfoFactory::ComputePropertyAccessInfo should find a
  // suitable map transition when optimizing. Even if the implementation details
  // are ignored, we still want to assert that these properties are installed as
  // non-enumerable, due to being private symbols.

  let obj = {
    [privateSymbol]: "private",
    [privateName]: "privateName",
  };

  assertPropertiesEqual(Object.getOwnPropertyDescriptor(obj, privateSymbol), {
    value: "private",
    writable: true,
    configurable: true,
    enumerable: false,
  });

  assertPropertiesEqual(Object.getOwnPropertyDescriptor(obj, privateName), {
    value: "privateName",
    writable: true,
    configurable: true,
    enumerable: false,
  });

  // They don't leak via Object.keys(), Object.getOwnPropertyNames, or
  // Object.getOwnPropertySymbols
  let props = Object.getOwnPropertyNames(obj);
  assertFalse(props.includes(privateSymbol));
  assertFalse(props.includes(privateName));

  let symbols = Object.getOwnPropertySymbols(obj);
  assertFalse(symbols.includes(privateSymbol));
  assertFalse(symbols.includes(privateName));

  let keys = Object.keys(obj);
  assertFalse(keys.includes(privateSymbol));
  assertFalse(keys.includes(privateName));

  return obj;
}

__native_PrepareFunctionForOptimization(test);
test();
test();
test();
__native_OptimizeFunctionOnNextCall(test);
test();
assertOptimized(test);
