if (("" != "") !== false) {
  throw new Test262Error('#1: ("" != "") === false');
}

//CHECK#2
if ((" " != " ") !== false) {
  throw new Test262Error('#2: " (" != " ") === false');
}

//CHECK#3
if ((" " != "") !== true) {
  throw new Test262Error('#3: " (" != "") === true');
}

//CHECK#4
if (("string" != "string") !== false) {
  throw new Test262Error('#4: ("string" != "string") === false');
}

//CHECK#5
if ((" string" != "string ") !== true) {
  throw new Test262Error('#5: (" string" != "string ") === true');
}

//CHECK#6
if (("1.0" != "1") !== true) {
  throw new Test262Error('#6: ("1.0" != "1") === true');
}

//CHECK#7
if (("0xff" != "255") !== true) {
  throw new Test262Error('#7: ("0xff" != "255") === true');
}
