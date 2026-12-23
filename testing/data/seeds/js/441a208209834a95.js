if (1 >= undefined !== false) {
  throw new Test262Error('#1: 1 >= undefined === false');
}

//CHECK#2
if (undefined >= 1 !== false) {
  throw new Test262Error('#2: undefined >= 1 === false');
}

//CHECK#3
if (new Number(1) >= undefined !== false) {
  throw new Test262Error('#3: new Number(1) >= undefined === false');
}

//CHECK#4
if (undefined >= new Number(1) !== false) {
  throw new Test262Error('#4: undefined >= new Number(1) === false');
}
