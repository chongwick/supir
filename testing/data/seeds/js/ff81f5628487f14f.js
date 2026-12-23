if ((new Boolean(true) != "1") !== false) {
  throw new Test262Error('#1: (new Boolean(true) != "1") === false');
}

//CHECK#2
if ((new Number(-1) != "-1") !== false) {
  throw new Test262Error('#2: (new Number(-1) != "-1") === false');
}

//CHECK#3
if ((new String("x") != "x") !== false) {
  throw new Test262Error('#3: (new String("x") != "x") === false');
}
