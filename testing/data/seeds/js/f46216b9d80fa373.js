function isZero(a) {
  return a === 0;
}
function callee1(v) {
  if (v) return 1;
  return 0;
}
function callee2(v) {
  let r = 0;
  if (!v) r = 1;
  return r;
}
function sloppyCallee() {
  return typeof this;
}
function strictThis() {
  "use strict";
  return this;
}

__native_PrepareFunctionForOptimization(isZero);
__native_PrepareFunctionForOptimization(callee1);
__native_PrepareFunctionForOptimization(callee2);
__native_PrepareFunctionForOptimization(sloppyCallee);
__native_PrepareFunctionForOptimization(strictThis);

isZero(0);
isZero(1);
callee1(1);
callee1(0);
callee2(1);
callee2(0);
sloppyCallee();
strictThis();

// 1. BranchIfToBooleanTrue with hole constant input.
function innerBranch(n, init) {
  switch (init) {
    case 1:
      let x = 1;
    case 0:
      while (x && n-- > 0) {
        do {} while (init > 1);
        if (isZero(init)) throw 1;
        x = 1;
      }
      if (x) return 1;
      return 0;
  }
}
function testBranch(n) {
  return innerBranch(n, 0);
}
__native_PrepareFunctionForOptimization(innerBranch);
__native_PrepareFunctionForOptimization(testBranch);
assertEquals(1, innerBranch(2, 1));
assertThrows(() => testBranch(2), ReferenceError);
__native_OptimizeFunctionOnNextCall(testBranch);
assertThrows(() => testBranch(2), ReferenceError);

// 2. ToBoolean with hole constant input.
function innerToBoolean(n, init) {
  switch (init) {
    case 1:
      let x = 1;
    case 0:
      while (x && n-- > 0) {
        do {} while (init > 1);
        if (isZero(init)) throw 1;
        x = 1;
      }
      return !!x;
  }
}
function testToBoolean(n) {
  return innerToBoolean(n, 0);
}
__native_PrepareFunctionForOptimization(innerToBoolean);
__native_PrepareFunctionForOptimization(testToBoolean);
assertEquals(true, innerToBoolean(2, 1));
assertThrows(() => testToBoolean(2), ReferenceError);
__native_OptimizeFunctionOnNextCall(testToBoolean);
assertThrows(() => testToBoolean(2), ReferenceError);

// 3. ToBooleanLogicalNot with hole constant input.
function innerToBooleanNot(n, init) {
  switch (init) {
    case 1:
      let x = 1;
    case 0:
      while (x && n-- > 0) {
        do {} while (init > 1);
        if (isZero(init)) throw 1;
        x = 1;
      }
      return !x;
  }
}
function testToBooleanNot(n) {
  return innerToBooleanNot(n, 0);
}
__native_PrepareFunctionForOptimization(innerToBooleanNot);
__native_PrepareFunctionForOptimization(testToBooleanNot);
assertEquals(false, innerToBooleanNot(2, 1));
assertThrows(() => testToBooleanNot(2), ReferenceError);
__native_OptimizeFunctionOnNextCall(testToBooleanNot);
assertThrows(() => testToBooleanNot(2), ReferenceError);

// 4. LogicalNot with hole constant input.
function innerLogicalNot(n, init) {
  switch (init) {
    case 1:
      let x = true;
    case 0:
      while ((x, x.valueOf(), n-- > 0)) {
        do {} while (init > 1);
        if (isZero(init)) throw 1;
        x = true;
      }
      return !x;
  }
}
function testLogicalNot(n) {
  return innerLogicalNot(n, 0);
}
__native_PrepareFunctionForOptimization(innerLogicalNot);
__native_PrepareFunctionForOptimization(testLogicalNot);
assertEquals(false, innerLogicalNot(2, 1));
assertThrows(() => testLogicalNot(2), ReferenceError);
__native_OptimizeFunctionOnNextCall(testLogicalNot);
assertThrows(() => testLogicalNot(2), ReferenceError);

// 5. Call inlining JumpIfToBooleanFalse / JumpIfToBooleanTrue with hole arg.
function innerCallArg1(n, init, f) {
  switch (init) {
    case 1:
      let x = 1;
    case 0:
      while (x && n-- > 0) {
        do {} while (init > 1);
        if (isZero(init)) throw 1;
        x = 1;
      }
      return f(x);
  }
}
function testCallArg1(n) {
  return innerCallArg1(n, 0, callee1);
}
__native_PrepareFunctionForOptimization(innerCallArg1);
__native_PrepareFunctionForOptimization(testCallArg1);
assertEquals(1, innerCallArg1(2, 1, callee1));
assertEquals(0, innerCallArg1(2, 1, callee2));
assertThrows(() => testCallArg1(2), ReferenceError);
__native_OptimizeFunctionOnNextCall(testCallArg1);
assertThrows(() => testCallArg1(2), ReferenceError);

function innerCallArg2(n, init, f) {
  switch (init) {
    case 1:
      let x = 1;
    case 0:
      while (x && n-- > 0) {
        do {} while (init > 1);
        if (isZero(init)) throw 1;
        x = 1;
      }
      return f(x);
  }
}
function testCallArg2(n) {
  return innerCallArg2(n, 0, callee2);
}
__native_PrepareFunctionForOptimization(innerCallArg2);
__native_PrepareFunctionForOptimization(testCallArg2);
assertEquals(1, innerCallArg2(2, 1, callee1));
assertEquals(0, innerCallArg2(2, 1, callee2));
assertThrows(() => testCallArg2(2), ReferenceError);
__native_OptimizeFunctionOnNextCall(testCallArg2);
assertThrows(() => testCallArg2(2), ReferenceError);

// 6. Call with CheckedInternalizedString(tdz_hole) receiver.
function innerCallCheckedStringReceiver(n, init, f) {
  switch (init) {
    case 1:
      let x = "a";
    case 0:
      while ((x === "a", n-- > 0)) {
        do {} while (init > 1);
        if (isZero(init)) throw 1;
        x = "b";
      }
      return f.call(x);
  }
}
function testCallCheckedStringReceiver(n, f) {
  return innerCallCheckedStringReceiver(n, 0, f);
}
__native_PrepareFunctionForOptimization(innerCallCheckedStringReceiver);
__native_PrepareFunctionForOptimization(testCallCheckedStringReceiver);
assertEquals("object", innerCallCheckedStringReceiver(2, 1, sloppyCallee));
assertEquals("b", innerCallCheckedStringReceiver(2, 1, strictThis));
assertThrows(
    () => testCallCheckedStringReceiver(2, sloppyCallee), ReferenceError);
assertThrows(
    () => testCallCheckedStringReceiver(2, strictThis), ReferenceError);
__native_OptimizeFunctionOnNextCall(testCallCheckedStringReceiver);
assertThrows(
    () => testCallCheckedStringReceiver(2, sloppyCallee), ReferenceError);
