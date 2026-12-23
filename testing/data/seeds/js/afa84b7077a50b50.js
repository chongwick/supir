var x = 1;
var y = 1;

function g(a) {
 x = a;
 y = a;
}
__native_NeverOptimizeFunction(g);

function foo(a) {
 g(a);
 return x + y;
}

var o = 1;
__native_PrepareFunctionForOptimization(foo);
assertEquals(foo(o), 2);
assertEquals(foo(o), 2);
__native_OptimizeFunctionOnNextCall(foo);
o = 2;
assertEquals(foo(o), 4);
