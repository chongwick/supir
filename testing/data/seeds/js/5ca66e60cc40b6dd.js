if (~false !== -1) {
  throw new Test262Error('#1: ~false === -1. Actual: ' + (~false));
}

//CHECK#2
if (~new Boolean(true) !== -2) {
  throw new Test262Error('#2: ~new Boolean(true) === -2. Actual: ' + (~new Boolean(true)));
}

//CHECK#3
if (~new Boolean(false) !== -1) {
  throw new Test262Error('#3: ~new Boolean(false) === -1. Actual: ' + (~new Boolean(false)));
}
