if ("MAX_VALUE" in Number !== true) {
  throw new Test262Error('#1: "MAX_VALUE" in Number === true');
}

//CHECK#2
var x = "MAX_VALUE";
if (x in Number !== true) {
  throw new Test262Error('#2: var x = "MAX_VALUE"; x in Number === true');
}

//CHECK#3
var y = Number;
if ("MAX_VALUE" in  y !== true) {
  throw new Test262Error('#3: var y = Number; "MAX_VALUE" in y === true');
}

//CHECK#4
var x = "MAX_VALUE";
var y = Number;
if (x in y !== true) {
  throw new Test262Error('#4: var x = "MAX_VALUE"; var y = Number; x in y === true');
}
