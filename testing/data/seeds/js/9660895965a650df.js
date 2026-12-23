var x;

//CHECK#1
x = true;
x /= null;
if (x !== Number.POSITIVE_INFINITY) {
  throw new Test262Error('#1: x = true; x /= null; x === +Infinity. Actual: ' + (x));
}

//CHECK#2
x = null;
x /= true;
if (x !== 0) {
  throw new Test262Error('#2: x = null; x /= true; x === 0. Actual: ' + (x));
}

//CHECK#3
x = new Boolean(true);
x /= null;
if (x !== Number.POSITIVE_INFINITY) {
  throw new Test262Error('#3: x = new Boolean(true); x /= null; x === +Infinity. Actual: ' + (x));
}

//CHECK#4
x = null;
x /= new Boolean(true);
if (x !== 0) {
  throw new Test262Error('#4: x = null; x /= new Boolean(true); x === 0. Actual: ' + (x));
}
