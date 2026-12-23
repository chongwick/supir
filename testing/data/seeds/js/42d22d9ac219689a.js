if ((0 > 0) !== false) {
  throw new Test262Error('#1: (0 > 0) === false');
}

//CHECK#2
if ((-0 > -0) !== false) {
  throw new Test262Error('#2: (-0 > -0) === false');
}

//CHECK#3
if ((+0 > -0) !== false) {
  throw new Test262Error('#3: (+0 > -0) === false');
}

//CHECK#4
if ((-0 > +0) !== false) {
  throw new Test262Error('#4: (-0 > +0) === false');
}
