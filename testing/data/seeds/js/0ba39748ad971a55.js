function foo($a,$b) {
 $a = $a|0;
 $b = $b|0;
 var $sub = $a - $b;
 return ($sub|0) < 0;
}

__native_PrepareFunctionForOptimization(foo);
__native_OptimizeFunctionOnNextCall(foo);
assertTrue(foo(0x7fffffff,-1));
