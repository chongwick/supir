var a = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

// Key is HParameter
function aoo(i) {
  return a[i + 1];
}

__native_PrepareFunctionForOptimization(aoo);
aoo(1);
aoo(-1);
__native_OptimizeFunctionOnNextCall(aoo);
aoo(-1);


// Key is HChange, used by either dehoised or non-dehoisted
function boo(i) {
  var ret = 0;
  if (i < 0) {
    ret = a[i + 10];
  } else {
    ret = a[i];
  }
  return ret;
}

__native_PrepareFunctionForOptimization(boo);
boo(1);
boo(-1);
__native_OptimizeFunctionOnNextCall(boo);
boo(-1);


// Key is HMul(-i ==> i * (-1))
function coo() {
  var ret = 0;
  for (var i = 4; i > 0; i -= 1) {
    ret += a[-i + 4];  // dehoisted
  }

  return ret;
}

__native_PrepareFunctionForOptimization(coo);
coo();
coo();
__native_OptimizeFunctionOnNextCall(coo);
coo();


// Key is HPhi, used only by dehoisted
function doo() {
  var ret = 0;
  for (var i = 0; i < 5; i += 1) {
    ret += a[i + 1];  // dehoisted
  }
  return ret;
}
__native_PrepareFunctionForOptimization(doo);
doo();
doo();
__native_OptimizeFunctionOnNextCall(doo);
doo();

// Key is HPhi, but used by both dehoisted and non-dehoisted
// sign extend is useless
function eoo() {
  var ret = 0;
  for (var i = 0; i < 5; i += 1) {
    ret += a[i];      // non-dehoisted
    ret += a[i + 1];  // dehoisted
  }

  return ret;
}
__native_PrepareFunctionForOptimization(eoo);
eoo();
eoo();
__native_OptimizeFunctionOnNextCall(eoo);
eoo();



// Key is HPhi, but used by either dehoisted or non-dehoisted
function foo() {
  var ret = 0;
  for (var i = -3; i < 4; i += 1) {
    if (i < 0) {
      ret += a[i + 4];  // dehoisted
    } else {
      ret += a[i];      // non-dehoisted
    }
  }

  return ret;
}

__native_PrepareFunctionForOptimization(foo);
foo();
foo();
__native_OptimizeFunctionOnNextCall(foo);
foo();

// Key is HPhi, but not induction variable
function goo(i) {
  if (i > 0) {
    i += 1;
  } else {
    i += -1;
  }

  return a[i + 3];
}
__native_PrepareFunctionForOptimization(goo);
goo(-1);
goo(-1);
__native_OptimizeFunctionOnNextCall(goo);
goo(-1);

// Key is return value of function
function index() {
  return 1;
}
__native_NeverOptimizeFunction(index);
function hoo() {
   return a[index() + 3];
}

__native_PrepareFunctionForOptimization(hoo);
hoo();
hoo();
__native_OptimizeFunctionOnNextCall(hoo);
hoo();

// Sign extension of key makes AssertZeroExtended fail in DoBoundsCheck
function ioo(i) {
  return a[i] + a[i + 1];
}

__native_PrepareFunctionForOptimization(ioo);
ioo(1);
ioo(1);
__native_OptimizeFunctionOnNextCall(ioo);
ioo(-1);
