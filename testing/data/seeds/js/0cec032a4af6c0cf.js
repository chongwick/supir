function foo() {
  var o = {x:0};
  for (var i = 0; o.x < 1;) {
    o.x++;
    i+= 1;
  }
 function bar() {i};
 return o.x;
}
__native_PrepareFunctionForOptimization(foo);
foo();
foo();
__native_OptimizeFunctionOnNextCall(foo);
foo();
