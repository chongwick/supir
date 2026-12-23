function foo() {
  try {
    var o = {};
    Object.defineProperty(o, 'x', {value: 12, writable: false});
    o.x = 13;
  } catch(e) {
    return true;
  }
  return false;
}

assertFalse(foo());

function do_eval(str) {
  "use strict";
  return eval(str);
}

var eval_foo = do_eval('(' + foo + ')');
__native_PrepareFunctionForOptimization(eval_foo);
for (var i = 0; i < 5; i++) assertTrue(eval_foo());
__native_OptimizeFunctionOnNextCall(eval_foo);
assertTrue(eval_foo());
