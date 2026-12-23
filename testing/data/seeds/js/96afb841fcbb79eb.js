if (("x" >= "x ") !== false) {
  throw new Test262Error('#1: ("x" >= "x ") === false');
}

//CHECK#2
if (("" >= "x") !== false) {
  throw new Test262Error('#2: ("" >= "x") === false');
}

//CHECK#3
if (("ab" >= "abcd") !== false) {
  throw new Test262Error('#3: ("ab" >= abcd") === false');
}

//CHECK#4
if (("abcd" >= "abc\u0064") !== true) {
  throw new Test262Error('#4: ("abcd" >= abc\\u0064") === true');
}

//CHECK#5
if (("x" >= "x" + "y") !== false) {
  throw new Test262Error('#5: ("x" >= "x" + "y") === false');
}

//CHECK#6
var x = "x";
if ((x >= x + "y") !== false) {
  throw new Test262Error('#6: var x = "x"; (x >= x + "y") === false');
}
