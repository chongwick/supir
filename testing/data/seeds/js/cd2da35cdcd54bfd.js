if (isNaN(null / undefined) !== true) {
  throw new Test262Error('#1: null / undefined === Not-a-Number. Actual: ' + (null / undefined));
}

//CHECK#2
if (isNaN(undefined / null) !== true) {
  throw new Test262Error('#2: undefined / null === Not-a-Number. Actual: ' + (undefined / null));
}

//CHECK#3
if (isNaN(undefined / undefined) !== true) {
  throw new Test262Error('#3: undefined / undefined === Not-a-Number. Actual: ' + (undefined / undefined));
}

//CHECK#4
if (isNaN(null / null) !== true) {
  throw new Test262Error('#4: null / null === Not-a-Number. Actual: ' + (null / null));
}
