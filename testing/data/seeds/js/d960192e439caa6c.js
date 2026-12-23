if ("1" >= null !== true) {
  throw new Test262Error('#1: "1" >= null === true');
}

//CHECK#2
if (null >= "1" !== false) {
  throw new Test262Error('#2: null >= "1" === false');
}

//CHECK#3
if (new String("1") >= null !== true) {
  throw new Test262Error('#3: new String("1") >= null === true');
}

//CHECK#4
if (null >= new String("1") !== false) {
  throw new Test262Error('#4: null >= new String("1") === false');
}
