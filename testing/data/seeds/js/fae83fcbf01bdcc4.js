function f(x) {
  return [x][0];
};
__native_PrepareFunctionForOptimization(f);

// Test data element on prototype.
Object.prototype[0] = 23;
assertSame(1, f(1));
assertSame(2, f(2));
__native_OptimizeFunctionOnNextCall(f);
assertSame(3, f(3));
__native_DeoptimizeFunction(f);

// Test accessor element on prototype.
Object.prototype.__defineGetter__(0, function() { throw Error(); });
assertSame(4, f(4));
assertSame(5, f(5));
__native_PrepareFunctionForOptimization(f);
__native_OptimizeFunctionOnNextCall(f);
assertSame(6, f(6));
__native_DeoptimizeFunction(f);

// Test the same on boilerplate objects for object literals that contain
// both non-constant properties and non-constant elements.

function g(x, y) {
  var o = { foo:x, 0:y };
  return o.foo + o[0];
};
__native_PrepareFunctionForOptimization(g);

// Test data property and element on prototype.
Object.prototype[0] = 23;
Object.prototype.foo = 42;
assertSame(3, g(1, 2));
assertSame(5, g(2, 3));
__native_OptimizeFunctionOnNextCall(g);
assertSame(7, g(3, 4));
__native_DeoptimizeFunction(g);

// Test accessor property and element on prototype.
Object.prototype.__defineGetter__(0, function() { throw Error(); });
Object.prototype.__defineGetter__('foo', function() { throw Error(); });
assertSame(3, g(1, 2));
assertSame(5, g(2, 3));
__native_PrepareFunctionForOptimization(g);
__native_OptimizeFunctionOnNextCall(g);
assertSame(7, g(3, 4));
__native_DeoptimizeFunction(g);
