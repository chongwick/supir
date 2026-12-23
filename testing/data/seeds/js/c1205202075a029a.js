var x;

//CHECK#1
x = "1";
x += null;
if (x !== "1null") {
  throw new Test262Error('#1: x = "1"; x += null; x === "1null". Actual: ' + (x));
}

//CHECK#2
x = null;
x += "1";
if (x !== "null1") {
  throw new Test262Error('#2: x = null; x += "1"; x === "null1". Actual: ' + (x));
}

//CHECK#3
x = new String("1");
x += null;
if (x !== "1null") {
  throw new Test262Error('#3: x = new String("1"); x += null; x === "1null". Actual: ' + (x));
}

//CHECK#4
x = null;
x += new String("1");
if (x !== "null1") {
  throw new Test262Error('#4: x = null; x += new String("1"); x === "null1". Actual: ' + (x));
}
