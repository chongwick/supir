if ((0 == false) !== true) {
  throw new Test262Error('#1: (0 == false) === true');
}

//CHECK#2
if (("1" == true) !== true) {
  throw new Test262Error('#2: ("1" == true) === true');
}
