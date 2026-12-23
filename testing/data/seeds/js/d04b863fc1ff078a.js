if ((true != new Boolean(true)) !== false) {
  throw new Test262Error('#1: (true != new Boolean(true)) === false');
}

//CHECK#2
if ((true != new Number(1)) !== false) {
  throw new Test262Error('#2: (true != new Number(1)) === false');
}

//CHECK#3
if ((true != new String("+1")) !== false) {
  throw new Test262Error('#3: (true != new String("+1")) === false');
}
