function f() { return 42; }

var o = {g : function () { return f(); } }
function main(func) {
  var v=0;
  for (var i=0; i<1; i++) {
    if (func()) v = 42;
  }
}

__native_PrepareFunctionForOptimization(main);
main(o.g);
main(o.g);
main(o.g);
__native_OptimizeFunctionOnNextCall(main);
main(o.g);
