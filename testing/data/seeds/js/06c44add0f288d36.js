if ((true && undefined) !== undefined) {
  throw new Test262Error('#1: (true && undefined) === undefined');
}

//CHECK#2
if ((true && null) !== null) {
  throw new Test262Error('#2: (true && null) === null');
}
