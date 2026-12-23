var array;
var obj = {};

array = [];
__native_DebugPrint(array);

// PACKED_SMI_ELEMENTS
array = [1, 2, 3];
__native_DebugPrint(array);

// HOLEY_SMI_ELEMENTS
array[10] = 100;
array[11] = 100;
__native_DebugPrint(array);

// PACKED_ELEMENTS
array = [1, obj, obj];
__native_DebugPrint(array);

// HOLEY_ELEMENTS
array[100] = obj;
array[101] = obj;
__native_DebugPrint(array);

// PACKED_DOUBLE_ELEMENTS
array = [1.1, 2.2, 3.3, 3.3, 3.3, NaN];
__native_DebugPrint(array);
array.push(NaN);
array.push(NaN);
__native_DebugPrint(array);

// HOLEY_DOUBLE_ELEMENTS
array[100] = 1.2;
array[101] = 1.2;
__native_DebugPrint(array);

// DICTIONARY_ELEMENTS
__native_NormalizeElements(array);
__native_DebugPrint(array);
