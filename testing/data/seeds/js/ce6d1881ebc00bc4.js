function testUndefinedLeftHandSide() {
  assertEquals(undefined | 1, 1);
  assertEquals(undefined & 1, 0);
  assertEquals(undefined ^ 1, 1);
  assertEquals(undefined << 1, 0);
  assertEquals(undefined >> 1, 0);
  assertEquals(undefined >>> 1, 0);
}

function testUndefinedRightHandSide() {
  assertEquals(1 | undefined, 1);
  assertEquals(1 & undefined, 0);
  assertEquals(1 ^ undefined, 1);
  assertEquals(1 << undefined, 1);
  assertEquals(1 >> undefined, 1);
  assertEquals(1 >>> undefined, 1);
}

testUndefinedLeftHandSide();
testUndefinedRightHandSide();
