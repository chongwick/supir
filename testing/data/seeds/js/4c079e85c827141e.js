function dead1(a, b) {
    var x = "a" + "b";
    return a; // x, "a", and "b" are dead code
}

function dead2(a, b) {
    var x = "0" + a;
    var y = "0" + b;
    return a; // x and y are both dead
}

function dead3(a, b) {
    a = a ? "1" : "0";
    b = b ? "1" : "0";
    var x = a + "0";
    var y = b + "0";
    return a; // x and y are both dead
}

function run() {
  assertEquals(33, dead1(33, 32));
  assertEquals(33, dead2(33, 32));
  assertEquals("1", dead3(33, 32));

  assertEquals(31, dead1(31, 30));
  assertEquals(31, dead2(31, 30));
  assertEquals("1", dead3(31, 32));

  assertEquals(0, dead1(0, 30));
  assertEquals(0, dead2(0, 30));
  assertEquals("0", dead3(0, 32));

  assertEquals(true, dead1(true, 0));
  assertEquals(true, dead2(true, 0));
  assertEquals("1", dead3(true, 0));

  assertEquals("true", dead1("true", 0));
  assertEquals("true", dead2("true", 0));
  assertEquals("1", dead3("true", 0));
}

__native_PrepareFunctionForOptimization(dead1);
run();
run();
__native_OptimizeFunctionOnNextCall(dead1);
run();
__native_PrepareFunctionForOptimization(dead2);
__native_OptimizeFunctionOnNextCall(dead2);
run();
__native_PrepareFunctionForOptimization(dead3);
__native_OptimizeFunctionOnNextCall(dead3);
run();
