if ((1 == "1") !== true) {
  throw new Test262Error('#1: (1 == "1") === true');
}

//CHECK#2
if ((1.100 == "+1.10") !== true) {
  throw new Test262Error('#2: (1.100 == "+1.10") === true');
}

//CHECK#3
if ((1 == "true") !== false) {
  throw new Test262Error('#3: (1 == "true") === false');
}

//CHECK#4
if ((255 == "0xff") !== true) {
  throw new Test262Error('#4: (255 == "0xff") === true');
}

//CHECK#5
if ((0 == "") !== true) {
  throw new Test262Error('#5: (0 == "") === true');
}
