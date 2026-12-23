if (!(true !== Number.NaN)) {
  throw new Test262Error('#1: true !== NaN');
}

//CHECK#2
if (!(-1 !== Number.NaN)) {
  throw new Test262Error('#2: -1 !== NaN');
}

//CHECK#3
if (!(Number.NaN !== Number.NaN)) {
  throw new Test262Error('#3: NaN !== NaN');
}

//CHECK#4
if (!(Number.POSITIVE_INFINITY !== Number.NaN)) {
  throw new Test262Error('#4: +Infinity !== NaN');
}

//CHECK#5
if (!(Number.NEGATIVE_INFINITY !== Number.NaN)) {
  throw new Test262Error('#5: -Infinity !== NaN');
}

//CHECK#6
if (!(Number.MAX_VALUE !== Number.NaN)) {
  throw new Test262Error('#6: Number.MAX_VALUE !== NaN');
}

//CHECK#7
if (!(Number.MIN_VALUE !== Number.NaN)) {
  throw new Test262Error('#7: Number.MIN_VALUE !== NaN');
}

//CHECK#8
if (!("string" !== Number.NaN)) {
  throw new Test262Error('#8: "string" !== NaN');
}

//CHECK#9
if (!(new Object() !== Number.NaN)) {
  throw new Test262Error('#9: new Object() !== NaN');
}
