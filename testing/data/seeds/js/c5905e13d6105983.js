if ("1" >= "1" !== true) {
  throw new Test262Error('#1: "1" >= "1" === true');
}

//CHECK#2
if (new String("1") >= "1" !== true) {
  throw new Test262Error('#2: new String("1") >= "1" === true');
}

//CHECK#3
if ("1" >= new String("1") !== true) {
  throw new Test262Error('#3: "1" >= new String("1") === true');
}

//CHECK#4
if (new String("1") >= new String("1") !== true) {
  throw new Test262Error('#4: new String("1") >= new String("1") === true');
}

//CHECK#5
if ("x" >= "1" !== true) {
  throw new Test262Error('#5: "x" >= "1" === true');
}

//CHECK#6
if ("1" >= "x" !== false) {
  throw new Test262Error('#6: "1" >= "x" === false');
}
