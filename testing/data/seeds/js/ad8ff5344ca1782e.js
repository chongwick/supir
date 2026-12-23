if ((true != 1) !== false) {
  throw new Test262Error('#1: (true != 1) === false');
}

//CHECK#2
if ((false != "0") !== false) {
  throw new Test262Error('#2: (false != "0") === false');
}

//CHECK#3
if ((true != new Boolean(true)) !== false) {
  throw new Test262Error('#3: (true != new Boolean(true)) === false');
}

//CHECK#4
if ((true != {valueOf: function () {return 1}}) !== false) {
  throw new Test262Error('#4: (true != {valueOf: function () {return 1}}) === false');
}
