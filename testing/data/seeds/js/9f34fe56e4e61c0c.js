var x = false; 
if (void x !== undefined) {
  throw new Test262Error('#1: var x = false; void x === undefined. Actual: ' + (void x));
}

//CHECK#2
var x = new Boolean(true);
if (void x !== undefined) {
  throw new Test262Error('#2: var x = new Boolean(true); void x === undefined. Actual: ' + (void x));
}
