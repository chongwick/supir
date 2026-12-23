if ((!{}) !== false) {
  throw new Test262Error('#1: !({}) === false');
}

//CHECK#2  
if (!(function(){return 1}) !== false) {
  throw new Test262Error('#2: !(function(){return 1}) === false');
}
