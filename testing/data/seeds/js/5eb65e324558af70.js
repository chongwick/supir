var x = 1;
if (x !== 1) {
  throw new Test262Error('#1: var x = 1; x === 1. Actual: ' + (x));
}

//CHECK#2
x = 1;
if (x !== 1) {
  throw new Test262Error('#2: x = 1; x === 1. Actual: ' + (x));
}
