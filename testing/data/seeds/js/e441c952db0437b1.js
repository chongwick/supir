if (false instanceof Boolean) {
	throw new Test262Error('#1: false is not instanceof Boolean');
}

//CHECK#2
if (Boolean(false) instanceof Boolean) {
	throw new Test262Error('#2: Boolean(false) is not instanceof Boolean');
}

//CHECK#3
if (new Boolean instanceof Boolean !== true) {
	throw new Test262Error('#3: new Boolean instanceof Boolean');
}
