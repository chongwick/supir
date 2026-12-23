if (("x" >= "x") !== true) {
  throw new Test262Error('#1: ("x" >= "x") === true');
}

//CHECK#2
if (("x" >= "") !== true) {
  throw new Test262Error('#2: ("x" >= "") === true');
}

//CHECK#3
if (("abcd" >= "ab") !== true) {
  throw new Test262Error('#3: ("abcd" >= ab") === true');
}

//CHECK#4
if (("abc\u0064" >= "abcd") !== true) {
  throw new Test262Error('#4: ("abc\\u0064" >= abc") === true');
}

//CHECK#5
if (("x" + "y" >= "x") !== true) {
  throw new Test262Error('#5: ("x" + "y" >= "x") === true');
}

//CHECK#6
var x = "x";
if ((x + 'y' >= x) !== true) {
  throw new Test262Error('#6: var x = "x"; (x + "y" >= x) === true');
}

//CHECK#7
if (("a\u0000a" >= "a\u0000") !== true) {
  throw new Test262Error('#7: ("a\\u0000a" >= "a\\u0000") === true');
}

//CHECK#8
if ((" x" >= "x") !== false) {
  throw new Test262Error('#8: (" x" >= "x") === false');
}
