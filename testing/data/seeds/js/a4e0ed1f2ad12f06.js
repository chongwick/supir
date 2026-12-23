globalThis.y = 1.5;  // PropertyCellType::kConstant (HeapNumber)
globalThis.z = 1.5;
globalThis.z = 2.5;  // PropertyCellType::kConstantType (HeapNumber)
globalThis.z = 1.5;

function store() {
  y = z;
}

__native_PrepareFunctionForOptimization(store);
store();
store();
__native_OptimizeFunctionOnNextCall(store);
store();
assertOptimized(store);
