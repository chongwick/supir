function a() {
}

function b() {
}

Error.captureStackTrace(a);
Error.captureStackTrace(b);

function foo(f, s) {
  // This calls an API setter.
  f.stack = s;
}
__native_PrepareFunctionForOptimization(foo);

foo(a, 'stack1');
foo(b, 'stack2');
foo(a, 'stack3');

// Make the store polymorphic.
foo({}, 'unrelated');

__native_OptimizeMaglevOnNextCall(foo);

foo(a, 'stack4');
assertEquals('stack4', a.stack);
