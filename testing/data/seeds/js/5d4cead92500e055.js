var z = {
  valueOf: function() {
    return 3;
  }
};

function f() {
  var y = -2;
  return (1 & z) - y++;
};
__native_PrepareFunctionForOptimization(f);
assertEquals(3, f());
assertEquals(3, f());
__native_OptimizeFunctionOnNextCall(f);
assertEquals(3, f());


function g() {
  var y = 2;
  return 1 & z | y++;
};
__native_PrepareFunctionForOptimization(g);
assertEquals(3, g());
assertEquals(3, g());
__native_OptimizeFunctionOnNextCall(g);
assertEquals(3, g());


function h() {
  var y = 3;
  return 3 & z & y++;
};
__native_PrepareFunctionForOptimization(h);
assertEquals(3, h());
assertEquals(3, h());
__native_OptimizeFunctionOnNextCall(h);
assertEquals(3, h());


function i() {
  var y = 2;
  return 1 & z ^ y++;
};
__native_PrepareFunctionForOptimization(i);
assertEquals(3, i());
assertEquals(3, i());
__native_OptimizeFunctionOnNextCall(i);
assertEquals(3, i());
