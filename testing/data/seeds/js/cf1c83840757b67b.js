if ((new Boolean(true) != true) !== false) {
  throw new Test262Error('#1: (new Boolean(true) != true) === false');
}

//CHECK#2
if ((new Number(1) != true) !== false) {
  throw new Test262Error('#2: (new Number(1) != true) === false');
}

//CHECK#3
if ((new String("1") != true) !== false) {
  throw new Test262Error('#3: (new String("1") != true) === false');
}
