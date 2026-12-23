if ("" instanceof String) {
	throw new Test262Error('#1: "" is not instanceof String');
}

//CHECK#2
if (String("") instanceof String) {
	throw new Test262Error('#2: String("") is not instanceof String');
}

//CHECK#3
if (new String instanceof String !== true) {
	throw new Test262Error('#3: new String instanceof String');
}
