if ((new Boolean(true) == "1") !== true) {
  throw new Test262Error('#1: (new Boolean(true) == "1") === true');
}

//CHECK#2
if ((new Number(-1) == "-1") !== true) {
  throw new Test262Error('#2: (new Number(-1) == "-1") === true');
}

//CHECK#3
if ((new String("x") == "x") !== true) {
  throw new Test262Error('#3: (new String("x") == "x") === true');
}
