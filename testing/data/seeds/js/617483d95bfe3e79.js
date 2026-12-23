function f() {}
var src = 'f(' + '0,'.repeat(0x201f) + ')';
var boom = new Function(src);
__native_PrepareFunctionForOptimization(boom);
__native_OptimizeFunctionOnNextCall(boom);
boom();
