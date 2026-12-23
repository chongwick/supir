function test(obj) {
  var funs = [function(x) {
    // Force a map check on x.x
    x.size;
    // Will be constantfolded
    return Object.getPrototypeOf(x);
  }, function(x) {
    x.size;
    try {
      return Reflect.getPrototypeOf(x);
    } catch(e) {
      return x.__proto__;
    }
  }, function(x) {
    x.size;
    return x.__proto__;
  }];
  funs.forEach((f) => {
    __native_PrepareFunctionForOptimization(f);
    f(obj);
    __native_OptimizeMaglevOnNextCall(f);
    assertTrue(f(obj) == Object.getPrototypeOf(obj));
    assertTrue(f(obj) == obj.__proto__);
    assertFalse(f(obj) == 1);
  });
}

test({});
test({x:1});
test(1);
test(1.1);
test([]);
test("");
test(true);

var f = function(x) {
  console.log(x);
  return Object.getPrototypeOf(x);
};
__native_PrepareFunctionForOptimization(f);
try{f();} catch(e) {}
__native_OptimizeMaglevOnNextCall(f);
let thr = false;
try{f();} catch(e) {thr = true}
assertTrue(thr);
