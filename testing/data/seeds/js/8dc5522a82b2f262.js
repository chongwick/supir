if (null <= undefined !== false) {
  throw new Test262Error('#1: null <= undefined === false');
}

//CHECK#2
if (undefined <= null !== false) {
  throw new Test262Error('#2: undefined <= null === false');
}

//CHECK#3
if (undefined <= undefined !== false) {
  throw new Test262Error('#3: undefined <= undefined === false');
}

//CHECK#4
if (null <= null !== true) {
  throw new Test262Error('#4: null <= null === true');
}
