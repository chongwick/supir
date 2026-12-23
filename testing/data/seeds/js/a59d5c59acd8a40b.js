if (1 < 1 !== false) {
  throw new Test262Error('#1: 1 < 1 === false');
}

//CHECK#2
if (new Number(1) < 1 !== false) {
  throw new Test262Error('#2: new Number(1) < 1 === false');
}

//CHECK#3
if (1 < new Number(1) !== false) {
  throw new Test262Error('#3: 1 < new Number(1) === false');
}

//CHECK#4
if (new Number(1) < new Number(1) !== false) {
  throw new Test262Error('#4: new Number(1) < new Number(1) === false');
}
