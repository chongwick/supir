var x;

//CHECK#1
x = null;
x %= undefined;
if (isNaN(x) !== true) {
  throw new Test262Error('#1: x = null; x %= undefined; x === Not-a-Number. Actual: ' + (x));
}

//CHECK#2
x = undefined;
x %= null;
if (isNaN(x) !== true) {
  throw new Test262Error('#2: x = undefined; x %= null; x === Not-a-Number. Actual: ' + (x));
}

//CHECK#3
x = undefined;
x %= undefined;
if (isNaN(x) !== true) {
  throw new Test262Error('#3: x = undefined; x %= undefined; x === Not-a-Number. Actual: ' + (x));
}

//CHECK#4
x = null;
x %= null;
if (isNaN(x) !== true) {
  throw new Test262Error('#4: x = null; x %= null; x === Not-a-Number. Actual: ' + (x));
}
