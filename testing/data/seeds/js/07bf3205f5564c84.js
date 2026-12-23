function testReflectHasExisting() {
  let obj = { a: 1 };
  return Reflect.has(obj, "a");
}

__native_PrepareFunctionForOptimization(testReflectHasExisting);
assertTrue(testReflectHasExisting());
__native_OptimizeFunctionOnNextCall(testReflectHasExisting);
assertTrue(testReflectHasExisting());


function testReflectHasMissing() {
  let obj = { a: 1 };
  return Reflect.has(obj, "b");
}

__native_PrepareFunctionForOptimization(testReflectHasMissing);
assertFalse(testReflectHasMissing());
__native_OptimizeFunctionOnNextCall(testReflectHasMissing);
assertFalse(testReflectHasMissing());


function testReflectHasNonObject() {
  return Reflect.has(42, "a");
}

__native_PrepareFunctionForOptimization(testReflectHasNonObject);
assertThrows(() => testReflectHasNonObject(), TypeError);
__native_OptimizeFunctionOnNextCall(testReflectHasNonObject);
assertThrows(() => testReflectHasNonObject(), TypeError);


function testReflectHasPolymorphic(x) {
  return Reflect.has(x, "a");
}

let obj1 = { a: 1 };
let obj2 = { b: 2 }; // different map

__native_PrepareFunctionForOptimization(testReflectHasPolymorphic);
assertTrue(testReflectHasPolymorphic(obj1));
assertFalse(testReflectHasPolymorphic(obj2));

__native_OptimizeFunctionOnNextCall(testReflectHasPolymorphic);
assertTrue(testReflectHasPolymorphic(obj1));
assertFalse(testReflectHasPolymorphic(obj2));

assertThrows(() => testReflectHasPolymorphic(42), TypeError);

const proto = { a: 1 };
const child = Object.create(proto);
function ensureValidityCell(o) {
  return o.__no_such_property__;
}
__native_PrepareFunctionForOptimization(ensureValidityCell);
ensureValidityCell(child);
ensureValidityCell(child);
assertTrue(testReflectHasPolymorphic(child));
assertTrue(testReflectHasPolymorphic(child));
delete proto.a;
assertFalse(testReflectHasPolymorphic(child));
assertFalse(testReflectHasPolymorphic(child));
