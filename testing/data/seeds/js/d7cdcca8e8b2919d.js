if (("1" != new Boolean(true)) !== false) {
  throw new Test262Error('#1: ("1" != new Boolean(true)) === false');
}

//CHECK#2
if (("-1" != new Number(-1)) !== false) {
  throw new Test262Error('#2: ("-1" != new Number(-1)) === false');
}

//CHECK#3
if (("x" != new String("x")) !== false) {
  throw new Test262Error('#3: ("x" != new String("x")) === false');
}
