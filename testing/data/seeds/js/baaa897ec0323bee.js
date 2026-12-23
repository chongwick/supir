var obj = __native_GetUndetectable();

function shouldNotBeTaken() {
  fail("Undetectable branch should not be taken", "branch was taken");
}

function shouldBeTaken() {
  fail("Inverted Undetectable branch should be taken", "branch was not taken");
}

function testCompares() {
  assertTrue(!obj);
  assertFalse(!!obj);
  assertFalse(obj == true);
  assertFalse(obj == false);
  assertFalse(obj === true);
  assertFalse(obj === false);
  assertEquals(2, obj ? 1 : 2);
  assertEquals(obj, true && obj);
  assertEquals(obj, false || obj);
}

function testIfs() {
  if (obj) {
    shouldNotBeTaken();
  }

  if (obj) {
    shouldNotBeTaken();
  } else {
    // do nothing
  }

  if (!obj) {
    // do nothing
  } else {
    shouldBeTaken();
  }
}

function testWhiles() {
  while (obj) {
    shouldNotBeTaken();
  }

  var i = 0;
  while (!obj) {
    i++;
    break;
  }

  assertEquals(1, i);
}

function testFors() {
  for (var i = 0; obj; i++) {
    shouldNotBeTaken();
  }

  var j = 0;
  for (var i = 0; !obj; i++) {
    j++;
    break;
  }

  assertEquals(1, j);
}

function testCall() {
  obj();
}

__native_PrepareFunctionForOptimization(testCompares);
__native_PrepareFunctionForOptimization(testIfs);
__native_PrepareFunctionForOptimization(testWhiles);
__native_PrepareFunctionForOptimization(testFors);
__native_PrepareFunctionForOptimization(testCall);
for (var j = 0; j < 5; j++) {
  testCompares();
  testIfs();
  testWhiles();
  testFors();
  testCall();

  if (j == 3) {
    __native_OptimizeFunctionOnNextCall(testCompares);
    __native_OptimizeFunctionOnNextCall(testIfs);
    __native_OptimizeFunctionOnNextCall(testWhiles);
    __native_OptimizeFunctionOnNextCall(testFors);
    __native_OptimizeFunctionOnNextCall(testCall);
  }
}
