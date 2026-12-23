if ((0 >= 0) !== true) {
  throw new Test262Error('#1: (0 >= 0) === true');
}

//CHECK#2
if ((-0 >= -0) !== true) {
  throw new Test262Error('#2: (-0 >= -0) === true');
}

//CHECK#3
if ((+0 >= -0) !== true) {
  throw new Test262Error('#3: (+0 >= -0) === true');
}

//CHECK#4
if ((-0 >= +0) !== true) {
  throw new Test262Error('#4: (-0 >= +0) === true');
}
