if ((false ? true : undefined) !== undefined) {
  throw new Test262Error('#1: (false ? true : undefined) === undefined');
}

//CHECK#2
if ((false ? true : null) !== null) {
  throw new Test262Error('#2: (false ? true : null) === null');
}
