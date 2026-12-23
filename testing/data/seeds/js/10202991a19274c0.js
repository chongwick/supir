if ((true ? undefined : true) !== undefined) {
  throw new Test262Error('#1: (true ? undefined : true) === undefined');
}

//CHECK#2
if ((true ? null : true) !== null) {
  throw new Test262Error('#2: (true ? null : true) === null');
}
