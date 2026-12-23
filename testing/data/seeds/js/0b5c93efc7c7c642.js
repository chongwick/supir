if ((undefined != true) !== true) {
  throw new Test262Error('#1: (undefined != true) === true');
}

//CHECK#2
if ((undefined != 0) !== true) {
  throw new Test262Error('#2: (undefined != 0) === true');
}

//CHECK#3
if ((undefined != "undefined") !== true) {
  throw new Test262Error('#3: (undefined != "undefined") === true');
}

//CHECK#4
if ((undefined != {}) !== true) {
  throw new Test262Error('#4: (undefined != {}) === true');
}

//CHECK#5
if ((null != false) !== true) {
  throw new Test262Error('#5: (null != false) === true');
}

//CHECK#6
if ((null != 0) !== true) {
  throw new Test262Error('#6: (null != 0) === true');
}

//CHECK#7
if ((null != "null") !== true) {
  throw new Test262Error('#7: (null != "null") === true');
}

//CHECK#8
if ((null != {}) !== true) {
  throw new Test262Error('#8: (null != {}) === true');
}
