var soft = false;

// disable optimization of this global
soft = true;
soft = false;
soft = true;
soft = false;

function test() {
  var f4 = makeF(4);
  var f5 = makeF(5);

  function makeF(i) {
    return function f(x) {
      if (x == 0) return i;
      if (i == 4) if (soft) print("wahoo" + i);
      return f4(x - 1);
    }
  }

  __native_PrepareFunctionForOptimization(f4);
  f4(9);
  f4(11);
  __native_OptimizeFunctionOnNextCall(f4);
  f4(12);

  __native_PrepareFunctionForOptimization(f5);
  f5(9);
  f5(11);
  __native_OptimizeFunctionOnNextCall(f5);
  f5(12);

  soft = true;
  f4(1);
  f5(9);
}

test();
