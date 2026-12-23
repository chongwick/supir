function isHoley(obj) {
  if (__native_HasHoleyElements(obj)) return true;
  return false;
}

function assertHoley(obj, name_opt) {
  assertEquals(true, isHoley(obj), name_opt);
}

function create_array(arg) {
  return new Array(arg);
};
__native_PrepareFunctionForOptimization(create_array);
obj = create_array(0);
assertHoley(obj);
create_array(0);
__native_OptimizeFunctionOnNextCall(create_array);
obj = create_array(10);
assertHoley(obj);

// The code below would assert in debug or crash in release
function f(length) {
  return new Array(length);
};
__native_PrepareFunctionForOptimization(f);
f(0);
f(0);
__native_OptimizeFunctionOnNextCall(f);
var a = f(10);

function g(a) {
  return a[0];
}

var b = [0];
g(b);
g(b);
assertEquals(undefined, g(a));
