function foo() { return __native_ShareObject("foo"); }

__native_PrepareFunctionForOptimization(foo);
let value = foo();
assertTrue(__native_IsSharedString(value));
__native_OptimizeFunctionOnNextCall(foo);
value = foo();
assertTrue(__native_IsSharedString(value));
__native_SharedGC();
value = foo();
assertTrue(__native_IsSharedString(value));
assertEquals("foo", value);
