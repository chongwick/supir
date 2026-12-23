if ((false || true) !== true) {
  throw new Test262Error('#1: (false || true) === true');
}

//CHECK#2
if ((false || false) !== false) {
  throw new Test262Error('#2: (false || false) === false');
}

//CHECK#3
var y = new Boolean(true);
if ((false || y) !== y) {
  throw new Test262Error('#3: (var y = new Boolean(true); false || y) === y');
}

//CHECK#4
var y = new Boolean(false);
if ((false || y) !== y) {
  throw new Test262Error('#4: (var y = new Boolean(false); false || y) === y');
}
