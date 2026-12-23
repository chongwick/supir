if (1 / 1 !== 1) {
  throw new Test262Error('#1: 1 / 1 === 1. Actual: ' + (1 / 1));
}

//CHECK#2
if (1 / -1 !== -1) {
  throw new Test262Error('#2: 1 / -1 === -1. Actual: ' + (1 / -1));
}

//CHECK#3
if (-1 / 1 !== -1) {
  throw new Test262Error('#3: -1 / 1 === -1. Actual: ' + (-1 / 1));
}

//CHECK#4
if (-1 / -1 !== 1) {
  throw new Test262Error('#4: -1 / -1 === 1. Actual: ' + (-1 / -1));
}
