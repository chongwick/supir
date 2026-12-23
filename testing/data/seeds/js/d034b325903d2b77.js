if (-"1" !== -1) {
  throw new Test262Error('#1: -"1" === -1. Actual: ' + (-"1"));
}

//CHECK#2
if (isNaN(-"x") !== true) {
  throw new Test262Error('#2: -"x" === Not-a-Number. Actual: ' + (-"x"));
}

//CHECK#3
if (-new String("-1") !== 1) {
  throw new Test262Error('#3: -new String("-1") === 1. Actual: ' + (-new String("-1")));
}
