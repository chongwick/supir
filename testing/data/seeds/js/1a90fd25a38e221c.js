var c = { x: 2, y: 1 };

function g() {
  var outer = { foo: 1 };
  function f(b, c) {
    var n = outer.foo;
    for (var i = 0; i < 10; i++) {
      n += c.x + outer.foo;
    }
    if (b) return [{ x: 1.5, y: 1 }];
    else return c;
  }
  // Clear type feedback from previous stress runs.
  __native_ClearFunctionFeedback(f);
  return f;
}

var fun = g();
__native_PrepareFunctionForOptimization(fun);
fun(false, c);
fun(false, c);
fun(false, c);
__native_OptimizeFunctionOnNextCall(fun);
fun(false, c);
fun(true, c);
assertOptimized(fun);
