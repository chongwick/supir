if ((false || undefined) !== undefined) {
  throw new Test262Error('#1: (false || undefined) === undefined');
}

//CHECK#2
if ((false || null) !== null) {
  throw new Test262Error('#2: (false || null) === null');
}
