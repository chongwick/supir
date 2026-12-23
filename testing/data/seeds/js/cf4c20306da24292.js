try {
  new new String("1");
  throw new Test262Error('#1: new new String("1") throw TypeError');	
}
catch (e) {
  if ((e instanceof TypeError) !== true) {
    throw new Test262Error('#1: new new String("1") throw TypeError');	
  }
}

//CHECK#2
try {
  var x = new String("1");
  new x;
  throw new Test262Error('#2: var x = new String("1"); new x throw TypeError');	
}
catch (e) {
  if ((e instanceof TypeError) !== true) {
    throw new Test262Error('#2: var x = new String("1"); new x throw TypeError');	
  }
}

//CHECK#3
try {
  var x = new String("1");
  new x();
  throw new Test262Error('#3: var x = new String("1"); new x() throw TypeError');  
}
catch (e) {
  if ((e instanceof TypeError) !== true) {
    throw new Test262Error('#3: var x = new String("1"); new x() throw TypeError');  
  }
}
