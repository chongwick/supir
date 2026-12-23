if ("1" / null !== Number.POSITIVE_INFINITY) {
  throw new Test262Error('#1: "1" / null === +Infinity. Actual: ' + ("1" / null));
}

//CHECK#2
if (null / "1" !== 0) {
  throw new Test262Error('#2: null / "1" === 0. Actual: ' + (null / "1"));
}

//CHECK#3
if (new String("1") / null !== Number.POSITIVE_INFINITY) {
  throw new Test262Error('#3: new String("1") / null === +Infinity. Actual: ' + (new String("1") / null));
}

//CHECK#4
if (null / new String("1") !== 0) {
  throw new Test262Error('#4: null / new String("1") === 0. Actual: ' + (null / new String("1")));
}
