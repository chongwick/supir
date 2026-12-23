if (("x" >= "0") !== true) {
  throw new Test262Error('#1: ("x" >= "0") !== true');
}

//CHECK#2
if (("0" >= "-") !== true) {
  throw new Test262Error('#2: ("0" >= "-") !== true');
}

//CHECK#3
if (("0" >= ".") !== true) {
  throw new Test262Error('#3: ("0" >= ".") !== true');
}

//CHECK#4
if (("-" >= "+") !== true) {
  throw new Test262Error('#4: ("-" >= "+") !== true');
}

//CHECK#5
if (("-1" >= "-0") !== true) {
  throw new Test262Error('#5: ("-1" >= "-0") !== true');
}

//CHECK#6
if (("-1" >= "+1") !== true) {
  throw new Test262Error('#6: ("-1" >= "+1") !== true');
}

//CHECK#7
if (("1e-10" >= "1") !== true) {
throw new Test262Error('#7: ("1e-10" >= "1") !== true');
}
