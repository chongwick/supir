if ((true != Number.NaN) !== true) {
  throw new Test262Error('#1: (true != NaN) === true');
}

//CHECK#2
if ((-1 != Number.NaN) !== true) {
  throw new Test262Error('#2: (-1 != NaN) === true');
}

//CHECK#3
if ((Number.NaN != Number.NaN) !== true) {
  throw new Test262Error('#3: (NaN != NaN) === true');
}

//CHECK#4
if ((Number.POSITIVE_INFINITY != Number.NaN) !== true) {
  throw new Test262Error('#4: (+Infinity != NaN) === true');
}

//CHECK#5
if ((Number.NEGATIVE_INFINITY != Number.NaN) !== true) {
  throw new Test262Error('#5: (-Infinity != NaN) === true');
}

//CHECK#6
if ((Number.MAX_VALUE != Number.NaN) !== true) {
  throw new Test262Error('#6: (Number.MAX_VALUE != NaN) === true');
}

//CHECK#7
if ((Number.MIN_VALUE != Number.NaN) !== true) {
  throw new Test262Error('#7: (Number.MIN_VALUE != NaN) === true');
}

//CHECK#8
if (("string" != Number.NaN) !== true) {
  throw new Test262Error('#8: ("string" != NaN) === true');
}

//CHECK#9
if ((new Object() != Number.NaN) !== true) {
  throw new Test262Error('#9: (new Object() != NaN) === true');
}
