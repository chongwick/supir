var x;

//CHECK#1
x = 1;
x >>>= 1;
if (x !== 0) {
  throw new Test262Error('#1: x = 1; x >>>= 1; x === 0. Actual: ' + (x));
}

//CHECK#2
x = new Number(1);
x >>>= 1;
if (x !== 0) {
  throw new Test262Error('#2: x = new Number(1); x >>>= 1; x === 0. Actual: ' + (x));
}

//CHECK#3
x = 1;
x >>>= new Number(1);
if (x !== 0) {
  throw new Test262Error('#3: x = 1; x >>>= new Number(1); x === 0. Actual: ' + (x));
}

//CHECK#4
x = new Number(1);
x >>>= new Number(1);
if (x !== 0) {
  throw new Test262Error('#4: x = new Number(1); x >>>= new Number(1); x === 0. Actual: ' + (x));
}
