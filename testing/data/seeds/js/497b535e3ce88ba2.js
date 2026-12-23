function incAndToStr(n) {
    return (n+1) + "";
}

__native_PrepareFunctionForOptimization(incAndToStr);
assertEquals("13", incAndToStr(12));

// Emits Int32ToString.
__native_OptimizeMaglevOnNextCall(incAndToStr);
assertEquals("1073741824", incAndToStr(1073741823)); // kSmiMaxValue
assertTrue(isOptimized(incAndToStr));

assertEquals("5.2", incAndToStr(4.2));
assertFalse(isOptimized(incAndToStr));

// Emits Float64ToString.
__native_OptimizeMaglevOnNextCall(incAndToStr);
assertEquals("1073741824", incAndToStr(1073741823));
assertEquals("5.2", incAndToStr(4.2));
assertTrue(isOptimized(incAndToStr));
