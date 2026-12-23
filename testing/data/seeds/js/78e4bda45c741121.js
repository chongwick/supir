if ((true == true) !== true) {
  throw new Test262Error('#1: (true == true) === true');
}

//CHECK#2
if ((false == false) !== true) {
  throw new Test262Error('#2: (false == false) === true');
}

//CHECK#3
if ((true == false) !== false) {
  throw new Test262Error('#3: (true == false) === false');
}

//CHECK#4
if ((false == true) !== false) {
  throw new Test262Error('#4: (false == true) === false');
}
