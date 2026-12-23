var f1 = function() {
  while (1) {
  }
};

function g1() {
  var s = "hey";
  f1 = function() {
    return true;
  };
  if (f1()) {
    return s;
  }
};
__native_PrepareFunctionForOptimization(g1);
__native_OptimizeFunctionOnNextCall(g1);
assertEquals("hey", g1());

var f2 = function() {
  do {
  } while (1);
};

function g2() {
  var s = "hey";
  f2 = function() {
    return true;
  };
  if (f2()) {
    return s;
  }
};
__native_PrepareFunctionForOptimization(g2);
__native_OptimizeFunctionOnNextCall(g2);
assertEquals("hey", g2());

var f3 = function() {
  for (;;)
    ;
};

function g3() {
  var s = "hey";
  f3 = function() {
    return true;
  };
  if (f3()) {
    return s;
  }
};
__native_PrepareFunctionForOptimization(g3);
__native_OptimizeFunctionOnNextCall(g3);
assertEquals("hey", g3());

var f4 = function() {
  for (;;)
    ;
};

function g4() {
  var s = "hey";
  f4 = function() {
    return true;
  };
  while (f4()) {
    return s;
  }
};
__native_PrepareFunctionForOptimization(g4);
__native_OptimizeFunctionOnNextCall(g4);
assertEquals("hey", g4());
