var x = "5";
var b = false;

check = function() {
  if (b) x = {};
  return 0;
}

var obj = {};
obj.valueOf = check;

function f() {
  try {
    return x + Number(obj);
  } catch(e) {
    console.log(e.stack);
  }
}

__native_PrepareFunctionForOptimization(f);
f();
f();
__native_OptimizeFunctionOnNextCall(f);
b = true;
f();
