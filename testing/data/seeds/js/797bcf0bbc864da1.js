if ((undefined && true) !== undefined) {
  throw new Test262Error('#1: (undefined && true) === undefined');
}

//CHECK#2
if ((null && false) !== null) {
  throw new Test262Error('#2: (null && false) === null');
}
