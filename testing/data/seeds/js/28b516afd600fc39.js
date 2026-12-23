if (true >>> true !== 0) {
  throw new Test262Error('#1: true >>> true === 0. Actual: ' + (true >>> true));
}

//CHECK#2
if (new Boolean(true) >>> true !== 0) {
  throw new Test262Error('#2: new Boolean(true) >>> true === 0. Actual: ' + (new Boolean(true) >>> true));
}

//CHECK#3
if (true >>> new Boolean(true) !== 0) {
  throw new Test262Error('#3: true >>> new Boolean(true) === 0. Actual: ' + (true >>> new Boolean(true)));
}

//CHECK#4
if (new Boolean(true) >>> new Boolean(true) !== 0) {
  throw new Test262Error('#4: new Boolean(true) >>> new Boolean(true) === 0. Actual: ' + (new Boolean(true) >>> new Boolean(true)));
}
