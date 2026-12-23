function Ctor() {
  this.a = 1;
}

function get_closure() {
  return function add_field(obj, osr) {
    obj.c = 3;
    var x = 0;
    if (osr) __native_OptimizeOsr();
    for (var i = 0; i < 10; i++) {
      x = i + 1;
    }
    return x;
  }
}
var f1 = get_closure();
__native_PrepareFunctionForOptimization(f1);
f1(new Ctor(), false);
f1(new Ctor(), false);

__native_OptimizeFunctionOnNextCall(f1, "concurrent");

// Kick off concurrent recompilation and OSR.
var o = new Ctor();
__native_PrepareFunctionForOptimization(f1);
f1(o, true);

// Flush the optimizing compiler's queue.
__native_NotifyContextDisposed();

// Trigger deopt.
o.c = 2.2;

var f2 = get_closure();
__native_PrepareFunctionForOptimization(f2);
f2(new Ctor(), true);
