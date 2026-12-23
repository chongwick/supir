function add(x) {
 return x + x;
}

add(0);
add(1);

var min = Math.min;
function foo(x) {
 x = x|0;
 let y = add(x ? 800000000000 : NaN);
 return min(y, x);
}

__native_PrepareFunctionForOptimization(foo);
foo();
__native_OptimizeFunctionOnNextCall(foo);
foo();
