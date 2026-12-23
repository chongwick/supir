eval("function f() { return [" + String("0.1,").repeat(65535) + "] }");

__native_PrepareFunctionForOptimization(f);

// Running the function once will initialize the boilerplate.
assertEquals(65535, f().length);

// Running the function again will perform cloning.
assertEquals(65535, f().length);

// Running the function as optimized code next.
__native_OptimizeFunctionOnNextCall(f);
assertEquals(65535, f().length);
