if (!true !== false) {
  throw new Test262Error('#1: !true === false');
}

//CHECK#2
if (!(!true) !== true) {
  throw new Test262Error('#2: !(!true) === true');
}

//CHECK#3
var x = true;
if (!x !== false) {
  throw new Test262Error('#3: var x = true; !x === false');
}

//CHECK#4
var x = true;
if (!(!x) !== true) {
  throw new Test262Error('#4: var x = true; !(!x) === true');
}

//CHECK#5
var object = new Object();
object.prop = true;
if (!object.prop !== false) {
  throw new Test262Error('#5: var object = new Object(); object.prop = true; !object.prop === false');
}
