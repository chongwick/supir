if (true >= null !== true) {
  throw new Test262Error('#1: true >= null === true');
}

//CHECK#2
if (null >= true !== false) {
  throw new Test262Error('#2: null >= true === false');
}

//CHECK#3
if (new Boolean(true) >= null !== true) {
  throw new Test262Error('#3: new Boolean(true) >= null === true');
}

//CHECK#4
if (null >= new Boolean(true) !== false) {
  throw new Test262Error('#4: null >= new Boolean(true) === false');
}
