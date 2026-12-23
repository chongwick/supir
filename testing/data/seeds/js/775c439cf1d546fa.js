var x;

//CHECK#1
x = "1";
x += undefined;
if (x !== "1undefined") {
  throw new Test262Error('#1: x = "1"; x += undefined; x === "1undefined". Actual: ' + (x));
}

//CHECK#2
x = undefined;
x += "1";
if (x !== "undefined1") {
  throw new Test262Error('#2: x = undefined; x += "1"; x === "undefined1". Actual: ' + (x));
}

//CHECK#3
x = new String("1");
x += undefined;
if (x !== "1undefined") {
  throw new Test262Error('#3: x = new String("1"); x += undefined; x === "1undefined". Actual: ' + (x));
}

//CHECK#4
x = undefined;
x += new String("1");
if (x !== "undefined1") {
  throw new Test262Error('#4: x = undefined; x += new String("1"); x === "undefined1". Actual: ' + (x));
}
