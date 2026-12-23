var x = 0; 
if (((x = 1) == x) !== true) {
  throw new Test262Error('#1: var x = 0; ((x = 1) == x) === true');
}

//CHECK#2
var x = 0; 
if ((x == (x = 1)) !== false) {
  throw new Test262Error('#2: var x = 0; (x == (x = 1)) === false');
}
