if (true < "1" !== false) {
  throw new Test262Error('#1: true < "1" === false');
}

//CHECK#2
if ("1" < true !== false) {
  throw new Test262Error('#2: "1" < true === false');
}

//CHECK#3
if (new Boolean(true) < "1" !== false) {
  throw new Test262Error('#3: new Boolean(true) < "1" === false');
}

//CHECK#4
if ("1" < new Boolean(true) !== false) {
  throw new Test262Error('#4: "1" < new Boolean(true) === false');
}

//CHECK#5
if (true < new String("1") !== false) {
  throw new Test262Error('#5: true < new String("1") === false');
}

//CHECK#6
if (new String("1") < true !== false) {
  throw new Test262Error('#6: new String("1") < true === false');
}

//CHECK#7
if (new Boolean(true) < new String("1") !== false) {
  throw new Test262Error('#7: new Boolean(true) < new String("1") === false');
}

//CHECK#8
if (new String("1") < new Boolean(true) !== false) {
  throw new Test262Error('#8: new String("1") < new Boolean(true) === false');
}
