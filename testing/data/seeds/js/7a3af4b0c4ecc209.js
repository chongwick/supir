eval("function create_arr_lit() { return [" + String("0.1,").repeat(65535) + "] }");

__native_PrepareFunctionForOptimization(create_arr_lit);

// Running the function once will initialize the boilerplate.
assertEquals(65535, create_arr_lit().length);

// Running the function again will perform cloning.
assertEquals(65535, create_arr_lit().length);

let expected = create_arr_lit();

// Running the function as optimized code next.
__native_OptimizeFunctionOnNextCall(create_arr_lit);
assertEquals(expected, create_arr_lit());
assertOptimized(create_arr_lit);
