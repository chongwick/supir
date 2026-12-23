const double_obj = {x: __native_GetHoleNaN()};
function loadConstantDoubleField() {
  return double_obj.x;
}

__native_PrepareFunctionForOptimization(loadConstantDoubleField);
assertTrue(Number.isNaN(loadConstantDoubleField()));
assertTrue(Number.isNaN(loadConstantDoubleField()));
__native_OptimizeFunctionOnNextCall(loadConstantDoubleField);
assertTrue(Number.isNaN(loadConstantDoubleField()));

// Overwriting the constant Double property must still trigger deoptimization
// via the compilation dependency recorded on the raw unboxed bits.
double_obj.x = 42;
assertEquals(42, loadConstantDoubleField());

// Also test a constant HeapObject property holding a HeapNumber with the hole
// NaN bit pattern (generalized from HeapObject + HeapNumber).
function makeHeapObjectField(v) {
  return {x: v};
}
makeHeapObjectField({});
const heap_obj = makeHeapObjectField(__native_GetHoleNaN());

function loadConstantHeapObjectField() {
  return heap_obj.x;
}

__native_PrepareFunctionForOptimization(loadConstantHeapObjectField);
assertTrue(Number.isNaN(loadConstantHeapObjectField()));
assertTrue(Number.isNaN(loadConstantHeapObjectField()));
__native_OptimizeFunctionOnNextCall(loadConstantHeapObjectField);
assertTrue(Number.isNaN(loadConstantHeapObjectField()));

heap_obj.x = 42;
assertEquals(42, loadConstantHeapObjectField());
