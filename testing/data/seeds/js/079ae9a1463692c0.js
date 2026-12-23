if ((true == new Boolean(true)) !== true) {
  throw new Test262Error('#1: (true == new Boolean(true)) === true');
}

//CHECK#2
if ((true == new Number(1)) !== true) {
  throw new Test262Error('#2: (true == new Number(1)) === true');
}

//CHECK#3
if ((true == new String("+1")) !== true) {
  throw new Test262Error('#3: (true == new String("+1")) === true');
}
