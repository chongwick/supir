if ("1" + undefined !== "1undefined") {
  throw new Test262Error('#1: "1" + undefined === "1undefined". Actual: ' + ("1" + undefined));
}

//CHECK#2
if (undefined + "1" !== "undefined1") {
  throw new Test262Error('#2: undefined + "1" === "undefined1". Actual: ' + (undefined + "1"));
}

//CHECK#3
if (new String("1") + undefined !== "1undefined") {
  throw new Test262Error('#3: new String("1") + undefined === "1undefined". Actual: ' + (new String("1") + undefined));
}

//CHECK#4
if (undefined + new String("1") !== "undefined1") {
  throw new Test262Error('#4: undefined + new String("1") === "undefined1". Actual: ' + (undefined + new String("1")));
}
