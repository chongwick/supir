var k = "x";
var o1 = {x: 10};
var o2 = {x: 11, y: 20};
var o3 = {x: 12, y: 20, z: 100};

function f(o) {
  var result = 0;
  for (var i = 0; i < 100; i++) {
    result += o[k];
  }
  return result;
}

__native_PrepareFunctionForOptimization(f);
f(o1);
f(o1);
f(o1);
__native_OptimizeFunctionOnNextCall(f);
assertEquals(1000, f(o1));

__native_PrepareFunctionForOptimization(f);
f(o2);
f(o2);
f(o2);
__native_OptimizeFunctionOnNextCall(f);
assertEquals(1100, f(o2));

__native_PrepareFunctionForOptimization(f);
f(o3);
f(o3);
f(o3);
__native_OptimizeFunctionOnNextCall(f);
assertEquals(1200, f(o3));

(function CountOperationDeoptimizationGetter() {
  var global = {};
  global.__defineGetter__("A", function () { return "x"; });

  function h() {
    return "A";
  }

  function g(a, b, c) {
    try {
      return a + b.toString() + c;
    } catch (e) { }
  }

  function test(o)  {
   return g(1, o[h()]--, 10);
  }

  __native_PrepareFunctionForOptimization(test);
  test(global);
  test(global);
  __native_OptimizeFunctionOnNextCall(test);
  print(test(global));
})();


(function CountOperationDeoptimizationPoint() {
  function test()  {
   this[0, ""]--;
  }

  __native_PrepareFunctionForOptimization(test);
  test();
  test();
  __native_OptimizeFunctionOnNextCall(test);
  test();
})();
