if ((+0 == -0) !== true) {
  throw new Test262Error('#1: (+0 == -0) === true');
}

//CHECK#2
if ((-0 == +0) !== true) {
  throw new Test262Error('#2: (-0 == +0) === true');
}
