var a = {};

function init() {
  a = [];
  for (var __v_1 = 0; __v_1 < 10016; __v_1++) {
    a.push({});
  }
  a.map(function() {}) + '';
}
init();

function foo() {
  a.push((a + "!", 23));
  return a;
};
__native_PrepareFunctionForOptimization(foo);
assertEquals(23, foo()[10016]);
assertEquals(23, foo()[10017]);
assertEquals(23, foo()[10018]);
__native_OptimizeFunctionOnNextCall(foo);
assertEquals(23, foo()[10019]);
