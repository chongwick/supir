if (true <= null !== false) {
  throw new Test262Error('#1: true <= null === false');
}

//CHECK#2
if (null <= true !== true) {
  throw new Test262Error('#2: null <= true === true');
}

//CHECK#3
if (new Boolean(true) <= null !== false) {
  throw new Test262Error('#3: new Boolean(true) <= null === false');
}

//CHECK#4
if (null <= new Boolean(true) !== true) {
  throw new Test262Error('#4: null <= new Boolean(true) === true');
}
