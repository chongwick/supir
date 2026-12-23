if ((false != undefined) !== true) {
  throw new Test262Error('#1: (false != undefined) === true');
}

//CHECK#2
if ((Number.NaN != undefined) !== true) {
  throw new Test262Error('#2: (Number.NaN != undefined) === true');
}

//CHECK#3
if (("undefined" != undefined) !== true) {
  throw new Test262Error('#3: ("undefined" != undefined) === true');
}

//CHECK#4
if (({} != undefined) !== true) {
  throw new Test262Error('#4: ({} != undefined) === true');
}

//CHECK#5
if ((false != null) !== true) {
  throw new Test262Error('#5: (false != null) === true');
}

//CHECK#6
if ((0 != null) !== true) {
  throw new Test262Error('#6: (0 != null) === true');
}

//CHECK#7
if (("null" != null) !== true) {
  throw new Test262Error('#7: ("null" != null) === true');
}

//CHECK#8
if (({} != null) !== true) {
  throw new Test262Error('#8: ({} != null) === true');
}
